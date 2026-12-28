# MyAI Engineering Skills

An opinionated engineering skill system for Codex and other Agent Skills-compatible coding agents.

The plugin ships **14 skills**. Codex discovers ten native entries and loads four additional specialists on demand.

![Skill architecture](docs/skill-architecture.svg)

## What ships

- A compact, clean-room engineering kernel: methods, doctrine, character, loop engineering, frontend, backend, ML, hardware, and security.
- A routing skill that combines prompt, file, dependency, import, and negative signals.
- Four original specialist modules for mobile frontend, web interface quality, React composition, and React transitions.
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
  --prompt "Build the sales client as an Expo app"
```

The command is read-only. Add `--json` for machine-readable output.

## Development

```sh
node plugins/myai-engineering-skills/scripts/validate.mjs
node --test tests/*.test.mjs
```

The [specialist catalog](plugins/myai-engineering-skills/capabilities/catalog.json) lists each module, its trigger signals and its complementary skills.

## License

This project is licensed under [Apache-2.0](LICENSE). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for source provenance.
