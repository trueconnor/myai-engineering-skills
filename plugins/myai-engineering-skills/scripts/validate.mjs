#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pluginRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const failures = [];
const assert = (condition, message) => { if (!condition) failures.push(message); };
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

const plugin = readJson(path.join(pluginRoot, '.codex-plugin/plugin.json'));
assert(plugin.name === 'myai-engineering-skills', 'plugin name is incorrect');
assert(plugin.skills === './skills/', 'plugin skills path must remain ./skills/');

const nativeDirs = fs.readdirSync(path.join(pluginRoot, 'skills'), { withFileTypes: true }).filter((item) => item.isDirectory());
assert(nativeDirs.length === 10, `expected 10 native entry skills, found ${nativeDirs.length}`);
for (const dir of nativeDirs) {
  const file = path.join(pluginRoot, 'skills', dir.name, 'SKILL.md');
  assert(fs.existsSync(file), `missing native SKILL.md: ${dir.name}`);
  if (!fs.existsSync(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  assert(/^---\nname: [a-z0-9-]+\ndescription: .+\n---\n/s.test(text), `invalid frontmatter: ${dir.name}`);
}

const catalog = readJson(path.join(pluginRoot, 'capabilities/catalog.json'));
const originalDirs = fs.readdirSync(path.join(pluginRoot, 'capabilities/original'), { withFileTypes: true });
for (const dir of originalDirs.filter((item) => item.isDirectory())) {
  assert(Object.hasOwn(catalog.capabilities, dir.name), `unregistered specialist directory: ${dir.name}`);
}
for (const [id, entry] of Object.entries(catalog.capabilities)) {
  assert(fs.existsSync(path.join(pluginRoot, entry.bodyPath)), `missing catalog body: ${id} -> ${entry.bodyPath}`);
  assert((entry.promptSignals?.noneOf?.length ?? 0) > 0, `missing negative signals: ${id}`);
}

const upstream = readJson(path.join(pluginRoot, 'capabilities/vercel/UPSTREAM.json'));
const manifest = readJson(path.join(pluginRoot, 'capabilities/vercel/skill-manifest.json'));
assert(Object.keys(manifest.skills).length === upstream.skillCount, `Vercel count mismatch: expected ${upstream.skillCount}`);
for (const id of Object.keys(manifest.skills)) {
  assert(fs.existsSync(path.join(pluginRoot, 'capabilities/vercel', id, 'SKILL.md')), `missing Vercel skill: ${id}`);
}
assert(fs.existsSync(path.join(pluginRoot, 'capabilities/vercel/LICENSE')), 'missing retained Vercel license');

if (failures.length) {
  failures.forEach((message) => console.error(`FAIL ${message}`));
  process.exit(1);
}
console.log(`OK plugin=${plugin.version} native=${nativeDirs.length} original=${Object.keys(catalog.capabilities).length} vercel=${Object.keys(manifest.skills).length}`);
