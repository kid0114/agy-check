'use strict';

/**
 * quota-mode.js — decides whether quota is refreshed automatically or only on
 * an explicit user action.
 *
 * Modes:
 *   - 'auto'   (default) background refresh from the statusline and the panel.
 *   - 'manual' no background requests. Quota is refreshed only by the panel
 *              Refresh button, `agy-check ls --refresh`, an account switch, or
 *              when no quota cache exists at all.
 *
 * Source order: AGY_CHECK_QUOTA_REFRESH env, then `quotaRefresh` in
 * `<antigravity data dir>/agy-hud-settings.json`. The file is used (rather than
 * only the env var) because the statusline is spawned by agy and does not
 * inherit an interactive shell's environment.
 */

const fs = require('fs');
const { resolveAntigravityPath } = require('./paths.js');

const SETTINGS_FILE = 'agy-hud-settings.json';
const VALID_MODES = new Set(['auto', 'manual']);

function normalizeMode(value) {
  const mode = typeof value === 'string' ? value.trim().toLowerCase() : '';
  return VALID_MODES.has(mode) ? mode : null;
}

function getSettingsPath() {
  return resolveAntigravityPath(SETTINGS_FILE);
}

function getQuotaRefreshMode(options = {}) {
  const env = options.env || process.env;
  const fromEnv = normalizeMode(env.AGY_CHECK_QUOTA_REFRESH);
  if (fromEnv) return fromEnv;
  try {
    const raw = JSON.parse(fs.readFileSync(options.settingsPath || getSettingsPath(), 'utf8'));
    return normalizeMode(raw && raw.quotaRefresh) || 'auto';
  } catch {
    return 'auto';
  }
}

function isManualQuotaRefresh(options = {}) {
  return getQuotaRefreshMode(options) === 'manual';
}

module.exports = {
  SETTINGS_FILE,
  getSettingsPath,
  getQuotaRefreshMode,
  isManualQuotaRefresh,
};
