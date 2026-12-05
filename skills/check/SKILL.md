---
name: check
description: >-
  Open the agy-check dashboard for Antigravity CLI from inside agy: sessions,
  prompt cache hit rate, 16-week usage heatmap, 5h/weekly Gemini & 3P quota,
  multi-account switching, and phone access over LAN/TUN
  (/check [panel|lan|ls|session|refresh|sync|stop]).
---

# /check — agy-check dashboard, usage & quota

When you type `/check` in Antigravity CLI, the `agy-check-slash-command` `PreInvocation` hook handles it directly (zero tokens) and opens the local dashboard at `http://127.0.0.1:18721`. The hook only accepts an explicit `/check` at the start of a user request and runs each command once, even if it is invoked again.

The dashboard shows live sessions, per-turn cache hit rate and miss causes, a 16-week usage heatmap and Models × Accounts matrix (Tokens / Cost / Turns), 5-hour and weekly quota for Gemini and 3P buckets per account, a one-click OS-keyring account switcher (local desktop only), and light/dark themes.

If hooks are disabled and this skill runs through the agent instead, act only on an explicit `/check` from the user. Run the matching local command once, return its concise English summary, and do not modify repository files:

- `/check` or `/check panel`: `agy-check panel --daemon --open`
- `/check lan [--networks <cidr,...>|none] [--revoke]`: `agy-check panel --daemon --lan [--networks ...]` (prints the phone URL and a 10-minute pairing code; paired devices stay signed in for 30 days; `--revoke` maps to `agy-check panel revoke`)
- `/check stop`: `agy-check panel stop`
- `/check ls [range]`: `agy-check ls --range <range>` (default `24h`; ranges: `active`, `24h`, `today`, `7d`, `30d`, `all`)
- `/check session [id]`: `agy-check session <id>` (defaults to the current conversation ID)
- `/check refresh`: `agy-check ls --refresh` (also the way to refresh quota when `quotaRefresh` is `manual`)
- `/check sync`: `agy-check sync` (dry-run preview only; pass `--apply` only when the user explicitly wrote `--apply`)

For any other subcommand, report that it is unknown and list the ones above instead of opening the panel.
