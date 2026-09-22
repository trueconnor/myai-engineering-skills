---
name: engineering-router
description: Route engineering work to included specialist guidance using task, file, dependency, import, stage, and negative cues. Use for mixed-stack work, an unspecified client or framework, architecture choices, or when a relevant capability may exist but should not be assumed.
---

# Engineering router

Keep the distribution complete and the active context small.

## Route

1. Inspect the user's exact words and the smallest useful project surface.
2. Run the bundled read-only router when repository evidence is useful:

   `node ../../scripts/route.mjs --root <project-root> --prompt "<task>"`

   Resolve the script path relative to this plugin if the current directory differs.
3. Read the primary module returned under `capabilities/`; read no more than two returned complements.
4. If no specialist clears its threshold, continue with the relevant kernel skill. Do not force a match.
5. Explain a consequential framework inference before building on it.

## Evidence rules

- Explicit capability or framework intent is a strong signal, including for an empty project.
- Exact config files, dependencies, or imports are strong structural signals.
- Generic terms such as `frontend`, `client`, `mobile`, `deploy`, or `AI` only open discovery.
- In an established codebase, select a framework from either one strong structural signal or two independent weak signal classes.
- Apply `promptSignals.noneOf` before ranking. A WeChat Mini Program cue must not silently become React Native; a generic web request must not silently become Next.js.
- Task-scoped methods require a strong prompt phrase or all-of cue and rank ahead of incidental repository structure. Their negative cues apply to the current task, not unrelated repository text. For model/tool retries and harness adaptation, discover `model-aware-agent-design`; generic AI wording alone is insufficient.
- Select one primary module and at most two complements. More candidates are a reason to narrow the problem, not load the library.

## Authority boundary

Loading a module grants advice, not permission. Deployments, publishing, account changes, production writes, destructive operations, and messages to third parties still require authorization from the task and normal platform controls.

## Direct selection

When the user explicitly names an included capability, pass `--capability <id>` to explain and return it directly. If the ID is unknown, list close matches without substituting one silently.
