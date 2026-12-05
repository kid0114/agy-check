import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { quotaModule, CACHE_PATH } from './_helpers/quota-test-utils.mjs';

const require = createRequire(import.meta.url);
const { getQuotaRefreshMode, isManualQuotaRefresh } = require('../../runtime/quota-mode.js');
const { getQuota } = quotaModule;

const cachedQuota = () => [{
  id: 'gemini-3-flash-agent',
  displayName: 'Gemini 3.5 Flash (High)',
  remainingFraction: 0.42,
  resetTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
}];

// Rewrite the on-disk cache so it looks like it was fetched an hour ago and expired.
function makeCacheStale() {
  const raw = JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8'));
  raw.expiresAt = Date.now() - 1000;
  raw.lastRefreshed = Date.now() - 60 * 60 * 1000;
  fs.writeFileSync(CACHE_PATH, JSON.stringify(raw));
}

async function withCleanCache(fn) {
  const previous = fs.existsSync(CACHE_PATH) ? fs.readFileSync(CACHE_PATH, 'utf8') : null;
  try {
    fs.rmSync(CACHE_PATH, { force: true });
    await fn();
  } finally {
    if (previous === null) fs.rmSync(CACHE_PATH, { force: true });
    else fs.writeFileSync(CACHE_PATH, previous);
  }
}

describe('quota-mode', () => {
  test('defaults to auto without env or settings file', () => {
    const settingsPath = path.join(os.tmpdir(), `agy-no-such-settings-${Date.now()}.json`);
    assert.equal(getQuotaRefreshMode({ env: {}, settingsPath }), 'auto');
    assert.equal(isManualQuotaRefresh({ env: {}, settingsPath }), false);
  });

  test('reads quotaRefresh from the settings file', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-quota-mode-'));
    try {
      const settingsPath = path.join(dir, 'agy-hud-settings.json');
      fs.writeFileSync(settingsPath, JSON.stringify({ quotaRefresh: 'manual' }));
      assert.equal(getQuotaRefreshMode({ env: {}, settingsPath }), 'manual');
      fs.writeFileSync(settingsPath, JSON.stringify({ quotaRefresh: 'bogus' }));
      assert.equal(getQuotaRefreshMode({ env: {}, settingsPath }), 'auto');
      fs.writeFileSync(settingsPath, '{not json');
      assert.equal(getQuotaRefreshMode({ env: {}, settingsPath }), 'auto');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  test('env var overrides the settings file', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-quota-mode-'));
    try {
      const settingsPath = path.join(dir, 'agy-hud-settings.json');
      fs.writeFileSync(settingsPath, JSON.stringify({ quotaRefresh: 'manual' }));
      assert.equal(getQuotaRefreshMode({ env: { AGY_CHECK_QUOTA_REFRESH: 'auto' }, settingsPath }), 'auto');
      assert.equal(getQuotaRefreshMode({ env: { AGY_CHECK_QUOTA_REFRESH: ' MANUAL ' }, settingsPath: '/nonexistent' }), 'manual');
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('getQuota in manual refresh mode', () => {
  test('serves stale cache and sends no request', async () => {
    await withCleanCache(async () => {
      quotaModule.writeCache(cachedQuota(), 'cached-token');
      makeCacheStale();

      let refreshes = 0;
      const quota = await getQuota({
        fast: true,
        manualRefresh: true,
        tokenReader: () => ({ accessToken: 'cached-token' }),
        backgroundRefresh: () => { refreshes += 1; },
      });

      assert.equal(quota.length, 1);
      assert.equal(quota[0].remainingFraction, 0.42);
      assert.equal(refreshes, 0);
    });
  });

  test('auto mode still refreshes the same stale cache', async () => {
    await withCleanCache(async () => {
      quotaModule.writeCache(cachedQuota(), 'cached-token');
      makeCacheStale();

      let refreshes = 0;
      await getQuota({
        fast: true,
        manualRefresh: false,
        tokenReader: () => ({ accessToken: 'cached-token' }),
        backgroundRefresh: () => { refreshes += 1; },
      });

      assert.equal(refreshes, 1);
    });
  });

  test('does not refresh when the access token rotates for the same account', async () => {
    await withCleanCache(async () => {
      const sourcePath = path.join('same-user', 'antigravity-oauth-token');
      quotaModule.writeCache(cachedQuota(), { accessToken: 'old-access-token', sourcePath });

      let refreshes = 0;
      const quota = await getQuota({
        fast: true,
        manualRefresh: true,
        tokenReader: () => ({ accessToken: 'new-access-token', sourcePath }),
        backgroundRefresh: () => { refreshes += 1; },
      });

      assert.equal(quota.length, 1);
      assert.equal(refreshes, 0);
    });
  });

  test('still refreshes once when no cache exists at all', async () => {
    await withCleanCache(async () => {
      let refreshes = 0;
      const quota = await getQuota({
        fast: true,
        manualRefresh: true,
        tokenReader: () => ({ accessToken: 'uncached-token' }),
        backgroundRefresh: () => { refreshes += 1; },
      });

      assert.deepEqual(quota, []);
      assert.equal(refreshes, 1);
    });
  });

  test('still refreshes when the live account differs from the cached account', async () => {
    await withCleanCache(async () => {
      quotaModule.writeCache(cachedQuota(), 'cached-token', null, 'old-account@example.com');
      makeCacheStale();

      let refreshes = 0;
      await getQuota({
        fast: true,
        manualRefresh: true,
        tokenReader: () => ({ accessToken: 'cached-token', email: 'new-account@example.com' }),
        backgroundRefresh: () => { refreshes += 1; },
      });

      assert.equal(refreshes, 1);
    });
  });
});
