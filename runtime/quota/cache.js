'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { resolveAntigravityPath } = require('../paths.js');
const { mergeQuotaWindows, isObservationExpired } = require('./models.js');

const CACHE_PATH = resolveAntigravityPath('agy-hud-quota-cache.json');
const CACHE_LOCK_PATH = `${CACHE_PATH}.lock`;
const ACCOUNT_QUOTA_STORE_PATH = path.join(path.dirname(CACHE_PATH), 'agy-hud-accounts-quota.json');
const CACHE_VERSION = 3;
const ACCOUNT_STORE_VERSION = 1;
const MAX_STORED_ACCOUNTS = 20;
const ACCOUNT_SNAPSHOT_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const CACHE_LOCK_STALE_MS = 10_000;
const SLEEP_ARR = typeof SharedArrayBuffer === 'function' ? new Int32Array(new SharedArrayBuffer(4)) : null;

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return Boolean(err && err.code === 'EPERM');
  }
}

function sleepSync(ms) {
  if (SLEEP_ARR) {
    try {
      Atomics.wait(SLEEP_ARR, 0, 0, ms);
      return;
    } catch {}
  }
  const end = Date.now() + ms;
  while (Date.now() < end) {}
}

function readLockInfo(filePath) {
  try {
    const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (raw && typeof raw === 'object') return raw;
  } catch {}
  return null;
}

function isLockStale(lockPath) {
  let stat;
  try {
    stat = fs.statSync(lockPath);
  } catch {
    return { exists: false, stale: false, info: null };
  }
  const info = readLockInfo(lockPath);
  if (info && Number.isInteger(info.pid) && info.pid > 0) {
    // Never steal a lock held by a verified live process.
    return { exists: true, stale: !isPidAlive(info.pid), info };
  }
  // Corrupt/unreadable lock without a valid PID: only treat as stale after grace period.
  return { exists: true, stale: (Date.now() - stat.mtimeMs) > CACHE_LOCK_STALE_MS, info };
}

function tryReclaimStaleLock(lockPath, observedToken) {
  const reclaimPath = `${lockPath}.reclaim`;
  let reclaimFd = null;
  try {
    reclaimFd = fs.openSync(reclaimPath, fs.constants.O_CREAT | fs.constants.O_EXCL | fs.constants.O_WRONLY, 0o600);
    fs.writeFileSync(reclaimFd, JSON.stringify({ pid: process.pid, at: Date.now() }));
    fs.closeSync(reclaimFd);
    reclaimFd = null;
  } catch (err) {
    if (reclaimFd !== null) {
      try { fs.closeSync(reclaimFd); } catch {}
    }
    if (err && err.code === 'EEXIST') {
      const rState = isLockStale(reclaimPath);
      if (rState.stale) {
        try { fs.unlinkSync(reclaimPath); } catch {}
      }
    }
    return false;
  }
  try {
    const current = isLockStale(lockPath);
    if (!current.exists || !current.stale) return false;
    if (observedToken && current.info?.token && current.info.token !== observedToken) {
      return false;
    }
    try { fs.unlinkSync(lockPath); } catch {}
    return true;
  } finally {
    try { fs.unlinkSync(reclaimPath); } catch {}
  }
}

/**
 * Ownership-verified, fail-closed cross-process file lock protecting read-merge-write
 * transactions on CACHE_PATH and ACCOUNT_QUOTA_STORE_PATH. Never steals a lock held
 * by a live PID, serializes dead-PID reclamation via an O_EXCL reclaim guard, verifies
 * owner token before release, and returns `{ acquired: false }` on any acquisition failure.
 */
function withCacheLock(fn, { blocking = true, waitMs = 500, lockPath = CACHE_LOCK_PATH } = {}) {
  try {
    fs.mkdirSync(path.dirname(lockPath), { recursive: true, mode: 0o700 });
  } catch {
    return { acquired: false, value: false };
  }
  const deadline = blocking ? (Date.now() + waitMs) : 0;
  const ownerToken = crypto.randomBytes(12).toString('hex');
  let acquired = false;
  while (true) {
    try {
      const fd = fs.openSync(lockPath, fs.constants.O_CREAT | fs.constants.O_EXCL | fs.constants.O_WRONLY, 0o600);
      try {
        fs.writeFileSync(fd, JSON.stringify({ pid: process.pid, token: ownerToken, at: Date.now() }));
      } finally {
        fs.closeSync(fd);
      }
      acquired = true;
      break;
    } catch (err) {
      if (!err || err.code !== 'EEXIST') {
        return { acquired: false, value: false };
      }
      const state = isLockStale(lockPath);
      if (!state.exists) continue;
      if (state.stale) {
        tryReclaimStaleLock(lockPath, state.info?.token || null);
        continue;
      }
      if (!blocking || Date.now() >= deadline) {
        return { acquired: false, value: false };
      }
      sleepSync(15);
    }
  }
  try {
    return { acquired: true, value: fn() };
  } finally {
    if (acquired) {
      const current = readLockInfo(lockPath);
      if (current && current.token === ownerToken) {
        try { fs.unlinkSync(lockPath); } catch {}
      }
    }
  }
}

function isCachePayloadFresh(raw) {
  return raw &&
    raw.version === CACHE_VERSION &&
    raw.expiresAt &&
    Date.now() < raw.expiresAt &&
    Array.isArray(raw.data);
}

function hashCacheKey(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function normalizeTokenCacheInput(tokenOrAccessToken) {
  if (typeof tokenOrAccessToken === 'string') {
    return { accessToken: tokenOrAccessToken };
  }
  if (!tokenOrAccessToken || typeof tokenOrAccessToken !== 'object') {
    return null;
  }
  return tokenOrAccessToken;
}

function getTokenCacheIdentity(tokenOrAccessToken) {
  const token = normalizeTokenCacheInput(tokenOrAccessToken);
  if (!token) return null;

  // Prefer the account email when the credential carries one (e.g. macOS Keychain
  // id_token_email): it stays stable across token rotations and separates accounts
  // that share the same Keychain slot or token file path.
  if (token.email) {
    return `email:${token.email}`;
  }

  if (token.sourcePath) {
    return `sourcePath:${path.resolve(token.sourcePath)}`;
  }

  if (token.sourceFormat) {
    return `sourceFormat:${token.sourceFormat}`;
  }

  if (token.accessToken) {
    return `accessToken:${token.accessToken}`;
  }

  return null;
}

function getTokenHash(tokenOrAccessToken) {
  const token = normalizeTokenCacheInput(tokenOrAccessToken);
  if (!token || !token.accessToken) return null;
  return hashCacheKey(token.accessToken);
}

function getTokenCacheKeyHash(tokenOrAccessToken) {
  const identity = getTokenCacheIdentity(tokenOrAccessToken);
  return identity ? hashCacheKey(identity) : null;
}

function doesCachePayloadMatchToken(raw, tokenOrAccessToken) {
  if (!raw || !Array.isArray(raw.data)) return false;

  const token = normalizeTokenCacheInput(tokenOrAccessToken);
  if (raw.accountEmail && token && token.email && raw.accountEmail !== token.email) {
    return false;
  }

  const cacheKeyHash = getTokenCacheKeyHash(tokenOrAccessToken);
  if (raw.cacheKeyHash && cacheKeyHash && raw.cacheKeyHash === cacheKeyHash) {
    return true;
  }

  const tokenHash = getTokenHash(tokenOrAccessToken);
  return Boolean(raw.tokenHash && tokenHash && raw.tokenHash === tokenHash);
}

function didAccessTokenRotate(raw, tokenOrAccessToken) {
  const tokenHash = getTokenHash(tokenOrAccessToken);
  return Boolean(raw && raw.tokenHash && tokenHash && raw.tokenHash !== tokenHash);
}

/**
 * Read cached quota if still valid.
 * @param {string|Object} tokenOrAccessToken
 * @returns {ModelQuota[] | null}
 */
function readCache(tokenOrAccessToken) {
  try {
    const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    if (!isCachePayloadFresh(raw)) return null;
    if (!doesCachePayloadMatchToken(raw, tokenOrAccessToken)) return null;
    if (raw.providerQuota && Array.isArray(raw.data)) {
      raw.data.providerQuota = raw.providerQuota;
    }
    return raw.data;
  } catch {
    return null;
  }
}

/**
 * Read the previous cache payload (any token) for merging the other window's
 * last observation. Tier and per-window state are account-level, so we
 * intentionally skip the token-match check used by readCache.
 */
function readCacheRaw() {
  try {
    const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    if (!raw || !Array.isArray(raw.data)) return null;
    return raw;
  } catch {
    return null;
  }
}

function pruneProviderWindows(providerEntry, now = Date.now()) {
  if (!providerEntry || typeof providerEntry !== 'object') return null;
  const out = {};
  for (const [k, v] of Object.entries(providerEntry)) {
    if (k === 'fiveHour' || k === 'weekly') {
      if (v && typeof v === 'object' && !isObservationExpired(v, now)) {
        out[k] = v;
      }
    } else if (v !== undefined) {
      out[k] = v;
    }
  }
  return (out.fiveHour || out.weekly) ? out : null;
}

/**
 * Deep-merges providerQuota per provider and per window (`fiveHour`/`weekly`).
 * Expired previous windows are pruned first so a rolled-over bucket omitted by
 * the next API response cannot survive indefinitely, while non-expired sibling
 * windows are preserved across partial provider updates.
 */
function mergeProviderQuota(previous, incoming, now = Date.now()) {
  const result = {};
  if (previous && typeof previous === 'object') {
    for (const [provider, entry] of Object.entries(previous)) {
      const pruned = pruneProviderWindows(entry, now);
      if (pruned) result[provider] = pruned;
    }
  }
  if (incoming && typeof incoming === 'object') {
    for (const [provider, incEntry] of Object.entries(incoming)) {
      if (incEntry === null) {
        delete result[provider];
        continue;
      }
      if (!incEntry || typeof incEntry !== 'object') continue;
      const mergedProv = result[provider] ? { ...result[provider] } : {};
      for (const [k, v] of Object.entries(incEntry)) {
        if (k === 'fiveHour' || k === 'weekly') {
          if (v === null) {
            delete mergedProv[k];
          } else if (v && typeof v === 'object') {
            mergedProv[k] = v;
          }
        } else if (v !== undefined) {
          mergedProv[k] = v;
        }
      }
      if (mergedProv.fiveHour || mergedProv.weekly) {
        result[provider] = mergedProv;
      } else {
        delete result[provider];
      }
    }
  }
  return Object.keys(result).length > 0 ? result : null;
}

/**
 * Write quota cache. Expires at the earliest resetTime among all buckets.
 * Uses atomic write (tmp + rename) to prevent concurrent readers from seeing
 * truncated/empty content — the main fix for statusline quota flicker.
 * Merges with the previous payload so the window not present in this response
 * (e.g. 5-hour when the API returns weekly) keeps its last observation, but
 * only when the cache belongs to the same credential identity (token rotation
 * is fine, account switch is not).
 */
function _writeCacheUnlocked(data, tokenOrAccessToken, tier = null, accountEmail = null, providerQuota = null) {
  const now = Date.now();
  const previousRaw = readCacheRaw();
  let sameIdentity = previousRaw && doesCachePayloadMatchToken(previousRaw, tokenOrAccessToken);
  // The OAuth token file path is shared across accounts on one machine, so an
  // access-token rotation (same account) and an account switch look identical
  // at the token level (same cacheKeyHash, different tokenHash). The account
  // email disambiguates them: when the previous and the fresh email are both
  // known and differ, this is a switch — treat it as a new identity so the
  // previous account's windows / tier / email cannot leak into this one.
  if (sameIdentity && accountEmail && previousRaw.accountEmail &&
      accountEmail !== previousRaw.accountEmail) {
    sameIdentity = false;
  }
  const previousData = sameIdentity ? previousRaw.data : [];
  const merged = mergeQuotaWindows(data, previousData, now);

  // Find earliest resetTime across top-level AND each merged window — a
  // preserved 5-hour observation can reset well before the weekly top-level,
  // and we must refresh by then or risk serving a stale fiveHour.
  let earliest = Infinity;
  const considerResetTime = (value) => {
    if (!value) return;
    const t = new Date(value).getTime();
    if (Number.isFinite(t) && t < earliest) earliest = t;
  };
  for (const m of merged) {
    considerResetTime(m.resetTime);
    considerResetTime(m.windows?.fiveHour?.resetTime);
    considerResetTime(m.windows?.weekly?.resetTime);
  }
  const maxFreshDuration = 2 * 60 * 1000;
  let expiresAt = now + maxFreshDuration;
  if (isFinite(earliest) && earliest < expiresAt) {
    expiresAt = earliest;
  }
  const cacheKeyHash = getTokenCacheKeyHash(tokenOrAccessToken);
  const tokenHash = getTokenHash(tokenOrAccessToken);
  // Preserve the previously cached tier when the caller passes null and the
  // cache belongs to the same identity — fetchTierFromCloud transient failures
  // must not wipe 'Google AI Pro' down to 'Free'.
  const resolvedTier = tier || (sameIdentity ? (previousRaw.tier || null) : null);
  const resolvedEmail = accountEmail || (sameIdentity ? (previousRaw.accountEmail || null) : null);
  const incomingProviderQuota = providerQuota || data?.providerQuota || null;
  const previousProviderQuota = sameIdentity && previousRaw?.providerQuota ? previousRaw.providerQuota : null;
  const resolvedProviderQuota = mergeProviderQuota(previousProviderQuota, incomingProviderQuota, now);
  const payload = {
    version: CACHE_VERSION,
    expiresAt,
    lastRefreshed: now,
    cacheKeyHash,
    tokenHash,
    tier: resolvedTier,
    accountEmail: resolvedEmail,
    providerQuota: resolvedProviderQuota,
    data: merged,
  };
  let tmpPath = null;
  try {
    tmpPath = `${CACHE_PATH}.tmp.${process.pid}.${crypto.randomBytes(3).toString('hex')}`;
    fs.writeFileSync(tmpPath, JSON.stringify(payload), { mode: 0o600 });
    fs.renameSync(tmpPath, CACHE_PATH);
  } catch {
    if (tmpPath) {
      try { fs.unlinkSync(tmpPath); } catch {}
    }
  }

  if (resolvedEmail) {
    writeAccountQuotaSnapshot(resolvedEmail, {
      email: resolvedEmail,
      tier: resolvedTier,
      lastRefreshed: now,
      expiresAt,
      providerQuota: resolvedProviderQuota,
      data: merged,
    });
  }
  return true;
}

function writeCache(data, tokenOrAccessToken, tier = null, accountEmail = null, providerQuota = null, options = {}) {
  const { beforeCommit = null, lockPath = CACHE_LOCK_PATH } = options || {};
  const locked = withCacheLock(() => {
    if (typeof beforeCommit === 'function' && beforeCommit() === false) {
      return false;
    }
    return _writeCacheUnlocked(data, tokenOrAccessToken, tier, accountEmail, providerQuota);
  }, { blocking: true, waitMs: 500, lockPath });
  return Boolean(locked.acquired && locked.value);
}

function getAccountQuotaStorePath(rootDir = null) {
  if (rootDir) return path.join(rootDir, 'agy-hud-accounts-quota.json');
  return ACCOUNT_QUOTA_STORE_PATH;
}

function readAccountQuotaStore(storePath = ACCOUNT_QUOTA_STORE_PATH) {
  try {
    const raw = JSON.parse(fs.readFileSync(storePath, 'utf8'));
    if (!raw || raw.version !== ACCOUNT_STORE_VERSION || !raw.accounts || typeof raw.accounts !== 'object') {
      return { version: ACCOUNT_STORE_VERSION, activeEmail: null, updatedAt: 0, accounts: {} };
    }
    return raw;
  } catch {
    return { version: ACCOUNT_STORE_VERSION, activeEmail: null, updatedAt: 0, accounts: {} };
  }
}

function writeAccountQuotaSnapshot(email, entry, storePath = ACCOUNT_QUOTA_STORE_PATH) {
  if (!email || typeof email !== 'string' || !entry || typeof entry !== 'object') return false;
  const now = Date.now();
  const store = readAccountQuotaStore(storePath);
  const existing = store.accounts[email] && typeof store.accounts[email] === 'object'
    ? store.accounts[email]
    : null;

  const mergedProviderQuota = mergeProviderQuota(existing?.providerQuota || null, entry.providerQuota || null, now);

  store.accounts[email] = {
    email,
    tier: entry.tier || existing?.tier || null,
    lastRefreshed: typeof entry.lastRefreshed === 'number' ? entry.lastRefreshed : now,
    expiresAt: typeof entry.expiresAt === 'number' ? entry.expiresAt : (now + 2 * 60 * 1000),
    providerQuota: mergedProviderQuota,
    data: Array.isArray(entry.data) ? entry.data : (existing?.data || []),
  };
  store.activeEmail = email;
  store.updatedAt = now;

  // Prune stale or excess accounts beyond retention bounds.
  const entries = Object.entries(store.accounts)
    .filter(([, val]) => val && typeof val.lastRefreshed === 'number' && (now - val.lastRefreshed) <= ACCOUNT_SNAPSHOT_MAX_AGE_MS)
    .sort((a, b) => (b[1].lastRefreshed || 0) - (a[1].lastRefreshed || 0))
    .slice(0, MAX_STORED_ACCOUNTS);
  store.accounts = Object.fromEntries(entries);

  const tmpPath = `${storePath}.tmp.${process.pid}.${now}`;
  try {
    fs.mkdirSync(path.dirname(storePath), { recursive: true, mode: 0o700 });
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), { mode: 0o600 });
    fs.renameSync(tmpPath, storePath);
    return true;
  } catch {
    try { fs.unlinkSync(tmpPath); } catch {}
    return false;
  }
}

function getAccountQuota(email, storePath = ACCOUNT_QUOTA_STORE_PATH) {
  if (!email || typeof email !== 'string') return null;
  const store = readAccountQuotaStore(storePath);
  return store.accounts[email] || null;
}

/**
 * Read the cached tier name. When a token is passed, reject stale tiers cached
 * for another account or token so account switches never show the previous tier.
 * @param {string|Object} [tokenOrAccessToken]
 * @returns {string|null}
 */
function getCachedTier(tokenOrAccessToken = undefined) {
  try {
    const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    if (tokenOrAccessToken !== undefined && !doesCachePayloadMatchToken(raw, tokenOrAccessToken)) {
      return null;
    }
    return raw.tier || null;
  } catch {
    return null;
  }
}

function readCacheAccountEmail() {
  try {
    const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    return raw && typeof raw.accountEmail === 'string' ? raw.accountEmail : null;
  } catch {
    return null;
  }
}

/**
 * Passively persists authoritative providerQuota delivered on stdin by official
 * `agy` CLI statusLine hooks (0 extra Google API requests). Skips disk writes
 * when the cached providerQuota for the same token is already identical and
 * recent (<30s) so idle HUD renders never cause fs.watch churn.
 */
function persistStdinProviderQuota({
  stdinProviderQuota,
  models = [],
  token = null,
  tier = null,
  accountEmail = null,
  now = Date.now(),
  beforeCommit = null,
  lockPath = CACHE_LOCK_PATH,
} = {}) {
  if (!stdinProviderQuota || typeof stdinProviderQuota !== 'object' || !token) return false;
  if (typeof token === 'object' && token.expiry) {
    const expMs = Date.parse(token.expiry);
    if (Number.isFinite(expMs) && expMs <= now) return false;
  }
  const locked = withCacheLock(() => {
    if (typeof beforeCommit === 'function' && beforeCommit() === false) {
      return false;
    }
    const prev = readCacheRaw();
    const sameIdentity = Boolean(prev && doesCachePayloadMatchToken(prev, token));
    const mergedProviderQuota = mergeProviderQuota(
      sameIdentity ? (prev?.providerQuota || null) : null,
      stdinProviderQuota,
      now
    );
    if (
      sameIdentity &&
      prev &&
      now - (prev.lastRefreshed || 0) < 30_000 &&
      JSON.stringify(prev.providerQuota || null) === JSON.stringify(mergedProviderQuota)
    ) {
      return false;
    }
    const resolvedModels = Array.isArray(models) && models.length > 0
      ? models
      : (sameIdentity && Array.isArray(prev?.data) ? prev.data : []);
    return _writeCacheUnlocked(resolvedModels, token, tier || null, accountEmail || null, mergedProviderQuota);
  }, { blocking: false, lockPath });
  return Boolean(locked.acquired && locked.value);
}

/**
 * Read the cached active-account email, but ONLY when the cache belongs to the
 * current token. Unlike tier, a wrong email is worse than none: after an account
 * switch the token no longer matches, so we return null (caller falls back) and
 * let the background refresh repopulate it for the new account.
 * @param {string|Object} tokenOrAccessToken
 * @returns {string|null}
 */
function getCachedAccountEmail(tokenOrAccessToken) {
  try {
    const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    if (!raw || !raw.accountEmail) return null;
    if (!doesCachePayloadMatchToken(raw, tokenOrAccessToken)) return null;
    return raw.accountEmail;
  } catch {
    return null;
  }
}

function readCachePayload(tokenOrAccessToken) {
  try {
    const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    if (!doesCachePayloadMatchToken(raw, tokenOrAccessToken)) return null;
    if (raw.providerQuota && Array.isArray(raw.data)) {
      raw.data.providerQuota = raw.providerQuota;
    }
    return raw;
  } catch {
    return null;
  }
}

// Read lastRefreshed without requiring token match — used to debounce
// background refresh storms when the caller's token doesn't match the cache.
function readCacheLastRefreshed() {
  try {
    const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    return raw.lastRefreshed || 0;
  } catch {
    return 0;
  }
}

// Return any readable cache payload regardless of token — fallback for
// transient token-read failures to avoid flashing "not logged in".
function readCacheFallback() {
  try {
    const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
    if (!raw || !Array.isArray(raw.data) || raw.version !== CACHE_VERSION) return null;
    if (raw.providerQuota && Array.isArray(raw.data)) {
      raw.data.providerQuota = raw.providerQuota;
    }
    return raw;
  } catch {
    return null;
  }
}

module.exports = {
  CACHE_PATH,
  CACHE_LOCK_PATH,
  CACHE_VERSION,
  ACCOUNT_QUOTA_STORE_PATH,
  ACCOUNT_STORE_VERSION,
  withCacheLock,
  getAccountQuotaStorePath,
  readAccountQuotaStore,
  writeAccountQuotaSnapshot,
  getAccountQuota,
  isCachePayloadFresh,
  hashCacheKey,
  getTokenCacheIdentity,
  getTokenHash,
  getTokenCacheKeyHash,
  doesCachePayloadMatchToken,
  didAccessTokenRotate,
  readCache,
  readCacheRaw,
  writeCache,
  getCachedTier,
  getCachedAccountEmail,
  readCachePayload,
  readCacheLastRefreshed,
  readCacheFallback,
  readCacheAccountEmail,
  mergeProviderQuota,
  persistStdinProviderQuota,
};
