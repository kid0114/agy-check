import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { CACHE_PATH } from './_helpers/quota-test-utils.mjs';

const testDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hud-test-bootstrap-'));
process.env.AGY_HUD_DATA_DIR = testDataDir;

try {
  fs.mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
} catch {}

process.on('exit', () => {
  try {
    fs.rmSync(testDataDir, { recursive: true, force: true });
  } catch {}
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..');
const require = createRequire(import.meta.url);

test('bootstrap installs runtime files and writes statusLine from a source directory', () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hud-setup-home-'));
  try {
    const result = spawnSync(process.execPath, ['scripts/bootstrap.js'], {
      cwd: projectRoot,
      env: {
        ...process.env,
        HOME: home,
        USERPROFILE: home,
        AGY_HUD_SETUP_SOURCE_DIR: projectRoot,
        APPDATA: '',
        LOCALAPPDATA: '',
        XDG_DATA_HOME: '',
      },
      encoding: 'utf8',
    });

    assert.equal(result.status, 0, result.stderr || result.stdout);

    const base = path.join(home, '.gemini', 'antigravity-cli');
    const runtime = path.join(base, 'agy-hud-runtime');
    const settingsPath = path.join(base, 'settings.json');
    const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));

    assert.ok(fs.existsSync(path.join(runtime, 'package.json')));
    assert.ok(fs.existsSync(path.join(runtime, 'runtime', 'bin', 'agy-hud.js')));
    assert.ok(fs.existsSync(path.join(runtime, 'runtime', 'cost.js')));
    assert.ok(fs.existsSync(path.join(runtime, 'runtime', 'daily-cost.js')));
    assert.ok(fs.existsSync(path.join(runtime, 'runtime', 'invocation-timer.js')));
    assert.ok(fs.existsSync(path.join(runtime, 'runtime', 'speed.js')));
    assert.ok(fs.existsSync(path.join(runtime, 'runtime', 'statusline-installer.js')));
    assert.equal(settings.statusLine.type, 'command');
    assert.match(settings.statusLine.command, /agy-hud-runtime/);
    assert.match(settings.statusLine.command, /runtime[/\\]bin[/\\]agy-hud\.(?:js|cmd)/);
    const hooksPath = path.join(home, '.gemini', 'config', 'hooks.json');
    assert.ok(fs.existsSync(hooksPath), 'bootstrap should register invocation-timer hooks');
    const hooksJson = JSON.parse(fs.readFileSync(hooksPath, 'utf8'));
    assert.ok(hooksJson['agy-hud-invocation-timer'], 'agy-hud-invocation-timer hook missing');
    assert.match(hooksJson['agy-hud-invocation-timer'].PreInvocation[0].command, /invocation-timer\.js" pre$/);
    assert.match(result.stdout, /AGY-HUD bootstrap complete/);
    // Regression: command must point inside the isolated tmp HOME, not the real
    // user's antigravity-cli (configureStatusLine used to ignore homeDir).
    assert.ok(
      settings.statusLine.command.includes(home),
      `statusLine leaked outside tmp HOME: ${settings.statusLine.command}`
    );
  } finally {
    fs.rmSync(home, { recursive: true, force: true });
  }
});

test('bootstrap does not require git clone as its runtime source', () => {
  const script = fs.readFileSync(path.join(projectRoot, 'scripts', 'bootstrap.js'), 'utf8');

  assert.match(script, /RUNTIME_FILES/);
  assert.match(script, /AGY_HUD_SETUP_SOURCE_BASE/);
  assert.doesNotMatch(script, /git clone/);
});

test('bootstrap ships runtime/config-wizard.js required by the config command', () => {
  const { RUNTIME_FILES } = require(path.join(projectRoot, 'scripts', 'bootstrap.js'));

  assert.ok(RUNTIME_FILES.includes('runtime/config-wizard.js'));
  assert.ok(fs.existsSync(path.join(projectRoot, 'runtime', 'config-wizard.js')));
});

test('bootstrap refreshes quota cache during setup when a token is available', async () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hud-setup-quota-home-'));
  const cachePath = CACHE_PATH;
  const previousCache = fs.existsSync(cachePath) ? fs.readFileSync(cachePath, 'utf8') : null;
  const previousFetch = globalThis.fetch;
  try {
    const base = path.join(home, '.gemini', 'antigravity-cli');
    const tokenPath = path.join(base, 'antigravity-oauth-token');
    fs.mkdirSync(base, { recursive: true });
    fs.writeFileSync(tokenPath, JSON.stringify({
      token: {
        access_token: 'setup-token',
        expiry: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
      },
    }));

    globalThis.fetch = async (url) => {
      if (String(url).includes('loadCodeAssist')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            paidTier: { id: 'g1-pro-tier', name: 'Google AI Pro' },
            allowedTiers: [{ id: 'standard-tier', name: 'Antigravity', isDefault: true }],
          }),
        };
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({
          models: {
            'gemini-3-flash-agent': {
              displayName: 'Gemini 3.5 Flash (High)',
              quotaInfo: {
                remainingFraction: 0.64,
                resetTime: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
              },
            },
          },
        }),
      };
    };

    const { installRuntime } = require(path.join(projectRoot, 'scripts', 'bootstrap.js'));
    const result = await installRuntime({
      homeDir: home,
      sourceDir: projectRoot,
      platform: 'linux',
      keyringReader: () => null,
      env: {
        ...process.env,
        HOME: home,
        USERPROFILE: home,
        XDG_DATA_HOME: '',
        APPDATA: '',
        LOCALAPPDATA: '',
      },
    });

    assert.deepEqual(result.quotaRefresh, { status: 'refreshed', count: 1, tier: 'Google AI Pro' });

    const quotaModule = require(path.join(result.runtimeDir, 'runtime', 'quota.js'));
    const cached = quotaModule.readCache({
      accessToken: 'rotated-setup-token',
      sourcePath: tokenPath,
    });

    assert.equal(cached.length, 1);
    assert.equal(cached[0].id, 'gemini-3-flash-agent');
    assert.equal(cached[0].remainingFraction, 0.64);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousCache === null) fs.rmSync(cachePath, { force: true });
    else fs.writeFileSync(cachePath, previousCache);
    fs.rmSync(home, { recursive: true, force: true });
  }
});

test('bootstrap skips quota refresh when the available token is expired', async () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hud-setup-expired-home-'));
  const previousFetch = globalThis.fetch;
  try {
    const base = path.join(home, '.gemini', 'antigravity-cli');
    fs.mkdirSync(base, { recursive: true });
    fs.writeFileSync(path.join(base, 'antigravity-oauth-token'), JSON.stringify({
      token: {
        access_token: 'expired-setup-token',
        expiry: '2000-01-01T00:00:00.000Z',
      },
    }));

    let fetchCalls = 0;
    globalThis.fetch = async () => {
      fetchCalls += 1;
      return { ok: false, status: 401, json: async () => ({}) };
    };

    const { installRuntime } = require(path.join(projectRoot, 'scripts', 'bootstrap.js'));
    const result = await installRuntime({
      homeDir: home,
      sourceDir: projectRoot,
      platform: 'linux',
      keyringReader: () => null,
      env: {
        ...process.env,
        HOME: home,
        USERPROFILE: home,
        XDG_DATA_HOME: '',
        APPDATA: '',
        LOCALAPPDATA: '',
      },
    });

    assert.deepEqual(result.quotaRefresh, { status: 'skipped', reason: 'expired_token' });
    assert.equal(fetchCalls, 0);
  } finally {
    globalThis.fetch = previousFetch;
    fs.rmSync(home, { recursive: true, force: true });
  }
});

test('bootstrap cleans stale plugin files from current agy config plugin root', async () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hud-plugin-root-'));
  try {
    const antigravityRoot = path.join(home, '.gemini', 'antigravity-cli');
    const configPluginDir = path.join(home, '.gemini', 'config', 'plugins', 'agy-hud');
    fs.mkdirSync(configPluginDir, { recursive: true });
    const staleHook = path.join(configPluginDir, 'hooks.json');
    const staleAgents = path.join(configPluginDir, 'agents');
    fs.writeFileSync(staleHook, '{}');
    fs.mkdirSync(staleAgents);

    const { cleanStalePluginFiles } = require(path.join(projectRoot, 'scripts', 'bootstrap.js'));
    const removed = cleanStalePluginFiles(antigravityRoot, {
      env: {
        ...process.env,
        HOME: home,
        USERPROFILE: home,
      },
      homeDir: home,
    });

    assert.equal(fs.existsSync(staleHook), false);
    assert.equal(fs.existsSync(staleAgents), false);
    assert.deepEqual(
      removed.map(entry => path.relative(home, entry)).sort(),
      [
        path.join('.gemini', 'config', 'plugins', 'agy-hud', 'agents'),
        path.join('.gemini', 'config', 'plugins', 'agy-hud', 'hooks.json'),
      ].sort()
    );
  } finally {
    fs.rmSync(home, { recursive: true, force: true });
  }
});

test('bootstrap preserves existing runtime when replacement download fails', async () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hud-bootstrap-atomic-'));
  const source = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-hud-incomplete-source-'));
  try {
    const antigravityRoot = path.join(home, '.gemini', 'antigravity-cli');
    const runtimeDir = path.join(antigravityRoot, 'agy-hud-runtime');
    const sentinel = path.join(runtimeDir, 'runtime', 'bin', 'agy-hud.js');
    fs.mkdirSync(path.dirname(sentinel), { recursive: true });
    fs.writeFileSync(sentinel, 'old working runtime');

    const { installRuntime } = require(path.join(projectRoot, 'scripts', 'bootstrap.js'));
    await assert.rejects(
      () => installRuntime({
        homeDir: home,
        sourceDir: source,
        env: {
          ...process.env,
          HOME: home,
          USERPROFILE: home,
          XDG_DATA_HOME: '',
          APPDATA: '',
          LOCALAPPDATA: '',
        },
      }),
      /ENOENT/
    );

    assert.equal(fs.readFileSync(sentinel, 'utf8'), 'old working runtime');
  } finally {
    fs.rmSync(home, { recursive: true, force: true });
    fs.rmSync(source, { recursive: true, force: true });
  }
});

test('bootstrap ships every runtime file reached by relative requires', () => {
  const { RUNTIME_FILES } = require(path.join(projectRoot, 'scripts', 'bootstrap.js'));
  const shipped = new Set(RUNTIME_FILES.map(entry => entry.replace(/\\/g, '/')));
  const runtimeDir = path.join(projectRoot, 'runtime');

  const jsFiles = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile() && entry.name.endsWith('.js')) jsFiles.push(full);
    }
  };
  walk(runtimeDir);
  assert.ok(jsFiles.length > 0, 'expected runtime .js files to scan');

  const missing = new Set();
  const requireRe = /require\(\s*['"](\.\.?\/[^'"]+)['"]\s*\)/g;
  for (const file of jsFiles) {
    const source = fs.readFileSync(file, 'utf8');
    for (const match of source.matchAll(requireRe)) {
      let resolved = path.normalize(path.join(path.dirname(file), match[1]));
      if (!resolved.endsWith('.js')) {
        const withJs = `${resolved}.js`;
        if (fs.existsSync(withJs)) resolved = withJs;
      }
      const rel = path.relative(projectRoot, resolved).replace(/\\/g, '/');
      if (!rel.startsWith('runtime/') || !rel.endsWith('.js')) continue;
      assert.ok(
        fs.existsSync(resolved),
        `relative require target missing on disk: ${rel} (required from ${path.relative(projectRoot, file)})`
      );
      if (!shipped.has(rel)) missing.add(`${rel} (required from ${path.relative(projectRoot, file).replace(/\\/g, '/')})`);
    }
  }
  assert.deepEqual(
    [...missing].sort(),
    [],
    `RUNTIME_FILES is missing required runtime files: ${[...missing].sort().join(', ')}`
  );
});
