---
name: model-aware-agent-design
description: Diagnose recurring model/tool interaction failures and adapt an existing agent's tools, context, or execution flow through trace-backed experiments. Use for model-specific harness behavior, malformed or repeated calls, and slow recovery; not model training or ordinary API/network debugging.
---

# Model-aware agent design

Make the agent easier for its actual model to operate correctly. Optimize successful user outcomes and time to useful completion; a quieter error log is not success.

## Start from the request

- For an observed failure, read [Trace diagnosis](references/trace-diagnosis.md).
- For a proposed adaptation or model change, read [Experiments](references/experiments.md).
- When choosing an interface change, read [Interface patterns](references/interface-patterns.md).
- Read [Sources and scope](references/sources.md) when checking the basis of a recommendation or refreshing the method.

Load only the reference needed now. A small, reversible defect can be fixed directly; this skill does not require a benchmark platform, review UI, extra agents, or automated optimization.

## Working loop

1. **Describe the friction.** Record what the user needed, the first observable divergence, and its cost. Inspect the request actually sent, raw tool arguments, receipt, and resulting state where available. Preserve the raw argument string before parsing: repeated JSON keys can disappear in a parsed object.
2. **Locate the boundary.** Separate context assembly, provider/adapter transformation, generated action, tool execution, and response/state interpretation. A hosted model alias does not identify the underlying weights or template. A model's explanation supplies hypotheses, not causal evidence.
3. **Choose the cheapest discriminating check.** A deterministic replay can settle a storage or parser bug without another model call. Where behavior is uncertain, compare plausible causes and choose a small intervention whose outcomes distinguish them. Do not manufacture alternative causes after a boundary has been demonstrated.
4. **Change the burden, not the goal.** Prefer removing unnecessary model decisions, making effects visible, or simplifying a troublesome operation. Keep the user's task, source attribution, and required capabilities intact. Compare a specific change against the current path before adding general reminders or retries.
5. **Verify the effect.** Check actual task and state correctness before comparing time, tokens, and recovery calls. Preserve failures and no-op successes. Use fresh examples and repeated runs proportional to uncertainty; avoid selecting a lucky run or optimizing on the final test set.
6. **Record a conditional conclusion.** State the model/service, interface version, task and context conditions, evidence, result, limitations, and what would trigger rechecking. Prefer a shared design that helps multiple models; add a provider/model-specific setting only when measurements justify it.

## Deliver what the task needs

For diagnosis, return the supported failure mechanism, remaining uncertainty, and the next discriminating check. For implementation, return the change, observed outcome, and regression evidence. For an experiment, retain the baseline, variants, raw evidence pointers, costs, and rejected candidates. Do not claim a prompt, schema, or skill improved model behavior from static validation alone.

Use the existing project and telemetry. Remote evals, external writes, self-modification and release actions follow the user's existing authorization; loading this skill grants none. Keep development diagnostics out of the product's routine conversation prompt.
