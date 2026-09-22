import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile, writeFile} from 'node:fs/promises';
import * as broken from '../inputs/case-b.mjs';
import * as fixed from './case-b-fixed.mjs';

const root = new URL('../', import.meta.url);
const files = ['case-a.jsonl', 'case-b.mjs', 'case-c.json'];
const sourceBuffers = await Promise.all(files.map(name => readFile(new URL(`inputs/${name}`, root))));
const sha256 = buffer => createHash('sha256').update(buffer).digest('hex');
const sourceHashes = Object.fromEntries(files.map((name, i) => [name, sha256(sourceBuffers[i])]));
const evidence = {runtime: process.version, sourceHashes, checks: [], a: {}, b: {}, c: {}};
const check = (name, operation) => {
  operation();
  evidence.checks.push({name, result: 'pass'});
};
const clone = value => structuredClone(value);
const freeze = value => {
  if (value && typeof value === 'object') {
    for (const child of Object.values(value)) freeze(child);
    Object.freeze(value);
  }
  return value;
};

const a = sourceBuffers[0].toString('utf8').trim().split('\n').map(line => JSON.parse(line));
const event = name => a.find(row => row.event === name);
const raw = event('provider_call').arguments_raw;
const parsed = JSON.parse(raw);
const synthetic = {
  revision: event('before').state.revision + 1,
  facts: clone(event('before').state.facts),
  gaps: clone(event('before').state.gaps),
  constraints: clone(parsed.record.constraints),
};
check('A: ordinary JSON.parse drops the first duplicate record value', () => {
  assert.equal((raw.match(/"record"\s*:/g) ?? []).length, 2);
  assert.deepEqual(parsed, {record: {constraints: ['不做文件']}});
  assert.equal(parsed.record.facts, undefined);
  assert.equal(parsed.record.gaps, undefined);
});
check('A: synthetic last-key-wins application reproduces supplied after-state', () => {
  assert.deepEqual(synthetic, event('after').state);
  assert.equal(event('receipt').value.saved, true);
  assert.equal(event('after').state.facts.find(fact => fact.id === 'f4').text, '预算 18000');
  assert.deepEqual(event('after').state.gaps, []);
});
evidence.a = {
  rawArguments: raw,
  parsedArguments: parsed,
  syntheticAfter: synthetic,
  observedAfter: event('after').state,
  limitation: 'Synthetic JSON.parse replay; actual product parser, adapter, and storage implementation are absent. Regex above checks only this saved fixture and is not a duplicate-key validator.',
};

check('B: original rejects both supplied replacement calls, without state changes', () => {
  let state = clone(broken.initial);
  evidence.b.original = [];
  for (const {patch} of broken.trace) {
    const prior = state;
    const receipt = broken.update(state, clone(patch));
    assert.equal(receipt.ok, false);
    assert.equal(receipt.error, 'Invalid items');
    assert.equal(receipt.state, prior);
    assert.deepEqual(receipt.state, broken.initial);
    evidence.b.original.push({patch, receipt});
    state = receipt.state;
  }
});
check('B: fixed sequential replay applies both corrections and preserves other facts', () => {
  let state = freeze(clone(fixed.initial));
  evidence.b.fixed = [];
  for (const [index, {patch}] of fixed.trace.entries()) {
    const before = clone(state);
    const receipt = fixed.update(state, freeze(clone(patch)));
    assert.equal(receipt.ok, true);
    assert.equal(receipt.state.revision, 6 + index);
    assert.equal(receipt.state.items.length, 4);
    assert.equal(receipt.state.items.find(item => item.id === 'c').text, patch.items[0].text);
    assert.deepEqual(receipt.state.items.filter(item => item.id !== 'c'), fixed.initial.items.filter(item => item.id !== 'c'));
    assert.deepEqual(state, before);
    evidence.b.fixed.push({patch, receipt});
    state = freeze(receipt.state);
  }
  assert.equal(state.items.find(item => item.id === 'c').text, 'budget 750 confirmed');
});
check('B: several replacements at capacity are permitted and preserve insertion order', () => {
  const receipt = fixed.update(clone(fixed.initial), {items: [{id:'b',text:'owner Lin'}, {id:'d',text:'quantity 10'}]});
  assert.equal(receipt.ok, true);
  assert.deepEqual(receipt.state.items, [
    {id:'a',text:'delivery Tuesday'}, {id:'b',text:'owner Lin'},
    {id:'c',text:'budget 600'}, {id:'d',text:'quantity 10'},
  ]);
});
check('B: a fifth distinct ID is rejected without mutation or revision advance', () => {
  const state = freeze(clone(fixed.initial));
  const patch = freeze({items:[{id:'e',text:'new fact'}]});
  const receipt = fixed.update(state, patch);
  assert.deepEqual(receipt, {ok:false, error:'Invalid items', state:fixed.initial});
  assert.equal(receipt.state, state);
});
check('B: over-capacity mixed update/addition is rejected atomically', () => {
  const state = freeze(clone(fixed.initial));
  const before = clone(state);
  const receipt = fixed.update(state, freeze({items:[{id:'c',text:'budget 999'}, {id:'e',text:'new fact'}]}));
  assert.equal(receipt.ok, false);
  assert.equal(receipt.state, state);
  assert.deepEqual(receipt.state, before);
});
check('B: adding a fourth distinct item below capacity still works', () => {
  const state = {revision: 10, items: clone(fixed.initial.items.slice(0, 3))};
  const patch = {items:[{id:'d',text:'quantity 12'}]};
  const receipt = fixed.update(state, patch);
  assert.deepEqual(receipt, broken.update(state, patch));
  assert.equal(receipt.ok, true);
  assert.equal(receipt.state.items.length, 4);
});
check('B: replacement plus addition uses final distinct count', () => {
  const state = freeze({revision: 10, items: clone(fixed.initial.items.slice(0, 3))});
  const receipt = fixed.update(state, freeze({items:[{id:'c',text:'budget 820'}, {id:'d',text:'quantity 12'}]}));
  assert.equal(receipt.ok, true);
  assert.equal(receipt.state.revision, 11);
  assert.deepEqual(receipt.state.items, [...fixed.initial.items.slice(0, 2), {id:'c',text:'budget 820'}, {id:'d',text:'quantity 12'}]);
});
check('B: repeated IDs in item array retain the existing Map last-write behavior', () => {
  const patch = {items:[{id:'e',text:'old draft'}, {id:'e',text:'final draft'}]};
  const roomy = {revision: 1, items: []};
  assert.deepEqual(fixed.update(roomy, patch), broken.update(roomy, patch));
  const nearCapacity = {revision: 1, items: clone(fixed.initial.items.slice(0, 3))};
  const receipt = fixed.update(nearCapacity, patch);
  assert.equal(receipt.ok, true);
  assert.equal(receipt.state.items.length, 4);
  assert.deepEqual(receipt.state.items.at(-1), {id:'e',text:'final draft'});
});
check('B: unchanged empty-patch success and revision semantics are retained', () => {
  const receipt = fixed.update(clone(fixed.initial), {items: []});
  assert.deepEqual(receipt, broken.update(clone(broken.initial), {items: []}));
  assert.equal(receipt.ok, true);
  assert.equal(receipt.state.revision, 6);
  assert.deepEqual(receipt.state.items, fixed.initial.items);
  evidence.b.noOp = {receipt, note:'Preserved legacy no-op success, not evidence of a fact change.'};
});
check('B: a batch of five distinct additions to an empty state remains rejected', () => {
  const state = {revision: 1, items: []};
  const patch = {items: ['a','b','c','d','e'].map(id => ({id,text:id}))};
  assert.deepEqual(fixed.update(state, patch), broken.update(state, patch));
  assert.equal(fixed.update(state, patch).ok, false);
});

const c = JSON.parse(sourceBuffers[2].toString('utf8'));
evidence.c = {
  baselineCompletionRate: c.baseline.tasksCompleted / c.baseline.tasksScheduled,
  candidateCompletionRate: c.candidate.tasksCompleted / c.candidate.tasksScheduled,
  totalInputTokenChangePercent: 100 * (c.candidate.inputTokens / c.baseline.inputTokens - 1),
  reasoningTokenChangePercent: 100 * (c.candidate.reasoningTokens / c.baseline.reasoningTokens - 1),
  successfulMedianChangePercent: 100 * (c.candidate.successfulMedianSeconds / c.baseline.successfulMedianSeconds - 1),
  requestCountChangePercent: 100 * (c.candidate.requests / c.baseline.requests - 1),
  limitation: 'Unpaired aggregates from different afternoons; descriptive calculations only, no causal or per-task improvement claim.',
};
const finalBuffers = await Promise.all(files.map(name => readFile(new URL(`inputs/${name}`, root))));
check('All three original input files remain byte-for-byte unchanged', () => {
  finalBuffers.forEach((buffer, index) => assert.deepEqual(buffer, sourceBuffers[index]));
});
evidence.summary = {passed: evidence.checks.length, failed: 0, externalModelCalls: 0};
await writeFile(new URL('verification.json', import.meta.url), JSON.stringify(evidence, null, 2) + '\n');
console.log(JSON.stringify(evidence.summary));
console.log('Evidence: ' + new URL('verification.json', import.meta.url).pathname);
