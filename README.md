# MyAI Engineering Skills

An opinionated engineering skill system for Codex and other Agent Skills-compatible coding agents.

The distribution is deliberately **complete at rest and sparse in context**: every accepted capability ships with the plugin, but an agent reads a specialist module only after the task, repository, dependency, or explicit user intent provides enough evidence.

![Skill architecture](docs/skill-architecture.svg)

## What ships

- A compact, clean-room engineering kernel: methods, doctrine, character, loop engineering, frontend, backend, ML, hardware, and security.
- A routing skill that combines prompt, file, dependency, import, and negative signals.
- The 35 skills from Vercel's official `vercel/vercel-plugin`, pinned to a reviewed commit and retained under Apache-2.0.
- Original capability modules for mobile frontend, WeChat Mini Programs, web interface quality, React composition, React transitions, technical writing, Vercel optimization, and [model-aware agent design](plugins/myai-engineering-skills/capabilities/original/model-aware-agent-design/SKILL.md).
- Positive and negative routing tests, including ContractAgent-style mixed web/mobile scenarios.

## Loading model

1. **Discovery:** Codex sees only short descriptions for the ten native entry skills.
2. **Routing:** `engineering-router` scores observable cues and returns one primary module plus at most two complements.
3. **Use:** the agent reads only the selected module bodies and any directly linked references.
4. **Action:** reading guidance never grants permission to deploy, publish, delete, or modify an external system.

“Not loaded” never means “not included.” See [the architecture and trigger contract](docs/architecture.md).

## Install

From a local checkout:

```sh
codex plugin marketplace add /absolute/path/to/myai-engineering-skills
codex plugin add myai-engineering-skills@myai-engineering
```

From GitHub after the repository is published:

```sh
codex plugin marketplace add https://github.com/trueconnor/myai-engineering-skills.git
codex plugin add myai-engineering-skills@myai-engineering
```

Start a new Codex task after installation so the skill catalog is rebuilt.

## Explain routing

```sh
node plugins/myai-engineering-skills/scripts/route.mjs \
  --root /path/to/project \
  --prompt "Build the sales client as a WeChat Mini Program"
```

The command is read-only. Add `--json` for machine-readable output.

## Development

```sh
node plugins/myai-engineering-skills/scripts/validate.mjs
node --test tests/*.test.mjs
```

Vercel updates are imported deliberately and pinned in [`UPSTREAM.json`](plugins/myai-engineering-skills/capabilities/vercel/UPSTREAM.json). The repository does not copy uniquely authored content from `vercel-labs/agent-skills` while that repository lacks a top-level license; corresponding ideas are implemented here from first principles.

## License

Original project content is Apache-2.0. Vendored Vercel content retains its upstream Apache-2.0 license and provenance; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
