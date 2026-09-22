#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const pluginRoot = path.dirname(scriptDir);

function parseArgs(argv) {
  const args = { root: process.cwd(), prompt: '', json: false, capability: '' };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--root') args.root = argv[++i];
    else if (argv[i] === '--prompt') args.prompt = argv[++i];
    else if (argv[i] === '--capability') args.capability = argv[++i];
    else if (argv[i] === '--json') args.json = true;
    else if (argv[i] === '--help' || argv[i] === '-h') args.help = true;
    else throw new Error(`Unknown argument: ${argv[i]}`);
  }
  return args;
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function walk(root, limit = 1600) {
  const ignored = new Set(['.git', 'node_modules', '.next', 'dist', 'build', 'coverage', '.turbo', 'vendor']);
  const found = [];
  const queue = [root];
  while (queue.length && found.length < limit) {
    const current = queue.shift();
    let entries = [];
    try { entries = fs.readdirSync(current, { withFileTypes: true }); } catch { continue; }
    for (const entry of entries) {
      if (ignored.has(entry.name)) continue;
      const absolute = path.join(current, entry.name);
      if (entry.isDirectory()) queue.push(absolute);
      else if (entry.isFile()) found.push(path.relative(root, absolute).split(path.sep).join('/'));
      if (found.length >= limit) break;
    }
  }
  return found;
}

function globRegex(glob) {
  let source = '';
  for (let i = 0; i < glob.length; i += 1) {
    const char = glob[i];
    if (char === '*' && glob[i + 1] === '*') {
      source += '.*';
      i += 1;
    } else if (char === '*') source += '[^/]*';
    else if (char === '?') source += '[^/]';
    else source += char.replace(/[|\\{}()[\]^$+?.]/g, '\\$&');
  }
  return new RegExp(`^${source}$`, 'i');
}

function fileMatches(files, patterns = [], regexSources = []) {
  const globs = patterns.map(globRegex);
  const regexes = regexSources.flatMap((source) => {
    try { return [new RegExp(source, 'i')]; } catch { return []; }
  });
  return files.filter((file) => globs.some((re) => re.test(file)) || regexes.some((re) => re.test(file)));
}

function readEvidence(root, files) {
  const packageFiles = files.filter((file) => /(^|\/)(package\.json|pubspec\.yaml|Package\.swift)$/.test(file));
  const sourceFiles = files.filter((file) => /\.(?:[cm]?[jt]sx?|swift|kt|kts|dart|json|wxml|wxss|vue|svelte|mdx?)$/i.test(file));
  const chunks = [];
  for (const file of [...packageFiles, ...sourceFiles.slice(0, 240)]) {
    try { chunks.push(fs.readFileSync(path.join(root, file), 'utf8').slice(0, 65536)); } catch { /* unreadable */ }
  }
  const text = chunks.join('\n').toLowerCase();
  const dependencies = new Set();
  for (const file of packageFiles.filter((item) => item.endsWith('package.json'))) {
    try {
      const pkg = readJson(path.join(root, file));
      for (const group of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
        Object.keys(pkg[group] ?? {}).forEach((name) => dependencies.add(name.toLowerCase()));
      }
    } catch { /* malformed manifests are evidence only */ }
  }
  return { text, dependencies };
}

function normalizeSignals(entry) {
  return entry.promptSignals ?? { phrases: [], allOf: [], anyOf: [], noneOf: [] };
}

function scoreEntry(id, entry, context) {
  const evidence = [];
  const prompt = context.prompt;
  const signals = normalizeSignals(entry);
  // Task-scoped methods require a strong task cue; incidental repository text cannot select or veto them.
  const negative = (signals.noneOf ?? []).find((item) => prompt.includes(String(item).toLowerCase()) || (!entry.taskScoped && context.text.includes(String(item).toLowerCase())));
  if (negative) return { id, entry, score: -Infinity, evidence: [`veto:${negative}`], vetoed: true };

  let score = 0;
  const phrase = (signals.phrases ?? []).find((item) => prompt.includes(String(item).toLowerCase()));
  if (phrase) { score += 9; evidence.push(`prompt phrase:${phrase}`); }
  let taskMatch = Boolean(phrase);

  for (const group of signals.allOf ?? []) {
    if (group.every((item) => prompt.includes(String(item).toLowerCase()))) {
      score += 7;
      taskMatch = true;
      evidence.push(`prompt all-of:${group.join('+')}`);
    }
  }

  if (entry.taskScoped && !taskMatch) return { id, entry, score: 0, evidence: ['task cue required'], vetoed: false };

  if (entry.taskScoped) evidence.push('task-scoped priority');

  const anyHits = (signals.anyOf ?? []).filter((item) => prompt.includes(String(item).toLowerCase())).slice(0, 2);
  if (anyHits.length) { score += anyHits.length * 2; evidence.push(`prompt terms:${anyHits.join(',')}`); }

  const matches = fileMatches(context.files, entry.pathPatterns, entry.pathRegexSources);
  if (matches.length) { score += 8; evidence.push(`paths:${matches.slice(0, 3).join(',')}`); }

  const deps = (entry.dependencySignals ?? []).filter((item) => context.dependencies.has(String(item).toLowerCase()));
  if (deps.length) { score += 9; evidence.push(`dependencies:${deps.slice(0, 3).join(',')}`); }

  const imports = (entry.importPatterns ?? entry.importRegexSources ?? []).filter((item) => {
    try { return new RegExp(item, 'i').test(context.text); } catch { return context.text.includes(String(item).toLowerCase()); }
  });
  if (imports.length) { score += 7; evidence.push(`imports/content:${imports.slice(0, 2).join(',')}`); }

  const aliases = [...(entry.retrieval?.aliases ?? []), ...(entry.retrieval?.intents ?? [])];
  const alias = aliases.find((item) => prompt.includes(String(item).toLowerCase()));
  if (alias) { score += 5; evidence.push(`retrieval:${alias}`); }

  return { id, entry, score, evidence, vetoed: false };
}

function loadEntries() {
  const original = readJson(path.join(pluginRoot, 'capabilities/catalog.json')).capabilities;
  const vercelManifest = readJson(path.join(pluginRoot, 'capabilities/vercel/skill-manifest.json'));
  const vercel = Object.fromEntries(Object.entries(vercelManifest.skills).map(([id, value]) => [id, {
    ...value,
    source: 'vercel/vercel-plugin',
    threshold: value.promptSignals?.minScore ?? 6,
    bodyPath: `capabilities/vercel/${id}/SKILL.md`
  }]));
  return { ...vercel, ...original };
}

function threshold(entry) {
  return Number(entry.threshold ?? entry.promptSignals?.minScore ?? 6);
}

function taskPriority(item) {
  return Number(Boolean(item.entry.taskScoped && !item.vetoed && item.score >= threshold(item.entry)));
}

function route(entries, context) {
  const ranked = Object.entries(entries)
    .map(([id, entry]) => scoreEntry(id, entry, context))
    .sort((a, b) => taskPriority(b) - taskPriority(a)
      || b.score - a.score
      || Number(b.entry.priority ?? 0) - Number(a.entry.priority ?? 0)
      || a.id.localeCompare(b.id));
  const qualified = ranked.filter((item) => !item.vetoed && item.score >= threshold(item.entry));
  if (!qualified.length) return { primary: null, complements: [], candidates: [], vetoed: ranked.filter((item) => item.vetoed).slice(0, 8) };

  const primary = qualified[0];
  const namedComplements = primary.entry.complements ?? [];
  const complements = [];
  for (const id of namedComplements) {
    if (complements.length === 2) break;
    const candidate = entries[id];
    if (candidate) complements.push({ id, entry: candidate, score: null, evidence: ['declared complement'] });
    else if (['frontend', 'backend', 'methods', 'security', 'ml'].includes(id)) {
      complements.push({ id, entry: { source: 'kernel', bodyPath: `skills/${id}/SKILL.md`, summary: `${id} kernel guidance` }, score: null, evidence: ['declared kernel complement'] });
    }
  }
  for (const candidate of qualified.slice(1)) {
    if (complements.length === 2) break;
    if (candidate.score < primary.score - 3) continue;
    if (candidate.id === primary.id || complements.some((item) => item.id === candidate.id)) continue;
    complements.push(candidate);
  }
  return { primary, complements, candidates: qualified.slice(0, 8), vetoed: ranked.filter((item) => item.vetoed).slice(0, 8) };
}

function publicItem(item) {
  if (!item) return null;
  return {
    id: item.id,
    source: item.entry.source,
    score: item.score,
    threshold: threshold(item.entry),
    summary: item.entry.summary ?? item.entry.description ?? '',
    bodyPath: item.entry.bodyPath,
    evidence: item.evidence
  };
}

function printHuman(result, root) {
  console.log(`Project: ${root}`);
  if (!result.primary) {
    console.log('Primary: kernel only (no specialist cleared its threshold)');
    return;
  }
  console.log(`Primary: ${result.primary.id} [${result.primary.score}]`);
  console.log(`  load: ${result.primary.entry.bodyPath}`);
  result.primary.evidence.forEach((item) => console.log(`  because: ${item}`));
  for (const item of result.complements) {
    console.log(`Complement: ${item.id}${item.score == null ? '' : ` [${item.score}]`}`);
    console.log(`  load: ${item.entry.bodyPath}`);
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log('Usage: route.mjs [--root PATH] [--prompt TEXT] [--capability ID] [--json]');
    return;
  }
  const root = path.resolve(args.root);
  const entries = loadEntries();
  if (args.capability) {
    const exact = entries[args.capability];
    const matches = exact ? [args.capability] : Object.keys(entries).filter((id) => id.includes(args.capability));
    const result = { requested: args.capability, matches: matches.map((id) => publicItem({ id, entry: entries[id], score: null, evidence: ['explicit request'] })) };
    if (args.json) console.log(JSON.stringify(result, null, 2));
    else if (!matches.length) console.log(`Unknown capability: ${args.capability}`);
    else matches.forEach((id) => console.log(`${id}: ${entries[id].bodyPath}`));
    process.exitCode = matches.length ? 0 : 2;
    return;
  }
  const files = fs.existsSync(root) ? walk(root) : [];
  const observed = readEvidence(root, files);
  const result = route(entries, { prompt: args.prompt.toLowerCase(), files, ...observed });
  const output = {
    root,
    policy: { selection: 'one primary plus at most two complements', loadingIsAuthority: false },
    primary: publicItem(result.primary),
    complements: result.complements.map(publicItem),
    candidates: result.candidates.map(publicItem),
    vetoed: result.vetoed.map(publicItem)
  };
  if (args.json) console.log(JSON.stringify(output, null, 2));
  else printHuman(result, root);
}

main();
