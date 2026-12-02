// Opt in: AGY_LIVE_TEST=1 AGY_LIVE_MODEL=<model-id> node --test tests/integration/check-hook-live.test.mjs
// Uses the installed agy and current login. One small model reply is requested;
// /check actions are stubbed (no browser, quota refresh, sync or GPU operations).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const hook = fileURLToPath(new URL('../../runtime/check-hook.js', import.meta.url));

test('live agy: forced hook re-entry terminates, follow-up works, next /check executes once', {
  skip: process.env.AGY_LIVE_TEST !== '1', timeout: 150000,
}, t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'agy-check-live-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const home = path.join(root, 'home');
  const work = path.join(root, 'work');
  fs.mkdirSync(path.join(home, 'config'), { recursive: true });
  fs.mkdirSync(work);
  const wrapper = path.join(root, 'hook.cjs');
  const actions = path.join(root, 'actions');
  const forced = path.join(root, 'forced');
  const calls = path.join(root, 'calls.jsonl');
  fs.writeFileSync(wrapper, `
const fs = require('fs');
const {handleCheckHook} = require(${JSON.stringify(hook)});
let text = '';
process.stdin.on('data', x => text += x);
process.stdin.on('end', async () => {
  const p = JSON.parse(text);
  fs.appendFileSync(${JSON.stringify(calls)}, JSON.stringify({event:p.hookEventName,transcriptPath:p.transcriptPath})+'\\n');
  if (p.hookEventName === 'Stop') {
    if (p.lastUserInput === '/check' && !fs.existsSync(${JSON.stringify(forced)})) {
      fs.writeFileSync(${JSON.stringify(forced)}, '1');
      console.log(JSON.stringify({decision:'continue',reason:'Regression test: force one re-entry after a handled command.'}));
    } else console.log('{}');
    return;
  }
  const result = await handleCheckHook(p, {
    rootDir:${JSON.stringify(root)},
    ensurePanel:async()=>({ok:true,alreadyRunning:true,url:'http://127.0.0.1:18721'}),
    openBrowser:()=>fs.appendFileSync(${JSON.stringify(actions)},'open\\n'),
    overviewBuilder:async()=>({range:'24h',sessions:[]}),
  });
  console.log(JSON.stringify(result));
});
`);
  const command = `${JSON.stringify(process.execPath)} ${JSON.stringify(wrapper)}`;
  fs.writeFileSync(path.join(home, 'config', 'hooks.json'), JSON.stringify({ probe: {
    PreInvocation: [{ type: 'command', command }], Stop: [{ type: 'command', command }],
  } }));
  let id;
  function run(prompt) {
    const args = ['--gemini_dir', home, '--disable-slash-commands', '--print-timeout', '30s', '--output-format', 'json'];
    if (process.env.AGY_LIVE_MODEL) args.push('--model', process.env.AGY_LIVE_MODEL, '--effort', 'low');
    if (id) args.push('--conversation', id);
    args.push('-p', prompt);
    const result = spawnSync(process.env.AGY_BIN || 'agy', args, { cwd: work, encoding: 'utf8', timeout: 45000, maxBuffer: 1024 * 1024 });
    assert.ifError(result.error);
    assert.ok(result.stdout.trim(), `No JSON output (exit ${result.status})`);
    const output = JSON.parse(result.stdout.trim());
    id ||= output.conversation_id;
    return { ...output, exitCode: result.status };
  }
  const first = run('/check');
  assert.equal(first.status, 'ERROR');
  assert.match(first.error, /Blocked repeated \/check hook entry/);
  assert.equal(first.usage.output_tokens, 0, 'no model was invoked to handle /check or its duplicate');
  assert.equal(fs.readFileSync(actions, 'utf8'), 'open\n');

  const followup = run('Reply exactly HOOK_FOLLOWUP_OK. Do not use any tools.');
  assert.equal(followup.status, 'SUCCESS');
  assert.equal(followup.response.trim(), 'HOOK_FOLLOWUP_OK');
  const second = run('/check');
  assert.equal(second.status, 'SUCCESS');
  assert.equal(fs.readFileSync(actions, 'utf8'), 'open\nopen\n');

  const events = fs.readFileSync(calls, 'utf8').trim().split('\n').map(JSON.parse);
  const transcript = events.at(-1).transcriptPath.replace('transcript_full.jsonl', 'transcript.jsonl');
  const steps = fs.readFileSync(transcript, 'utf8').trim().split('\n').map(JSON.parse);
  assert.equal(steps.filter(s => s.type === 'ERROR_MESSAGE').length, 1);
  assert.equal(steps.filter(s => s.type === 'PLANNER_RESPONSE').length, 1, 'only the ordinary follow-up uses the model');
  assert.equal(events.filter(e => e.event === 'PreInvocation').length, 4);
});
