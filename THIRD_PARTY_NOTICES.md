# Third-party notices

## Vercel official plugin skills

The directory `plugins/myai-engineering-skills/capabilities/vercel/` contains skill material copied from:

- Project: `vercel/vercel-plugin`
- Commit: `358400ace0bc12928f0d402184dae60973a3e95e`
- Retrieved: 2026-09-08
- License: Apache License 2.0
- Source: https://github.com/vercel/vercel-plugin

The upstream license is retained in that directory. The files are stored outside this plugin's native `skills/` entry directory so that installing the complete library does not inject all Vercel metadata or bodies into every task.

## Local `_kernel` provenance

The user's previous local `_kernel` installation recorded a private-source path and commit but did not retain a public repository or license. Its text is **not redistributed** here. The nine native kernel entries in this repository are an original, clean-room implementation of the desired capability boundaries and operating behavior.

## `vercel-labs/agent-skills`

The repository was reviewed at commit `063bee94c3f4df8453406c830b0a7df0f2860278`. It had no top-level license file at review time. No uniquely authored body from that repository is copied here. Similar capability areas are implemented as original modules under `capabilities/original/`.

## Model-aware agent design research

The model-aware agent design module is an original synthesis, not a vendored skill. Its [source notes](plugins/myai-engineering-skills/capabilities/original/model-aware-agent-design/references/sources.md) identify public research, first-party engineering guidance, and community skills that informed the design, including their limitations. No third-party skill prose, private product traces, or upstream code is redistributed in this module.
