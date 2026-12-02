# `/check` hook re-entry protection

## What changed

A session was observed repeatedly invoking the `/check` PreInvocation hook after it returned `terminationBehavior: "terminate"`. Each invocation reopened the panel and injected another summary. No model call was needed to produce that loop. The trigger inside agy's executor was not isolated; a background task alone did not reproduce it in a fresh-session control.

The patch keeps command dispatch deterministic and outside the model. It does not replace `/check` with an AI-selected shell command.

### Command identity and atomic claims

`runtime/check-hook.js` now:

1. Accepts an explicit `/check` command at the beginning of the request, including agy's `<USER_REQUEST>` wrapper and an appended `<SKILL>` expansion. Prose, quoted XML and look-alike commands are not executable commands. Unknown subcommands produce an error rather than silently opening the panel.
2. Reads at most the last 2 MiB of the compact transcript (falling back to the supplied transcript path). It locates the latest `USER_INPUT` with source `USER_EXPLICIT`, validates its index/timestamp, and compares its parsed command with the hook payload. Injected system/user messages cannot authorize a new action.
3. Hashes the conversation ID, user step index, creation timestamp and parsed command. Invocation counters are deliberately not part of this identity: they can change during re-entry.
4. Claims the hash using exclusive file creation (`wx`) under `check-hook-claims/` in the agy-check data directory. The directory/files use private permissions. Claims contain no prompts, tokens or account data and survive separate processes/restarts.
5. Executes side effects only after successfully claiming the command. Claims are not expired or removed after failure: the process may have crashed after completing an action. A new explicit user command gets a new claim.

### Re-entry and failure behavior

- The first duplicate returns `errorMessage` plus `terminationBehavior: "terminate"`, with no browser opening, sync, quota refresh, panel restart or repeated summary.
- An atomic `.blocked` marker limits this duplicate diagnostic to once per command. Further duplicates return only termination, so repeated entry cannot flood the transcript.
- Missing/invalid transcript identity, storage failures and execution exceptions fail closed with a diagnostic; they do not silently fall through to model execution.
- A stale `/check` payload does not intercept a newer ordinary user message visible in the transcript.
- Pending HUD invocation timing is cleared for claimed/duplicate commands.
- `configureCheckHook()` preserves an existing `enabled: false`, so installation/upgrades cannot undo an operator's emergency disable.

## Verification

Unit regression suite:

```sh
node --test tests/unit/check-hook.test.mjs
```

It covers repeated and concurrent processes, changed invocation counters, a second intentional command, ordinary follow-ups, stale payloads, injected messages, strict parsing, unavailable storage, crash-after-side-effect behavior, sensitive subcommands, bounded Unicode transcript reads, and preserving disabled configuration.

Opt-in installed-agy regression (uses the current login and a small model reply):

```sh
AGY_LIVE_TEST=1 AGY_LIVE_MODEL=<available-model-id> \
  node --test tests/integration/check-hook-live.test.mjs
```

This creates an isolated agy data directory, stubs panel actions, deliberately forces one Stop-hook continuation after `/check`, and verifies:

- one action, one terminal duplicate error, zero model output tokens for `/check`;
- an ordinary follow-up reaches the model and returns its expected reply;
- a second intentional `/check` executes once;
- no additional planner responses for either `/check`.

A separate live PTY check on agy 1.5.21 exercised this same sequence while a managed `sleep` background task remained running. It passed; the test task was cleaned up afterwards. No GPU/session-management operations were used by these tests.

## Boundaries and recovery

This is defensive containment of repeated hook execution, not proof that agy's underlying executor bug is repaired. If the runtime ignores even terminal errors or termination-only responses, it can still spin internally; the guard prevents repeated command side effects and duplicate output but cannot control that external executor.

If that occurs, cancel the turn, set `enabled: false` on the `agy-check-slash-command` entry in `hooks.json`, and restart only the affected agy process if its configuration is cached. Use `agy-check` directly from a terminal while investigating. Do not remove claim files to retry an old invocation; issue a fresh command after the failure is understood.

The patch does not rewrite conversation history, compact sessions, stop background jobs, change GPU allocations or modify text encoding. It preserves existing UTF-8 handling.
