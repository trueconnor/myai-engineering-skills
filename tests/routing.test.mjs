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

test('a Mini Program request stays with the kernel even with mobile app wording', () => {
  const result = route('ContractAgent 的移动端应用是微信小程序，先设计核心页面');
  assert.equal(result.primary, null);
  assert.ok(!result.candidates.some((item) => item.id === 'mobile-frontend'));
});

test('generic mobile wording discovers but does not invent a framework', () => {
  const result = route('为 ContractAgent 规划一个移动端客户端');
  assert.equal(result.primary, null);
});

test('Expo evidence selects mobile with the frontend kernel', () => {
  const result = route('Implement the mobile account screen', {
    'package.json': JSON.stringify({ dependencies: { expo: '^55.0.0', 'react-native': '^0.83.0' } }),
    'src/screens/account.tsx': "import { View } from 'react-native';"
  });
  assert.equal(result.primary.id, 'mobile-frontend');
  assert.equal(result.complements[0].id, 'frontend');
});

test('Mini Program files alone leave framework selection to the kernel', () => {
  const result = route('实现销售客户端登录页', {
    'project.config.json': JSON.stringify({ miniprogramRoot: 'miniprogram/' }),
    'miniprogram/pages/login/index.wxml': '<view>Login</view>',
    'miniprogram/pages/login/index.js': 'Page({})'
  });
  assert.equal(result.primary, null);
});

test('a web interface review selects the web specialist and frontend kernel', () => {
  const result = route('监管端先做 Web，未来可能考虑 Electron；请审查界面体验');
  assert.equal(result.primary.id, 'web-interface-quality');
  assert.equal(result.complements[0].id, 'frontend');
});

test('a Next.js app routes only to the available web and React specialists', () => {
  const result = route('Implement the dashboard page', {
    'package.json': JSON.stringify({ dependencies: { next: '^16.0.0', react: '^19.0.0' } }),
    'app/dashboard/page.tsx': 'export default function Page(){ return <main /> }'
  });
  assert.deepEqual(result.candidates.map((item) => item.id).sort(),
    ['react-composition', 'react-transitions', 'web-interface-quality']);
  assert.ok(result.candidates.every((item) => item.source === 'original'));
});

test('deployment configuration and hosting costs alone stay with the kernel', () => {
  const result = route('Reduce Vercel cost and function usage', { 'vercel.json': '{}' });
  assert.equal(result.primary, null);
  assert.deepEqual(result.candidates, []);
});

test('explicit capability lookup is deterministic', () => {
  const output = execFileSync(process.execPath, [router, '--capability', 'react-composition', '--json'], { encoding: 'utf8' });
  const result = JSON.parse(output);
  assert.equal(result.matches[0].id, 'react-composition');
});

test('a runbook request with an existing runbook stays with the kernel', () => {
  const result = route('Write a runbook', { 'docs/runbook.md': '# Operations' });
  assert.equal(result.primary, null);
});

test('setup documentation by itself leaves the router on the kernel', () => {
  const result = route('Write a runbook', { 'README.md': '# Example', 'docs/setup.md': '# Setup' });
  assert.equal(result.primary, null);
});

test('tool retries alone do not select a specialist', () => {
  assert.equal(route('模型总是反复调用工具失败，如何让 agent 适应模型？').primary, null);
});

test('React composition and transition prompts select their respective specialists', () => {
  const composition = route('Design compound components for React');
  assert.equal(composition.primary.id, 'react-composition');
  assert.deepEqual(composition.complements, []);
  assert.equal(route('Add a shared element transition').primary.id, 'react-transitions');
});
