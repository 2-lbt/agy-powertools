import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createQuotaTracker } from '../lib/quota.mjs';

const BASE = 1_796_300_000_000;
const MINUTE = 60_000;
const EMAIL = 'user@example.com';
const RATES = [{ model: 'gemini-4-neon', input: 2, output: 12, cache: 0.2 }];

function request(timestampMs, isRemotePeer = false) {
  return {
    model: 'Gemini 4 Neon',
    timestampMs,
    durationMs: 1_000,
    inputTokens: 1_000_000,
    outputTokens: 50_000,
    accountEmail: EMAIL,
    isRemotePeer
  };
}

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'agy-quota-sync-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const observe = (remainingFraction, requests, now = BASE) => createQuotaTracker(dir).observe(
    [{ buckets: [{ bucketId: 'gemini-weekly', remainingFraction, resetTimeMs: BASE + 6 * 86_400_000 }] }],
    requests,
    RATES,
    now,
    EMAIL
  ).estimates[0];
  const sample = () => JSON.parse(readFileSync(join(dir, 'quota-samples.json'), 'utf8'))[0];
  return { observe, sample };
}

test('delayed peer requests fill an unexplained mid-cycle drop after tracker reload', t => {
  const { observe, sample } = fixture(t);
  const local = [10_000, 20_000, 30_000].map(offset => request(BASE - offset));
  const peers = [10_000, 20_000, 30_000].map(offset => request(BASE + offset, true));

  observe(0.875, local);
  const delayed = observe(0.8125, local, BASE + MINUTE);
  assert.equal(delayed.estimateUsd, null);
  assert.equal(sample().hasRemoteGap, true);
  assert.equal(sample().remoteGapLocked, undefined);
  assert.deepEqual(sample().checkpoints.map(cp => cp.observedRequests), [3, 3]);

  const recovered = observe(0.8125, [...local, ...peers], BASE + 2 * MINUTE);
  assert.equal(sample().hasRemoteGap, undefined);
  assert.equal(sample().remoteGapLocked, undefined);
  assert.deepEqual(sample().checkpoints.map(cp => cp.observedRequests), [3, 6]);
  assert.equal(recovered.observedRequests, 3);
  assert.ok(Math.abs(recovered.estimateUsd - 124.8) < 1e-9);
  assert.equal(recovered.estimateTokens, 50_400_000);
});

test('successive zero-request checkpoints can recover once both receive delayed peer usage', t => {
  const { observe, sample } = fixture(t);
  observe(0.96875, []);
  observe(0.953125, [], BASE + MINUTE);
  assert.equal(sample().hasRemoteGap, true);
  assert.equal(sample().remoteGapLocked, undefined);

  const prefix = request(BASE - 30_000, true);
  const peers = [10_000, 20_000, 30_000].map(offset => request(BASE + offset, true));
  observe(0.953125, [prefix], BASE + 2 * MINUTE);
  assert.equal(sample().hasRemoteGap, true);
  const recovered = observe(0.953125, [prefix, ...peers], BASE + 3 * MINUTE);
  assert.equal(sample().hasRemoteGap, undefined);
  assert.deepEqual(sample().checkpoints.map(cp => cp.observedRequests), [1, 4]);
  assert.equal(recovered.observedRequests, 3);
  assert.ok(Math.abs(recovered.estimateUsd - 499.2) < 1e-9);
});

test('requests billed after an unexplained drop cannot clear it or calibrate the full cycle', t => {
  const { observe, sample } = fixture(t);
  const local = [10_000, 20_000, 30_000].map(offset => request(BASE - offset));
  observe(0.875, local);
  observe(0.8125, local, BASE + MINUTE);

  const later = [...local, request(BASE + MINUTE + 10_000)];
  const estimate = observe(0.8125, later, BASE + 2 * MINUTE);
  assert.equal(sample().hasRemoteGap, true);
  assert.equal(sample().remoteGapLocked, undefined);
  assert.equal(estimate.estimateUsd, null);
  assert.equal(estimate.estimateTokens, null);
});

test('the gap locks only when the checkpoint needed to explain it is evicted', t => {
  const { observe, sample } = fixture(t);
  const local = [10_000, 20_000, 30_000].map(offset => request(BASE - offset));
  observe(0.9375, local);
  local.push(request(BASE + 10_000));
  observe(0.90625, local, BASE + MINUTE);
  observe(0.875, local, BASE + 2 * MINUTE);

  for (let i = 1; i <= 14; i++) {
    const now = BASE + (2 + i) * MINUTE;
    local.push(request(now - 10_000));
    observe(0.875 - i / 32, local, now);
  }
  assert.equal(sample().checkpoints.length, 16);
  assert.equal(sample().checkpoints[0].atMs, BASE + MINUTE);
  assert.equal(sample().hasRemoteGap, true);
  assert.equal(sample().remoteGapLocked, undefined);

  local.push(request(BASE + 17 * MINUTE - 10_000));
  observe(0.875 - 15 / 32, local, BASE + 17 * MINUTE);
  assert.equal(sample().checkpoints[0].atMs, BASE + 2 * MINUTE);
  assert.equal(sample().remoteGapLocked, true);

  const delayedPeer = request(BASE + MINUTE + 10_000, true);
  const estimate = observe(0.875 - 15 / 32, [...local, delayedPeer], BASE + 18 * MINUTE);
  assert.equal(sample().hasRemoteGap, true);
  assert.equal(sample().remoteGapLocked, true);
  assert.equal(estimate.observedRequests, 15);
  assert.ok(Math.abs(estimate.estimateUsd - 83.2) < 1e-9);
});

test('sharedQuotaPool pools multi-email and unattributed SSH peer requests while default false isolates by email (#237)', t => {
  const familyPeer = (timestampMs, extra = {}) => ({
    ...request(timestampMs, true),
    accountEmail: 'family-member@example.com',
    ...extra
  });

  // 1. Default sharedQuotaPool: false continues isolating other-email and unattributed isSshPeer requests
  const isolatedDir = mkdtempSync(join(tmpdir(), 'agy-quota-isolated-'));
  t.after(() => rmSync(isolatedDir, { recursive: true, force: true }));
  const isolatedGroups = remainingFraction => [{
    buckets: [
      { bucketId: 'gemini-5h', window: '5h', remainingFraction, resetTimeMs: BASE + 4 * 3_600_000 },
      { bucketId: 'gemini-weekly', window: 'weekly', remainingFraction, resetTimeMs: BASE + 6 * 86_400_000 }
    ]
  }];
  const local = [10_000, 20_000, 30_000].map(offset => request(BASE - offset));
  const familyPeers = [
    familyPeer(BASE + 10_000),
    familyPeer(BASE + 20_000),
    familyPeer(BASE + 30_000, { accountEmail: '', isSshPeer: true })
  ];
  const isolatedTracker = createQuotaTracker(isolatedDir);
  isolatedTracker.observe(isolatedGroups(0.875), local, RATES, BASE, EMAIL);
  const isolatedSecond = isolatedTracker.observe(isolatedGroups(0.8125), [...local, ...familyPeers], RATES, BASE + MINUTE, EMAIL);
  for (const est of isolatedSecond.estimates) {
    assert.equal(est.estimateUsd, null, 'default isolation must drop other-email and unattributed SSH peer requests');
    assert.equal(est.observedRequests, 0);
  }
  const isolatedSamples = JSON.parse(readFileSync(join(isolatedDir, 'quota-samples.json'), 'utf8'));
  assert.equal(isolatedSamples.every(s => s.hasRemoteGap === true), true);

  // Turning sharedQuotaPool on later backfills checkpoints and clears the family-group remote gap
  const recovered = createQuotaTracker(isolatedDir).observe(
    isolatedGroups(0.8125),
    [...local, ...familyPeers],
    RATES,
    BASE + 2 * MINUTE,
    EMAIL,
    { sharedQuotaPool: true }
  );
  for (const est of recovered.estimates) {
    assert.equal(est.observedRequests, 3);
    assert.ok(Math.abs(est.estimateUsd - 124.8) < 1e-9);
    assert.equal(est.estimateTokens, 50_400_000);
  }
  const recoveredSamples = JSON.parse(readFileSync(join(isolatedDir, 'quota-samples.json'), 'utf8'));
  assert.equal(recoveredSamples.every(s => s.hasRemoteGap === undefined), true);

  // 2. Opt-in sharedQuotaPool: true pools multi-email and unattributed SSH peer requests from the start without remote gap
  const pooledDir = mkdtempSync(join(tmpdir(), 'agy-quota-pooled-'));
  t.after(() => rmSync(pooledDir, { recursive: true, force: true }));
  const pooledTracker = createQuotaTracker(pooledDir);
  const firstPooled = pooledTracker.observe(
    isolatedGroups(0.875),
    local,
    RATES,
    BASE,
    EMAIL,
    { sharedQuotaPool: true }
  );
  assert.equal(firstPooled.estimates[0].observedRequests, 3);
  const secondPooled = pooledTracker.observe(
    isolatedGroups(0.8125),
    [...local, ...familyPeers],
    RATES,
    BASE + MINUTE,
    EMAIL,
    { sharedQuotaPool: true, resolveAccountEmail: req => req.accountEmail || '' }
  );
  for (const est of secondPooled.estimates) {
    assert.equal(est.observedRequests, 3);
    assert.ok(Math.abs(est.observedCostUsd - 7.8) < 1e-9);
    assert.ok(Math.abs(est.estimateUsd - 124.8) < 1e-9);
    assert.equal(est.estimateTokens, 50_400_000);
  }
  const pooledSamples = JSON.parse(readFileSync(join(pooledDir, 'quota-samples.json'), 'utf8'));
  assert.equal(pooledSamples.every(s => s.hasRemoteGap === undefined), true);

  // Turning sharedQuotaPool back off drops pooled checkpoints and isolates cleanly to EMAIL
  const backToIsolated = createQuotaTracker(pooledDir).observe(
    isolatedGroups(0.8125),
    [...local, ...familyPeers],
    RATES,
    BASE + 2 * MINUTE,
    EMAIL,
    { sharedQuotaPool: false }
  );
  for (const est of backToIsolated.estimates) {
    assert.equal(est.observedRequests, 3);
    assert.ok(Math.abs(est.observedCostUsd - 7.8) < 1e-9);
    assert.ok(Math.abs(est.estimateUsd - (7.8 / 0.1875)) < 1e-9);
  }
});
