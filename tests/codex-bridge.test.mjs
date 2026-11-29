import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { PassThrough } from 'node:stream';
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  buildCodexChildEnv,
  buildCodexResumeCommand,
  clearCodexCaches,
  CODEX_BINARY_CACHE_TTL_MS,
  CODEX_MODELS_CACHE_TTL_MS,
  detectCodexBinary,
  listCodexModels,
  normalizeCodexModelEntry,
  readCodexConfigDefaults,
  runCodexExec
} from '../lib/codex-bridge.mjs';

function makeTempDir(prefix = 'agy-codex-test-') {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  return {
    dir,
    clean: () => rmSync(dir, { recursive: true, force: true })
  };
}

function makeFakeSpawnForNodeScript(scriptPath, expectedBin) {
  return (cmd, args, opts) => {
    assert.equal(cmd, expectedBin);
    assert.equal(opts?.shell, false);
    assert.equal(opts?.windowsHide, true);
    return spawn(process.execPath, [scriptPath, ...args], {
      ...opts,
      shell: false,
      windowsHide: true
    });
  };
}

test('detectCodexBinary probes PATH, MSIX, LOCALAPPDATA, macOS/Linux paths, enforces exit code 0, and respects 20s TTL cache', async () => {
  clearCodexCaches();
  let clock = 100_000;
  let probeCalls = 0;

  // 1. Strictly requires exit code 0: all probes failing must NEVER report available: true
  const noneRes = await detectCodexBinary({
    platform: 'win32',
    home: 'C:\\FakeHome',
    env: { LOCALAPPDATA: 'C:\\FakeLocal', PATH: 'C:\\FakeBin' },
    now: () => clock,
    existsFn: p => p.endsWith('codex.exe'),
    execFn: async (cmd, args) => {
      probeCalls += 1;
      if (cmd === 'where.exe') return { ok: true, exitCode: 0, stdout: 'C:\\FakeBin\\codex.exe\r\n', stderr: '' };
      if (args[0] === '--version') return { ok: false, exitCode: 1, stdout: 'broken binary', stderr: 'crash' };
      return { ok: false, exitCode: 1, stdout: '', stderr: '' };
    }
  });
  assert.equal(noneRes.available, false);
  assert.equal(noneRes.path, '');
  assert.equal(noneRes.version, '');
  assert.equal(noneRes.source, '');
  assert.equal(noneRes.fromPath, false);
  const callsAfterFirst = probeCalls;

  // Within 20s TTL -> cached result, zero additional probes
  clock += CODEX_BINARY_CACHE_TTL_MS - 1000;
  const cachedRes = await detectCodexBinary({
    platform: 'win32',
    home: 'C:\\FakeHome',
    env: { LOCALAPPDATA: 'C:\\FakeLocal', PATH: 'C:\\FakeBin' },
    now: () => clock,
    existsFn: () => true,
    execFn: async () => {
      probeCalls += 1;
      return { ok: true, exitCode: 0, stdout: 'codex-cli 9.9.9\n', stderr: '' };
    }
  });
  assert.equal(cachedRes.available, false);
  assert.equal(probeCalls, callsAfterFirst);

  // force: true bypasses TTL cache -> finds Windows Store MSIX binary as codex-desktop
  const msixInstall = 'C:\\Program Files\\WindowsApps\\OpenAI.Codex_1.0.0';
  const msixExe = join(msixInstall, 'app', 'resources', 'codex.exe');
  const msixRes = await detectCodexBinary({
    force: true,
    platform: 'win32',
    home: 'C:\\FakeHome',
    env: { LOCALAPPDATA: 'C:\\FakeLocal', PATH: 'C:\\FakeBin' },
    now: () => clock,
    existsFn: p => p === msixExe || p === join('C:\\FakeHome', '.codex'),
    execFn: async (cmd, args) => {
      if (cmd === 'where.exe') return { ok: false, exitCode: 1, stdout: '', stderr: '' };
      if (cmd === 'powershell.exe') return { ok: true, exitCode: 0, stdout: `${msixInstall}\r\n`, stderr: '' };
      if (cmd === msixExe && args[0] === '--version') {
        return { ok: true, exitCode: 0, stdout: 'codex-cli 0.171.0-alpha.13.2\n', stderr: '' };
      }
      return { ok: false, exitCode: 1, stdout: '', stderr: '' };
    }
  });
  assert.equal(msixRes.available, true);
  assert.equal(msixRes.path, msixExe);
  assert.equal(msixRes.version, '0.171.0-alpha.13.2');
  assert.equal(msixRes.source, 'codex-desktop');
  assert.equal(msixRes.fromPath, false);
  assert.equal(msixRes.hasCodexHome, true);

  // After TTL expires -> re-probes and picks up LOCALAPPDATA desktop install
  clock += CODEX_BINARY_CACHE_TTL_MS + 1;
  const localDesktopExe = join('C:\\FakeLocal', 'Programs', 'Codex', 'resources', 'codex.exe');
  const localRes = await detectCodexBinary({
    platform: 'win32',
    home: 'C:\\FakeHome',
    env: { LOCALAPPDATA: 'C:\\FakeLocal', PATH: 'C:\\FakeBin' },
    now: () => clock,
    existsFn: p => p === localDesktopExe,
    execFn: async (cmd, args) => {
      if (cmd === localDesktopExe && args[0] === '--version') {
        return { ok: true, exitCode: 0, stdout: 'codex 1.2.3\n', stderr: '' };
      }
      return { ok: false, exitCode: 1, stdout: '', stderr: '' };
    }
  });
  assert.equal(localRes.available, true);
  assert.equal(localRes.path, localDesktopExe);
  assert.equal(localRes.version, '1.2.3');
  assert.equal(localRes.source, 'codex-desktop');
  assert.equal(localRes.fromPath, false);

  // macOS Desktop bundle detection
  const macExe = '/Applications/Codex.app/Contents/Resources/codex';
  const macRes = await detectCodexBinary({
    force: true,
    platform: 'darwin',
    home: '/Users/tester',
    env: { PATH: '/usr/bin' },
    existsFn: p => p === macExe,
    execFn: async (cmd, args) => {
      if (cmd === 'which') return { ok: false, exitCode: 1, stdout: '', stderr: '' };
      if (cmd === macExe && args[0] === '--version') {
        return { ok: true, exitCode: 0, stdout: 'codex-cli 0.99.0\n', stderr: '' };
      }
      return { ok: false, exitCode: 1, stdout: '', stderr: '' };
    }
  });
  assert.equal(macRes.available, true);
  assert.equal(macRes.path, macExe);
  assert.equal(macRes.source, 'codex-desktop');
  assert.equal(macRes.fromPath, false);

  // Linux PATH detection
  const linuxBin = '/usr/local/bin/codex';
  const linuxRes = await detectCodexBinary({
    force: true,
    platform: 'linux',
    home: '/home/tester',
    env: { PATH: '/usr/local/bin' },
    existsFn: () => false,
    execFn: async (cmd, args) => {
      if (cmd === 'which') return { ok: true, exitCode: 0, stdout: `${linuxBin}\n`, stderr: '' };
      if (cmd === linuxBin && args[0] === '--version') {
        return { ok: true, exitCode: 0, stdout: 'codex-cli 0.88.1\n', stderr: '' };
      }
      return { ok: false, exitCode: 1, stdout: '', stderr: '' };
    }
  });
  assert.equal(linuxRes.available, true);
  assert.equal(linuxRes.path, linuxBin);
  assert.equal(linuxRes.source, 'codex-cli');
  assert.equal(linuxRes.fromPath, true);
});

test('readCodexConfigDefaults reads only top-level model, model_reasoning_effort, and model_context_window before any [section]', () => {
  const sampleToml = [
    '# Codex config',
    'api_key = "sk-top-secret-must-never-be-read"',
    'openai_base_url = "https://secret.example.com/v1"',
    'model = "cpa/GPT-6.2-Astra" # keep exact case',
    'model_reasoning_effort = "xhigh"',
    'model_context_window = 500_000 # 500k context',
    '',
    '[profiles.other]',
    'model = "should-not-override"',
    'model_reasoning_effort = "low"',
    'model_context_window = 128000',
    '',
    '[model_providers.custom]',
    'bearer_token = "tok-secret"'
  ].join('\n');

  const parsed = readCodexConfigDefaults({
    home: '/fake/home',
    env: {},
    existsFn: p => p.endsWith('config.toml'),
    readFileFn: () => sampleToml
  });

  assert.deepEqual(parsed, {
    model: 'cpa/GPT-6.2-Astra',
    reasoningEffort: 'xhigh',
    contextWindow: 500000
  });
  assert.equal(Object.keys(parsed).length, 3);
  assert.equal(JSON.stringify(parsed).includes('sk-top-secret'), false);
  assert.equal(JSON.stringify(parsed).includes('secret.example.com'), false);
});

test('listCodexModels queries app-server JSON-RPC over stdio preserving exact case-sensitive slugs, dynamic reasoning efforts, scrubbed env, and 60s cache', async () => {
  clearCodexCaches();
  const tmp = makeTempDir('agy-codex-appserver-');
  try {
    const fakeCodexScript = join(tmp.dir, 'mock-codex.mjs');
    const markerFile = join(tmp.dir, 'env-check.json');
    writeFileSync(fakeCodexScript, `
      import { writeFileSync } from 'node:fs';
      const args = process.argv.slice(2);
      if (args[0] === 'app-server') {
        writeFileSync(${JSON.stringify(markerFile)}, JSON.stringify({
          threadId: process.env.CODEX_THREAD_ID ?? null,
          sessionId: process.env.CODEX_SESSION_ID ?? null,
          noColor: process.env.NO_COLOR ?? null,
          args
        }));
        let buf = '';
        process.stdin.setEncoding('utf8');
        process.stdin.on('data', chunk => {
          buf += chunk;
          const lines = buf.split(/\\r?\\n/);
          buf = lines.pop() ?? '';
          for (const line of lines) {
            if (!line.trim()) continue;
            const msg = JSON.parse(line);
            if (msg.id === 1 && msg.method === 'initialize') {
              process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: 1, result: { serverInfo: { name: 'codex-mock' } } }) + '\\n');
            } else if (msg.id === 2 && msg.method === 'model/list') {
              process.stdout.write(JSON.stringify({
                jsonrpc: '2.0',
                id: 2,
                result: {
                  data: [
                    {
                      id: 'cpa/gpt-6.2-astra',
                      model: 'cpa/gpt-6.2-astra',
                      displayName: 'CPA Astra Lower',
                      description: 'Exact case lowercase',
                      isDefault: false,
                      defaultReasoningEffort: 'xhigh',
                      supportedReasoningEfforts: [
                        { reasoningEffort: 'none', description: 'No reasoning' },
                        { reasoningEffort: 'minimal', description: 'Minimal' },
                        { reasoningEffort: 'low', description: 'Low' },
                        { reasoningEffort: 'medium', description: 'Medium' },
                        { reasoningEffort: 'high', description: 'High' },
                        { reasoningEffort: 'xhigh', description: 'Extra high' },
                        { reasoningEffort: 'max', description: 'Maximum' },
                        { reasoningEffort: 'ultra', description: 'Ultra delegation' }
                      ],
                      contextWindow: 500000
                    },
                    {
                      id: 'cpa/GPT-6.2-Astra',
                      model: 'cpa/GPT-6.2-Astra',
                      displayName: 'CPA Astra MixedCase',
                      description: 'Case-sensitive distinct slug',
                      isDefault: true,
                      defaultReasoningEffort: 'ultra',
                      supportedReasoningEfforts: ['low', 'ultra'],
                      modelContextWindow: 258400
                    },
                    {
                      id: 'fast-no-effort',
                      model: 'fast-no-effort',
                      displayName: 'Fast Non-Reasoning',
                      supportedReasoningEfforts: []
                    }
                  ]
                }
              }) + '\\n');
            } else if (msg.id === 3 && msg.method === 'config/read') {
              process.stdout.write(JSON.stringify({
                jsonrpc: '2.0',
                id: 3,
                result: {
                  config: {
                    model: 'cpa/GPT-6.2-Astra',
                    model_reasoning_effort: 'ultra',
                    model_context_window: 500000,
                    openai_api_key: 'sk-must-not-leak'
                  }
                }
              }) + '\\n');
            }
          }
        });
        process.stdin.on('end', () => process.exit(0));
      } else {
        process.exit(1);
      }
    `, 'utf8');

    const fakeBin = join(tmp.dir, 'codex-bin');
    let clock = 500_000;
    let spawnCount = 0;
    const baseSpawn = makeFakeSpawnForNodeScript(fakeCodexScript, fakeBin);
    const countingSpawn = (...args) => {
      spawnCount += 1;
      return baseSpawn(...args);
    };

    const res = await listCodexModels({
      home: tmp.dir,
      env: {
        ...process.env,
        CODEX_THREAD_ID: 'leak-thread-id',
        CODEX_SESSION_ID: 'leak-session-id'
      },
      now: () => clock,
      spawnFn: countingSpawn,
      detectFn: async () => ({
        available: true,
        path: fakeBin,
        version: '0.171.0',
        source: 'codex-desktop',
        fromPath: false,
        hasCodexHome: true
      })
    });

    assert.equal(res.available, true);
    assert.equal(res.version, '0.171.0');
    assert.equal(res.source, 'codex-desktop');
    assert.equal(res.defaultModel, 'cpa/GPT-6.2-Astra');
    assert.equal(res.defaultEffort, 'ultra');
    assert.equal(res.defaultContextWindow, 500000);
    assert.equal(res.models.length, 3);
    assert.equal(res.models[0].model, 'cpa/gpt-6.2-astra');
    assert.equal(res.models[1].model, 'cpa/GPT-6.2-Astra');
    assert.deepEqual(
      res.models[0].supportedReasoningEfforts.map(e => e.reasoningEffort),
      ['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max', 'ultra']
    );
    assert.deepEqual(
      res.models[1].supportedReasoningEfforts.map(e => e.reasoningEffort),
      ['low', 'ultra']
    );
    assert.deepEqual(res.models[2].supportedReasoningEfforts, []);
    assert.equal(res.models[0].contextWindow, 500000);
    assert.equal(res.models[1].contextWindow, 258400);
    assert.equal(res.models[2].contextWindow, null);
    assert.equal(JSON.stringify(res).includes('sk-must-not-leak'), false);

    // Verify child env scrubbing
    const envRecorded = JSON.parse(await import('node:fs').then(fs => fs.readFileSync(markerFile, 'utf8')));
    assert.equal(envRecorded.threadId, null);
    assert.equal(envRecorded.sessionId, null);
    assert.equal(envRecorded.noColor, '1');
    assert.equal(spawnCount, 1);

    // Cached within 60s
    clock += CODEX_MODELS_CACHE_TTL_MS - 1000;
    const cached = await listCodexModels({
      home: tmp.dir,
      env: process.env,
      now: () => clock,
      spawnFn: countingSpawn,
      detectFn: async () => ({ available: true, path: fakeBin, version: '0.171.0', source: 'codex-desktop', fromPath: false, hasCodexHome: true })
    });
    assert.equal(cached.models.length, 3);
    assert.equal(spawnCount, 1);

    // force: true refreshes
    await listCodexModels({
      force: true,
      home: tmp.dir,
      env: process.env,
      now: () => clock,
      spawnFn: countingSpawn,
      detectFn: async () => ({ available: true, path: fakeBin, version: '0.171.0', source: 'codex-desktop', fromPath: false, hasCodexHome: true })
    });
    assert.equal(spawnCount, 2);
  } finally {
    tmp.clean();
  }
});

test('listCodexModels falls back to debug models and then config.toml static default when dynamic probes fail', async () => {
  clearCodexCaches();
  const tmp = makeTempDir('agy-codex-fallback-');
  try {
    const failingScript = join(tmp.dir, 'fail-appserver.mjs');
    writeFileSync(failingScript, `
      const args = process.argv.slice(2);
      if (args[0] === 'app-server') process.exit(1);
      if (args[0] === 'debug' && args[1] === 'models') {
        process.stdout.write(JSON.stringify({
          models: [
            {
              slug: 'cpa/gpt-6.2-astra',
              display_name: 'GPT-6.2-Astra',
              description: 'From debug models',
              default_reasoning_level: 'high',
              supported_reasoning_levels: [
                { effort: 'low', description: 'Fast' },
                { effort: 'max', description: 'Deep' },
                { effort: 'ultra', description: 'Delegated' }
              ],
              context_window: 500000,
              visibility: 'list'
            },
            {
              slug: 'hidden-internal',
              display_name: 'Hidden',
              visibility: 'hide'
            }
          ]
        }));
        process.exit(0);
      }
      process.exit(1);
    `, 'utf8');

    const fakeBin = join(tmp.dir, 'codex-fallback');
    const fallbackRes = await listCodexModels({
      force: true,
      home: tmp.dir,
      spawnFn: makeFakeSpawnForNodeScript(failingScript, fakeBin),
      detectFn: async () => ({
        available: true,
        path: fakeBin,
        version: '0.171.0',
        source: 'codex-cli',
        fromPath: true,
        hasCodexHome: false
      })
    });

    assert.equal(fallbackRes.available, true);
    assert.equal(fallbackRes.models.length, 1);
    assert.equal(fallbackRes.models[0].model, 'cpa/gpt-6.2-astra');
    assert.equal(fallbackRes.models[0].displayName, 'GPT-6.2-Astra');
    assert.equal(fallbackRes.models[0].defaultReasoningEffort, 'high');
    assert.deepEqual(
      fallbackRes.models[0].supportedReasoningEfforts.map(e => e.reasoningEffort),
      ['low', 'max', 'ultra']
    );
    assert.equal(fallbackRes.models[0].contextWindow, 500000);

    // Both dynamic calls fail -> static fallback from ~/.codex/config.toml
    mkdirSync(join(tmp.dir, '.codex'), { recursive: true });
    writeFileSync(
      join(tmp.dir, '.codex', 'config.toml'),
      'model = "cpa/Custom-Static-Model"\nmodel_reasoning_effort = "max"\nmodel_context_window = 300000\n',
      'utf8'
    );
    const deadScript = join(tmp.dir, 'dead.mjs');
    writeFileSync(deadScript, 'process.exit(1);', 'utf8');
    const staticRes = await listCodexModels({
      force: true,
      home: tmp.dir,
      spawnFn: makeFakeSpawnForNodeScript(deadScript, fakeBin),
      detectFn: async () => ({
        available: true,
        path: fakeBin,
        version: '0.171.0',
        source: 'codex-cli',
        fromPath: true,
        hasCodexHome: true
      })
    });
    assert.equal(staticRes.available, true);
    assert.equal(staticRes.defaultModel, 'cpa/Custom-Static-Model');
    assert.equal(staticRes.defaultEffort, 'max');
    assert.equal(staticRes.defaultContextWindow, 300000);
    assert.equal(staticRes.models.length, 1);
    assert.equal(staticRes.models[0].model, 'cpa/Custom-Static-Model');
    assert.equal(staticRes.models[0].isDefault, true);
  } finally {
    tmp.clean();
  }
});

test('buildCodexResumeCommand and buildCodexChildEnv behave safely', () => {
  assert.equal(
    buildCodexResumeCommand({ binPath: '/usr/local/bin/codex', fromPath: true, sessionId: 'thread_12345' }),
    'codex resume thread_12345'
  );
  assert.equal(
    buildCodexResumeCommand({ binPath: 'C:\\Program Files\\Codex\\codex.exe', fromPath: false, sessionId: 'thread_12345' }),
    '"C:\\Program Files\\Codex\\codex.exe" resume thread_12345'
  );
  assert.equal(buildCodexResumeCommand({ binPath: 'codex', fromPath: true, sessionId: '../bad' }), '');

  const scrubbed = buildCodexChildEnv({
    PATH: '/usr/bin',
    CODEX_THREAD_ID: 't1',
    CODEX_SESSION_ID: 's1',
    codex_thread_id: 't2'
  });
  assert.equal(Object.hasOwn(scrubbed, 'CODEX_THREAD_ID'), false);
  assert.equal(Object.hasOwn(scrubbed, 'CODEX_SESSION_ID'), false);
  assert.equal(Object.hasOwn(scrubbed, 'codex_thread_id'), false);
  assert.equal(scrubbed.NO_COLOR, '1');
});

test('runCodexExec streams JSONL events for new and resume runs, preserves exact case & sandbox_mode, computes telemetry, and handles stdin errors explicitly', async () => {
  const tmp = makeTempDir('agy-codex-exec-');
  try {
    const ws = join(tmp.dir, 'workspace');
    mkdirSync(ws, { recursive: true });
    const argsLogFile = join(tmp.dir, 'exec-args.json');
    const mockCodex = join(tmp.dir, 'mock-codex-exec.mjs');
    writeFileSync(mockCodex, `
      import { writeFileSync } from 'node:fs';
      const args = process.argv.slice(2);
      let prompt = '';
      process.stdin.setEncoding('utf8');
      process.stdin.on('data', c => { prompt += c; });
      process.stdin.on('end', () => {
        writeFileSync(${JSON.stringify(argsLogFile)}, JSON.stringify({
          args,
          prompt,
          hasThreadEnv: Boolean(process.env.CODEX_THREAD_ID),
          hasSessionEnv: Boolean(process.env.CODEX_SESSION_ID),
          noColor: process.env.NO_COLOR
        }));
        const isResume = args[1] === 'resume';
        const events = [
          { type: 'thread.started', thread_id: isResume ? args[args.length - 2] : 'thr_abc12345' },
          { type: 'task_started', model_context_window: 500000 },
          { type: 'item.completed', item: { id: 'r1', type: 'reasoning', text: 'Inspecting project files.' } },
          { type: 'item.completed', item: { id: 'c1', type: 'command_execution', command: 'node --version', exit_code: 0, aggregated_output: 'v24.0.0\\n', duration_ms: 42 } },
          {
            type: 'item.completed',
            item: {
              id: 'f1',
              type: 'file_change',
              changes: [
                { path: 'src/app.mjs', kind: 'update', diff: '--- a/src/app.mjs\\n+++ b/src/app.mjs\\n-old\\n+new1\\n+new2\\n' }
              ]
            }
          },
          { type: 'item.completed', item: { id: 'm1', type: 'mcp_tool_call', server: 'docs', tool: 'lookup', arguments: { q: 'test' }, result: { ok: true } } },
          { type: 'item.completed', item: { id: 'a1', type: 'agent_message', text: isResume ? 'Resumed turn complete.' : 'Initial turn complete.' } },
          { type: 'turn.completed', usage: { input_tokens: 116500, cached_input_tokens: 58250, output_tokens: 279 } }
        ];
        for (const ev of events) {
          process.stdout.write(JSON.stringify(ev) + '\\n');
        }
        process.exit(0);
      });
    `, 'utf8');

    const fakeBin = join(tmp.dir, 'codex-exec-bin');
    let clock = 1_000_000;
    const liveUpdates = [];
    const res1 = await runCodexExec({
      binPath: fakeBin,
      fromPath: true,
      prompt: 'Fix src/app.mjs',
      cwd: ws,
      permission: 'workspace-exec',
      model: 'cpa/gpt-6.2-astra',
      reasoningEffort: 'ultra',
      platform: 'linux',
      env: { ...process.env, CODEX_THREAD_ID: 'stale-thread', CODEX_SESSION_ID: 'stale-session' },
      spawnFn: makeFakeSpawnForNodeScript(mockCodex, fakeBin),
      now: () => {
        clock += 200;
        return clock;
      },
      onStepUpdate: snap => {
        liveUpdates.push(snap);
      }
    });

    assert.equal(res1.ok, true);
    assert.equal(res1.threadId, 'thr_abc12345');
    assert.equal(res1.resumeCommand, 'codex resume thr_abc12345');
    assert.equal(res1.text, 'Initial turn complete.');
    assert.equal(res1.contextWindow, 500000);
    assert.equal(res1.lastInputTokens, 116500);
    assert.equal(res1.lastCachedTokens, 58250);
    assert.equal(res1.usage.inputTokens, 116500);
    assert.equal(res1.usage.cachedInputTokens, 58250);
    assert.equal(res1.usage.outputTokens, 279);
    assert.ok(typeof res1.speedTps === 'number' && res1.speedTps > 0);
    assert.deepEqual(res1.touchedFiles, [{ path: 'src/app.mjs', added: 2, removed: 1 }]);
    assert.equal(res1.totalAdded, 2);
    assert.equal(res1.totalRemoved, 1);
    assert.ok(liveUpdates.length >= 7);
    assert.equal(res1.steps[0].thinking, 'Inspecting project files.');
    assert.equal(res1.steps[0].toolCalls[0].name, 'run_command');
    assert.equal(res1.steps[0].toolCalls[0].ok, true);
    assert.equal(res1.steps[0].toolCalls[1].name, 'apply_patch');
    assert.equal(res1.steps[0].toolCalls[1].path, 'src/app.mjs');
    assert.equal(res1.steps[0].toolCalls[1].added, 2);
    assert.equal(res1.steps[0].toolCalls[1].removed, 1);
    assert.equal(res1.steps[0].toolCalls[2].name, 'docs/lookup');

    const recorded1 = JSON.parse(await import('node:fs').then(fs => fs.readFileSync(argsLogFile, 'utf8')));
    assert.deepEqual(recorded1.args, [
      'exec', '--json', '--skip-git-repo-check',
      '-C', ws,
      '-s', 'workspace-write',
      '-m', 'cpa/gpt-6.2-astra',
      '-c', 'model_reasoning_effort="ultra"',
      '-'
    ]);
    assert.equal(recorded1.args.includes('--dangerously-bypass-approvals-and-sandbox'), false);
    assert.equal(recorded1.prompt, 'Fix src/app.mjs');
    assert.equal(recorded1.hasThreadEnv, false);
    assert.equal(recorded1.hasSessionEnv, false);
    assert.equal(recorded1.noColor, '1');

    // Resume run: verifies `exec resume` with `-c sandbox_mode="read-only"` and exact case slug
    const res2 = await runCodexExec({
      binPath: fakeBin,
      fromPath: false,
      prompt: 'Follow-up check',
      cwd: ws,
      permission: 'read-only',
      model: 'cpa/GPT-6.2-Astra',
      reasoningEffort: 'xhigh',
      platform: 'win32',
      sessionId: 'thr_abc12345',
      spawnFn: makeFakeSpawnForNodeScript(mockCodex, fakeBin)
    });
    assert.equal(res2.ok, true);
    assert.equal(res2.text, 'Resumed turn complete.');
    assert.equal(res2.resumeCommand, `"${fakeBin}" resume thr_abc12345`);

    const recorded2 = JSON.parse(await import('node:fs').then(fs => fs.readFileSync(argsLogFile, 'utf8')));
    assert.deepEqual(recorded2.args, [
      'exec', 'resume', '--json', '--skip-git-repo-check',
      '-c', 'sandbox_mode="read-only"',
      '-c', 'windows.sandbox="unelevated"',
      '-m', 'cpa/GPT-6.2-Astra',
      '-c', 'model_reasoning_effort="xhigh"',
      'thr_abc12345',
      '-'
    ]);

    // Explicit stdin error handling: non-benign write error must reject explicitly
    const makeFakeChild = ({ stdinErr, exitCode }) => {
      const child = new EventEmitter();
      child.stdout = new PassThrough();
      child.stderr = new PassThrough();
      child.stdin = new PassThrough();
      child.exitCode = null;
      child.killed = false;
      child.kill = () => { child.killed = true; };
      child.stdin.end = (_data, _enc, cb) => {
        setImmediate(() => {
          if (stdinErr) {
            child.stdin.emit('error', stdinErr);
            if (typeof cb === 'function') cb(stdinErr);
          } else if (typeof cb === 'function') {
            cb(null);
          }
          child.stdout.end(JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: 'ok' } }) + '\n');
          child.exitCode = exitCode;
          child.emit('close', exitCode);
        });
      };
      return child;
    };

    const eioErr = Object.assign(new Error('I/O failure'), { code: 'EIO' });
    await assert.rejects(
      () => runCodexExec({
        binPath: fakeBin,
        prompt: 'test',
        cwd: ws,
        spawnFn: () => makeFakeChild({ stdinErr: eioErr, exitCode: 0 })
      }),
      err => err.code === 'EIO'
    );

    const epipeFailErr = Object.assign(new Error('broken pipe'), { code: 'EPIPE' });
    await assert.rejects(
      () => runCodexExec({
        binPath: fakeBin,
        prompt: 'test',
        cwd: ws,
        spawnFn: () => makeFakeChild({ stdinErr: epipeFailErr, exitCode: 1 })
      }),
      err => err.code === 'EPIPE'
    );

    // Benign EPIPE after clean exit (code === 0) is ignored cleanly
    const benignRes = await runCodexExec({
      binPath: fakeBin,
      prompt: 'test',
      cwd: ws,
      spawnFn: () => makeFakeChild({ stdinErr: epipeFailErr, exitCode: 0 })
    });
    assert.equal(benignRes.ok, true);
    assert.equal(benignRes.text, 'ok');

    // Rejects unsafe model / reasoningEffort / sessionId inputs
    await assert.rejects(() => runCodexExec({ binPath: fakeBin, prompt: 'hi', model: '-evil' }), err => err.code === 'invalid-model');
    await assert.rejects(() => runCodexExec({ binPath: fakeBin, prompt: 'hi', reasoningEffort: 'high;rm' }), err => err.code === 'invalid-reasoning-effort');
    await assert.rejects(() => runCodexExec({ binPath: fakeBin, prompt: 'hi', sessionId: '../escape' }), err => err.code === 'invalid-session-id');

    // normalizeCodexModelEntry preserves exact slug from id / slug fallback
    assert.equal(normalizeCodexModelEntry({ slug: 'cpa/My-Case-Model', supported_reasoning_levels: [{ effort: 'max' }] }).model, 'cpa/My-Case-Model');

    // Non-fatal config warning item.completed(error) must NOT fail a completed exit-0 run,
    // and MCP tool_call result.content[].text is cleanly unwrapped for UI display
    const makeStreamChild = (events, exitCode = 0) => {
      const child = new EventEmitter();
      child.stdout = new PassThrough();
      child.stderr = new PassThrough();
      child.stdin = new PassThrough();
      child.exitCode = null;
      child.killed = false;
      child.kill = () => { child.killed = true; };
      child.stdin.end = (_data, _enc, cb) => {
        setImmediate(() => {
          if (typeof cb === 'function') cb(null);
          child.stdout.end(events.map(e => JSON.stringify(e)).join('\n') + '\n');
          child.exitCode = exitCode;
          child.emit('close', exitCode);
        });
      };
      return child;
    };

    const warnOk = await runCodexExec({
      binPath: fakeBin,
      prompt: 'test warning resilience',
      cwd: ws,
      spawnFn: () => makeStreamChild([
        { type: 'item.completed', item: { type: 'error', message: 'Codex is ignoring 1 unrecognized configuration setting: tools.view_image' } },
        { type: 'item.completed', item: { id: 'mcp1', type: 'mcp_tool_call', server: 'node_repl', tool: 'js', arguments: { code: '1+1' }, result: { content: [{ type: 'text', text: '2' }] } } },
        { type: 'item.completed', item: { type: 'agent_message', text: 'All checks passed.' } },
        { type: 'turn.completed', usage: { input_tokens: 1000, cached_input_tokens: 600, output_tokens: 50 } }
      ], 0)
    });
    assert.equal(warnOk.ok, true);
    assert.equal(warnOk.text, 'All checks passed.');
    assert.equal(warnOk.warnings.length, 1);
    assert.equal(warnOk.steps[0].toolCalls[0].output, '2');

    // Fatal turn.failed must still reject even with exit code 0
    await assert.rejects(
      () => runCodexExec({
        binPath: fakeBin,
        prompt: 'test fatal turn',
        cwd: ws,
        spawnFn: () => makeStreamChild([
          { type: 'turn.failed', error: { message: 'Model quota exceeded' } }
        ], 0)
      }),
      err => err.code === 'codex-exec-failed' && /Model quota exceeded/.test(err.message)
    );

    // Standalone error event with no turn.completed and no text must still reject
    await assert.rejects(
      () => runCodexExec({
        binPath: fakeBin,
        prompt: 'test standalone error',
        cwd: ws,
        spawnFn: () => makeStreamChild([
          { type: 'error', message: 'Authentication failed' }
        ], 0)
      }),
      err => err.code === 'codex-exec-failed' && /Authentication failed/.test(err.message)
    );
  } finally {
    tmp.clean();
  }
});
