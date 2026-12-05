# agy-check

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Version](https://img.shields.io/github/package-json/v/kid0114/agy-check?label=version)](https://github.com/kid0114/agy-check/releases)
![Runtime dependencies: 0](https://img.shields.io/badge/runtime%20deps-0-brightgreen)

**A self-hosted multi-device dashboard, usage analytics, quota monitor, and 1-click multi-account switcher for Google Antigravity CLI (`agy`).** agy-check turns your local `agy` transcripts into a live dashboard you can open on desktop, tablet, or phone (installable PWA) over your LAN, a TUN overlay (Tailscale / ZeroTier / WireGuard), or an SSH tunnel to a remote server.

- **16-week usage heatmap** with token, cost, and turn analytics, filterable by provider, model, and account
- **Gemini & Third-party (3P / Claude) quota monitor** showing 5-hour and weekly windows for every saved account, with smart auto or opt-in manual refresh
- **Prompt cache hit rate** per turn with automatic cache-miss diagnosis, plus output speed and API-equivalent cost estimates
- **Persistent multi-account switcher:** save `agy` auth profiles in your OS keyring (macOS Keychain / Linux Secret Service) and switch in one click without signing in again
- **Session manager:** search, rename, archive, or bulk-delete sessions from any screen, in a light or dark theme

Zero runtime dependencies, no telemetry, a zero-token `/check` command inside `agy`, and `127.0.0.1`-only until you opt in to LAN access.

[中文文档](./README_zh.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/panel-overview-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/panel-overview-light.png">
  <img alt="agy-check desktop dashboard" src="./assets/panel-overview-dark.png">
</picture>

<p align="center">
  <img src="./assets/phone-overview.png" alt="Overview on a phone" width="195">
  <img src="./assets/phone-heatmap.png" alt="Usage heatmap on a phone" width="195">
  <img src="./assets/phone-sessions.png" alt="Session cards on a phone" width="195">
  <img src="./assets/phone-detail.png" alt="Session detail on a phone" width="195">
</p>

<sub>Desktop, tablet, and phone views stay in sync over Server-Sent Events. The hero image follows your GitHub theme. All screenshots use synthetic demo data.</sub>

---

## What's new in v0.5.0

- **Light & dark themes:** follows your OS until you pick one, then remembers it. Charts, turn sparklines, and the phone pairing page follow the theme too.
- **Usage heatmap:** a 16-week daily calendar plus a Models × Accounts matrix, switchable between Tokens, Cost, and Turns.
- **5h + weekly quota for Gemini and 3P** in both the quota card and the topbar account menu, with clearer messages when a refresh fails.
- **Smarter quota refresh:** failures retry with backoff (30s → 60s → 3m), quota refreshes ~5s after a window resets, expired active logins renew automatically, and a new [manual refresh mode](#quota-refresh-mode) stops all background quota requests.
- **Safer `/check` hook:** only an explicit `/check` at the start of a request runs, and each command is claimed atomically so it can never fire twice. See [CHECK-HOOK-SAFETY.md](./CHECK-HOOK-SAFETY.md).
- **Steadier handoff & daemon:** concurrent `agy` windows are no longer dropped from the endpoint handoff, one-off `agy -p` runs are ignored, and `panel stop` verifies the process identity before shutting down.

---

## Why agy-check

- **Multi-device & remote server live sync:** Watch and control every `agy` session from the terminal status line, a desktop browser, or a phone/tablet (PWA, 6-digit pairing, 30-day sign-in) over LAN, a TUN overlay, or a headless server (`--lan --networks <cidr>` or SSH tunnel).
- **Persistent multi-account switching:** Save multiple Google Antigravity (`agy`) auth profiles byte-exact in the OS keyring (`agy-check-vault` on macOS Keychain / Linux `secret-tool`, never plaintext). Sign in new accounts or switch in one click from the desktop topbar or the CLI, with automatic backup, Undo, quota sync right after the switch, and in-place session restarts across terminals (`agy-check run`).
- **Usage analytics:** A GitHub-style contribution heatmap and a Models × Accounts matrix show where your tokens, estimated cost, and turns go.
- **Deep quota & cache visibility:** 5h and weekly windows for Gemini and 3P buckets across all saved accounts, stale **unsynced** window warnings, range-based API cost estimates, and automatic cache-miss diagnosis.
- **Session management anywhere:** Search, rename (persisted to `agy`'s source of truth), archive/unarchive, and **Select all** to bulk archive or safely delete (with a running-window check).
- **Local-first, zero effort:** No runtime dependencies, zero-token `/check`, no telemetry, `127.0.0.1`-only until you enable `--lan`.

| Where you want to view | Command | Notes |
|---|---|---|
| **Local desktop** | `/check` (or `agy-check panel`) | Opens `http://127.0.0.1:18721` |
| **Phone / tablet (same LAN)** | `/check lan` | Prints the LAN URL + 6-digit pairing code (30-day sign-in, PWA) |
| **Remote / headless server (TUN / LAN)** | `agy-check panel --daemon --lan --networks 10.0.0.0/24` | Reach it from laptop and phone over a TUN overlay (Tailscale / ZeroTier / WireGuard) or the server LAN |
| **Remote server (SSH tunnel)** | `ssh -L 18721:127.0.0.1:18721 user@server` | Server stays `127.0.0.1`-only; open `http://127.0.0.1:18721` locally |
| **Terminal / CLI** | Bottom status line, `/check ls`, `agy-check ls` | Live speed, tool time, cache hit, quota, and plain-text tables |

---

## Multi-device and remote server setup

No cloud account or third-party relay required. Pick the setup that matches where `agy` runs:

### 1. Local computer only (default)

Inside `agy`, run `/check` (zero tokens: a hook intercepts it before any model call). It starts or reuses the background dashboard at `http://127.0.0.1:18721` and opens your browser.

### 2. Phone, tablet, or second laptop on the same LAN

Inside `agy`, type `/check lan` (or run `agy-check panel --daemon --lan` in a shell). It prints reachable LAN URLs (e.g. `http://<LAN-IP>:18721/`) and a 6-digit pairing code:

1. Open the URL on your phone, tablet, or second computer and enter the code (valid for 10 minutes, single use, burnt after 5 wrong tries).
2. The device stays signed in for 30 days through a random HttpOnly cookie (only its SHA-256 hash is stored, in `agy-hud-panel-lan.json` with mode `0600`). You can also Add to Home Screen as a PWA; pair once inside the home-screen app.
3. Manage devices anytime from the host's **Phone** button, `agy-check panel pair`, or `/check lan --revoke`.

<p align="center">
  <img src="./assets/phone-pair.png" alt="One-time pairing screen on a phone" width="240">
</p>

### 3. Remote / headless server (TUN overlay or SSH tunnel)

Running `agy` on a remote Linux/macOS server, homelab, or cloud VM? There are two safe ways to reach its dashboard from all your devices:

- **Over a TUN overlay (Tailscale / ZeroTier / WireGuard) or the server's LAN subnet.** Allow the CIDR once, then pair phones, tablets, and laptops with a 6-digit code (no SSH app needed on mobile):
  ```bash
  # On the server (e.g. your TUN mesh subnet, or 100.64.0.0/10 for Tailscale; comma-separate multiple CIDRs)
  agy-check panel --daemon --lan --networks 10.0.0.0/24
  # Or inside agy:
  /check lan --networks 10.0.0.0/24
  ```
  <sub>By default `--lan` serves physical `en*` / `eth*` / `wlan*` / `wl*` interfaces only; VM bridges and TUN interfaces get `403`. Adding a CIDR with `--networks` admits your TUN overlay, and also covers Linux servers with predictable NIC names such as `ens*` / `enp*`. Pass `--networks none` to clear the list.</sub>
- **Over an SSH tunnel (the server stays `127.0.0.1`-only).** Ideal for quick laptop access with no ports opened on the server:
  ```bash
  # On the server:
  agy-check panel --daemon
  # On your laptop:
  ssh -L 18721:127.0.0.1:18721 user@your-server
  ```
  Then open `http://127.0.0.1:18721` locally.

> **Security note:** Paired devices can view everything, refresh quota, and rename, archive, or delete sessions. Account switching and sync, pairing codes, and sign-out stay restricted to the host running `agy`. Traffic is plain HTTP, so only use `--lan` inside a trusted LAN or an encrypted TUN overlay (or use SSH forwarding), and never expose port `18721` to the public internet.

---

## Install

Run from a normal shell, **not** inside an active `agy` session (`agy` may overwrite `settings.json` on exit). Re-running the installer safely updates or repairs the setup.

**macOS / Linux**
```bash
bash <(curl -fsSL https://raw.githubusercontent.com/kid0114/agy-check/main/scripts/install.sh)
```

**Windows PowerShell**
```powershell
irm https://raw.githubusercontent.com/kid0114/agy-check/main/scripts/install.ps1 | iex
```

**Windows CMD**
```cmd
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/kid0114/agy-check/main/scripts/install.ps1 | iex"
```

**From a local clone**
```bash
git clone https://github.com/kid0114/agy-check.git
cd agy-check
agy plugin install .
node scripts/bootstrap.js
```

The installer sets up the plugin, the runtime (`~/.gemini/antigravity-cli/agy-hud-runtime/`), `statusLine.command`, timing hooks, and the zero-token `/check` hook + skill. It preserves your existing hooks, a custom `check` skill, and a `/check` hook you disabled manually (`enabled: false`). Open a new `agy` session to see the status line.

---

## Dashboard & session management

- **Live sync:** Updates reach every connected device within ~1s over Server-Sent Events whenever `agy` transcripts, titles, annotations, locks, or presence change. 20s heartbeats, automatic reconnect and refetch after phone or laptop sleep, a 5s polling fallback while reconnecting, and a clickable **Live** badge for manual sync.
- **Overview:** A sliding page-wide time range (`Active`, `24h`, `Today`, `7d`, `30d`, `All`) drives animated KPIs: weighted cache hit rate, average `out` / `net≈` speed, an API-equivalent cost ladder (`Today` / `7d` / `30d` / `This month`), and a per-model breakdown.
- **Light & dark themes:** The topbar theme button switches between light and dark. Until you click it, the dashboard follows your OS `prefers-color-scheme`; after that your choice is remembered. Charts, turn sparklines, and the phone pairing page all follow the theme.
- **Comfortable on any screen:** A scroll-reactive topbar, responsive breakpoints from phones to wide desktops, and support for `prefers-reduced-motion` and `prefers-reduced-transparency`.

### Usage heatmap

Switch the card between **Tokens**, **Cost**, and **Turns**, and between two views:

- **Daily:** A 16-week contribution calendar with weekly totals, filterable by provider (Gemini / 3P), model, and account. Hover to preview a day, click to pin it, and use the arrow keys to step by day (`↑` / `↓`) or week (`←` / `→`). The side panel compares the selected day with your average and lists its top models and accounts.
- **Matrix:** A Models × Accounts breakdown for the selected time range (top 10 models + Other). 3P models are tagged, and in Cost mode unpriced cells show `—` instead of a misleading `$0`.

<p align="center">
  <img src="./assets/panel-heatmap-daily.png" alt="16-week daily usage heatmap with day detail panel" width="49%">
  <img src="./assets/panel-heatmap-matrix.png" alt="Models by accounts usage matrix" width="49%">
</p>

### Quota & account switcher

- **Quota card:** A per-account table shows both the 5-hour and the weekly window for the Gemini and Third-party (3P) buckets, with stale **unsynced** warnings and a clear reason when a refresh fails.
- **Topbar account menu (local desktop only):** The same 5h/weekly Gemini and 3P quota for every saved account, plus Save, Sign in, one-click Switch, and Undo.
- **Background refresh (default `auto` mode):** While a dashboard tab is open, quota refreshes once it is older than ~3 minutes, retries failures with backoff (30s → 60s → 3m), refreshes ~5s after a quota window resets, and renews an expired active login when a refresh token exists. Prefer no background requests at all? Switch to [manual mode](#quota-refresh-mode).

![Account switcher popover with 5h and weekly Gemini and 3P quota](./assets/panel-accounts.png)

### Session detail & bulk operations

- **Session detail & cache diagnosis:** Click any row (step with `↑` / `↓`, close with `Esc`) to inspect turn-by-turn hit rates, per-turn costs, and flagged cache-miss causes.
- **Persistent rename & archive:** Rename (`F2`, or click the title or pencil) and Archive/Unarchive write directly to `agy`'s source of truth (`ConversationService/UpdateConversation` when a live loopback endpoint is available, otherwise an atomic update of `annotations/<id>.pbtxt`), so `/resume` and refreshes stay in sync.
- **Select & bulk delete:** Toggle **Select** to pick rows (or **Select all**), then archive, unarchive, or permanently delete through `agy`'s `DeleteConversation` API. Deleting requires typing `DELETE`, detects open `agy` windows, and lets you close them first. Hand off a live endpoint anytime with `agy-check panel handoff`.

<p align="center">
  <img src="./assets/panel-session-detail.png" alt="Session detail with per-turn cache hit rate" width="49%">
  <img src="./assets/panel-bulk-ops.png" alt="Filter, select all, and bulk archive or delete" width="49%">
</p>

### Commands

Inside `agy` (zero tokens):

| Slash command | What it does |
|---|---|
| `/check` or `/check panel` | Start or reuse the dashboard and open it in your browser |
| `/check lan [--networks <cidr,...>\|none] [--revoke]` | Enable multi-device LAN/TUN access and print URLs + pairing code |
| `/check ls [active\|24h\|today\|7d\|30d\|all]` | Print the session table in chat |
| `/check session [id]` | Per-turn cache detail for a session (defaults to the current one) |
| `/check refresh` | Refresh quota and print the session table |
| `/check sync [--apply]` | Preview or run the optional account sync |
| `/check stop` | Stop the background dashboard |

The hook only acts on an explicit `/check` at the start of your request and runs each command exactly once, even if `agy` re-enters the hook. Details in [CHECK-HOOK-SAFETY.md](./CHECK-HOOK-SAFETY.md).

Standalone CLI (optional symlink: `ln -s ~/.gemini/antigravity-cli/agy-hud-runtime/runtime/bin/agy-check.js ~/.local/bin/agy-check`):

```text
agy-check panel [--port 18721] [--daemon] [--open]   Start dashboard (127.0.0.1)
   [--lan] [--networks <cidr,...>|none]              Enable multi-device LAN/TUN mode with pairing code
agy-check panel pair | revoke                        Generate pairing code | sign out all paired devices
agy-check panel handoff                              Hand this agy window's local API endpoint to the panel (for delete)
agy-check panel stop                                 Stop the background dashboard
agy-check ls [--range 24h] [--sort recent]           Print the session table
   [--account all|unsynced|email] [--q text] [--limit 20] [--refresh] [--json]
agy-check session <id-prefix> [--json]               Per-turn cache hit rate and miss diagnosis
agy-check account [list|save|switch|sign-in|remove]  Manage saved agy credentials in OS keyring (local only)
agy-check run [--owned-surface] [--] [agy args...]   Launch agy under managed supervisor (in-place sync restart)
agy-check managed [list|replace|stop|close] [--json] Inspect or control managed agy sessions
agy-check sync [--apply]                             Preview (default) or run account sync
agy-check config                                     Status line configuration wizard
agy-check update                                     Update the runtime
```

---

## Terminal status line & multi-account sync

![Status line](./assets/demo.png)

Compared with upstream [`agy-hud`](https://github.com/icebear0828/agy-hud), the status line adds hook-timed output speed (`out` total including thinking, and `net≈` visible text speed excluding tool wait), cumulative `tooltime`, an exact on-by-default cache hit rate (`0.0%` on cold turns plus a whole-session `avg`), native `antigravity-cli` transcript parsing, and per-account quota caching.

- **Multi-account quota & saved credentials:** Quota snapshots are cached per account email and merged per provider window (expired windows are dropped; untouched 100% 3P buckets without a reset timer are kept), so you can compare inactive accounts' last known quota with the active login. On macOS (and Linux with `secret-tool`), the local desktop account menu and `agy-check account` save accounts to the OS keyring (`agy-check-vault`, never plaintext and never sent to the browser), start signing in a new account (backing up the active login first), and switch the active `agy` login in one click. Every switch backs up before overwriting, verifies by read-back, offers an Undo toast, and refreshes quota right after: immediately for fresh tokens, or through a serialized 0-token `agy models` run for expired ones. Switching is strictly `127.0.0.1`-only and returns `403` to paired phones. Older `agy` windows that still hold the previous login in memory are flagged **unsynced** in the dashboard, the CLI, and their own status line.
- **Cross-terminal managed launcher & optional sync script:** Launch interactive `agy` with `agy-check run` (works with iTerm2, Apple Terminal, Ghostty, WezTerm, Kitty, VS Code, tmux, and Linux/SSH) so an account sync restarts sessions **in place** on the same tab (`agy-check managed replace`) and closes empty owned tabs cleanly with exit code `0`. If you provide a sync script, by default `agy-sync.sh` in the Antigravity data directory (usually `~/.gemini/antigravity-cli/agy-sync.sh`) or any path set with `AGY_SYNC_SCRIPT`, the dashboard runs it with `--dry-run` first, executes it only after explicit local confirmation, and then triggers a single ordered quota refresh. No script is bundled with this repo, and the Sync button stays hidden until one exists.

---

## Metrics & configuration at a glance

| Item | Source | Notes |
|---|---|---|
| **Speed (`out` / `net≈`) & `tooltime`** | `agy` hooks (`speed-cache/`) + transcripts | Separates model decode time from tool wait; `out` includes thinking, `net≈` is visible text |
| **Cache hit rate & miss cause** | `transcript.jsonl` | Exact `cache_read / (input + cache_read + cache_write)` (`0.0%` on cold turns); flags model switch, 5m TTL, >25% context drop, or prefix change |
| **Estimated API cost** | `transcript.jsonl` + [`runtime/cost.js`](./runtime/cost.js) | Google API / partner-model list rates per turn; unknown models show **unpriced**; membership usage isn't billed per token |
| **Usage heatmap & matrix** | Per-turn transcript data, attributed per account | 16-week daily calendar and Models × Accounts matrix; Tokens / Cost / Turns |
| **Quota & multi-account drift** | Antigravity quota API + local keyring / session locks | 5h and weekly windows per provider, cached per account email; open windows still holding a previous login are flagged **unsynced** |
| **Session titles, archive & delete** | `agy` local API / `annotations/*.pbtxt` | Persists to `agy`'s source of truth; permanent delete uses `DeleteConversation` (`agy-check panel handoff` if needed) |
| **Saved accounts & switching** | OS keyring (`agy-check-vault`) + `agy-check-vault-meta.json` (`0600`) | Pure keyring swap (no binary scanning); expired active logins renew automatically when a refresh token exists, updating the vault only for already-saved accounts; local desktop only (`403` on LAN/TUN) |
| **Status line** | `agy-check config` or `agy-hud.config.json` | Interactive wizard for theme, speed/cache/cost toggles, quota style (`table` / `compact` / `models`), and Nerd Fonts |
| **Quota refresh mode** | `AGY_CHECK_QUOTA_REFRESH` or `agy-hud-settings.json` | `auto` (default) or `manual` |

## Configuration

agy-check reads three kinds of settings:

| Setting | Where | Purpose |
|---|---|---|
| Status line display | `agy-hud.config.json` (or `agy-check config`) | Speed, cache, cost, quota style, Nerd Fonts, thresholds, language |
| Quota refresh mode | `agy-hud-settings.json` in the Antigravity data directory | `"quotaRefresh": "auto"` or `"manual"` |
| Environment variables | `AGY_CHECK_QUOTA_REFRESH`, `AGY_HUD_DATA_DIR`, `AGY_SYNC_SCRIPT` | Overrides and paths, see [below](#environment-variables) |

### Status line (`agy-hud.config.json`)

Run `agy-check config` or edit `~/.gemini/antigravity-cli/agy-hud-runtime/runtime/agy-hud.config.json`. A per-project `./agy-hud.config.json` in your working directory takes precedence.

<details>
<summary>Default <code>agy-hud.config.json</code> example</summary>

```json
{
  "display": {
    "useNerdFonts": false,
    "showSpeed": true,
    "showToolTime": true,
    "showTurnCacheHitRate": true,
    "showSessionCacheHitRate": true,
    "cacheSmoothing": false,
    "quotaStyle": "table",
    "showCost": false
  },
  "thresholds": {
    "warning": 0.7,
    "critical": 0.9
  },
  "language": "auto"
}
```

</details>

### Quota refresh mode

- **`auto` (default):** The status line and the dashboard refresh quota in the background, using the scheduler described in [Quota & account switcher](#quota--account-switcher).
- **`manual`:** No background quota requests from the status line or the dashboard. Quota refreshes only when you click **Refresh**, run `agy-check ls --refresh` (or `/check refresh`), switch accounts, or when no quota cache exists yet.

To opt in, create `agy-hud-settings.json` in the Antigravity data directory (usually `~/.gemini/antigravity-cli/agy-hud-settings.json`):

```json
{
  "quotaRefresh": "manual"
}
```

Or set `AGY_CHECK_QUOTA_REFRESH=manual`, which takes precedence over the file. The status line is spawned by `agy` and only sees the environment `agy` was started with, so the settings file is the more reliable option. Edits to the file take effect on the next refresh check; an environment variable only applies to processes started after you set it (restart the dashboard with `/check stop`, then `/check`).

### Environment variables

| Variable | Default | Effect |
|---|---|---|
| `AGY_CHECK_QUOTA_REFRESH` | unset (`auto`) | `auto` or `manual`; overrides `quotaRefresh` in `agy-hud-settings.json` |
| `AGY_HUD_DATA_DIR` | `~/.gemini/antigravity-cli` (also checks `$XDG_DATA_HOME`, `%APPDATA%`, `%LOCALAPPDATA%`) | Antigravity data directory used for transcripts, caches, `agy-hud-settings.json`, and the default sync script path |
| `AGY_SYNC_SCRIPT` | `<data dir>/agy-sync.sh` | Path to your optional account sync script; the dashboard's Sync button appears only when this file exists |

---

## Privacy, troubleshooting & uninstall

- **Privacy:** Local-first with zero telemetry. agy-check's own outbound calls go only to Google's Antigravity quota and userinfo endpoints (using your active login; keyring tokens are never printed) plus a once-a-day version check against this repo's `package.json`. Expired-login renewal runs `agy` itself. In `manual` quota mode, no background quota requests are made at all. The dashboard binds to `127.0.0.1` unless you enable `/check lan` (see [Multi-device and remote server setup](#multi-device-and-remote-server-setup)). Write endpoints enforce same-origin checks, and handed-off `agy` API endpoints (`agy-check-ls-endpoints.json`, mode `0600`) never leave the server process.
- **Troubleshooting:**
  ```bash
  node ~/.gemini/antigravity-cli/agy-hud-runtime/runtime/bin/agy-hud.js < /dev/null   # Test the status line render
  node ~/.gemini/antigravity-cli/agy-hud-runtime/runtime/bin/agy-check.js panel       # Run the panel in the foreground
  npm test                                                                            # Run unit tests (from the repo)
  ```
  If a quota refresh fails, the quota card and account menu show the reason (for example, an expired login without a refresh token).
- **Uninstall** (stop the panel first with `/check stop`):
  ```bash
  # macOS / Linux
  bash <(curl -fsSL https://raw.githubusercontent.com/kid0114/agy-check/main/uninstall.sh)
  ```
  ```powershell
  # Windows PowerShell
  irm https://raw.githubusercontent.com/kid0114/agy-check/main/uninstall.ps1 | iex
  ```
  This removes the `statusLine`, agy-check's hooks and skill (your own hooks and a custom `check` skill stay intact), the runtime and caches, and the plugin.

---

## License and attribution

Licensed under the [MIT License](./LICENSE). Originally based on [`icebear0828/agy-hud`](https://github.com/icebear0828/agy-hud) (MIT).
