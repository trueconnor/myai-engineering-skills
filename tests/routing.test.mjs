import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import test from 'node:test';

const repoRoot = path.resolve(import.meta.dirname, '..');
const router = path.join(repoRoot, 'plugins/myai-engineering-skills/scripts/route.mjs');

function route(prompt, files = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'myai-skill-route-'));
  try {
    for (const [relative, content] of Object.entries(files)) {
      const target = path.join(root, relative);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content);
    }
    return JSON.parse(execFileSync(process.execPath, [router, '--root', root, '--prompt', prompt, '--json'], { encoding: 'utf8' }));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

test('ContractAgent sales client routes to WeChat Mini Program, not React Native', () => {
  const result = route('ContractAgent 的销售端做微信小程序，先设计核心页面');
  assert.equal(result.primary.id, 'wechat-mini-program-frontend');
  assert.ok(!result.candidates.some((item) => item.id === 'mobile-frontend'));
});

test('generic mobile wording discovers but does not invent a framework', () => {
  const result = route('为 ContractAgent 规划一个移动端客户端');
  assert.equal(result.primary, null);
});

test('Expo evidence routes to mobile and never to Mini Program', () => {
  const result = route('Implement the mobile account screen', {
    'package.json': JSON.stringify({ dependencies: { expo: '^55.0.0', 'react-native': '^0.83.0' } }),
    'src/screens/account.tsx': "import { View } from 'react-native';"
  });
  assert.equal(result.primary.id, 'mobile-frontend');
  assert.ok(!result.candidates.some((item) => item.id === 'wechat-mini-program-frontend'));
});

test('Mini Program files are a strong structural signal', () => {
  const result = route('实现销售客户端登录页', {
    'project.config.json': JSON.stringify({ miniprogramRoot: 'miniprogram/' }),
    'miniprogram/pages/login/index.wxml': '<view>Login</view>',
    'miniprogram/pages/login/index.js': 'Page({})'
  });
  assert.equal(result.primary.id, 'wechat-mini-program-frontend');
});

test('regulator web wording does not infer Next.js or Electron', () => {
  const result = route('监管端先做 Web，未来可能考虑 Electron；请审查界面体验');
  assert.equal(result.primary.id, 'web-interface-quality');
  assert.ok(!result.candidates.some((item) => item.id === 'nextjs'));
});

test('Next.js structural evidence activates official Vercel guidance', () => {
  const result = route('Implement the dashboard page', {
    'package.json': JSON.stringify({ dependencies: { next: '^16.0.0', react: '^19.0.0' } }),
    'app/dashboard/page.tsx': 'export default function Page(){ return <main /> }'
  });
  assert.ok(result.candidates.some((item) => item.id === 'nextjs'));
});

test('Vercel optimization needs Vercel-specific evidence', () => {
  const generic = route('Reduce our AWS cost and latency');
  assert.ok(!generic.candidates.some((item) => item.id === 'vercel-optimization'));
  const specific = route('Reduce Vercel cost and function usage', { 'vercel.json': '{}' });
  assert.equal(specific.primary.id, 'vercel-optimization');
});

test('explicit capability lookup is deterministic', () => {
  const output = execFileSync(process.execPath, [router, '--capability', 'react-composition', '--json'], { encoding: 'utf8' });
  const result = JSON.parse(output);
  assert.equal(result.matches[0].id, 'react-composition');
});

const agentId = 'model-aware-agent-design';
const webAgentFiles = {
  'package.json': JSON.stringify({ dependencies: { react: '^19.0.0', next: '^16.0.0', electron: '^40.0.0' } }),
  'src/panel.tsx': "import React from 'react'; export default function Panel(){return <main />}",
  'src/style.css': 'body { color: black; }'
};

test('model/tool diagnosis outranks incidental web framework evidence', () => {
  for (const prompt of [
    '模型总是反复调用工具失败，如何让 agent 适应模型？',
    'Investigate model-specific tool calling behavior and trace failure analysis',
    'Improve the agent tool schema so repeated calls recover correctly',
    'Evaluate the agent tool contract on fresh multi-step tasks'
  ]) {
    const result = route(prompt, webAgentFiles);
    assert.equal(result.primary?.id, agentId, prompt);
    assert.deepEqual(result.complements.map((item) => item.id), ['methods', 'ml']);
  }
});

test('diagnosis is discoverable without repository evidence', () => {
  assert.equal(route('分析模型特点，让 agent 减少试错').primary?.id, agentId);
  assert.equal(route('agent tool retries need diagnosis').primary?.id, agentId);
});

test('generic AI, service work and task-facing dashboards do not activate the method', () => {
  for (const prompt of [
    'Build an AI dashboard',
    'Reduce API latency and HTTP 429 errors',
    'Train a model on labeled records',
    '总结这个模型特点和训练数据',
    '比较两个模型的推理速度',
    '只改工具调用统计看板，展示模型工具失败次数',
    'Style the tool-call dashboard for model-specific tool failures',
    'only troubleshoot HTTP 429 for agent tool retries'
  ]) {
    const result = route(prompt, webAgentFiles);
    assert.ok(!result.candidates.some((item) => item.id === agentId), prompt);
  }
});

test('model libraries and diagnosis prose cannot activate a task-scoped method alone', () => {
  const result = route('Fix the settings form layout', {
    ...webAgentFiles,
    'package.json': JSON.stringify({ dependencies: { '@langchain/core': '^1.0.0', 'qwen-agent': '*', react: '^19.0.0' } }),
    'docs/research.md': 'model-specific tool failures; agent tool retries; model-aware-agent-design'
  });
  assert.ok(!result.candidates.some((item) => item.id === agentId));
});

test('unrelated documentation cannot veto a model/tool investigation', () => {
  const result = route('Investigate model-specific tool failures', {
    ...webAgentFiles,
    'docs/archive.md': 'only train model weights; tool-call dashboard'
  });
  assert.equal(result.primary?.id, agentId);
});

test('new capability can be selected directly', () => {
  const output = execFileSync(process.execPath, [router, '--capability', agentId, '--json'], { encoding: 'utf8' });
  assert.equal(JSON.parse(output).matches[0].bodyPath, `capabilities/original/${agentId}/SKILL.md`);
});
