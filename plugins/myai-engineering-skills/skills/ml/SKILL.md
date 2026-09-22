---
name: ml
description: Stage-aware ML and LLM engineering for choosing an approach, working with data, prompts, RAG, structured output, agents, and evaluations. Use when behavior depends on a model rather than deterministic code alone.
---

# ML and LLM engineering

Define the decision the model supports and the cost of being wrong.

- Establish a deterministic baseline before adding model or agent complexity.
- Separate data quality, retrieval quality, model behavior, and product policy in diagnosis.
- Prefer structured outputs for machine-consumed results and validate them at the boundary.
- Use retrieval when changing knowledge matters; do not use RAG to repair unclear instructions or missing domain logic.
- Use tool-calling when the model must affect or observe external state. Keep permissions and verification outside the prompt.
- Prefer a single agent with explicit tools until genuinely independent roles or context boundaries justify multiple agents.

During exploration, test a small representative set with inspected traces. Before release, build an evaluation set from real failure modes, measure task-level outcomes, test adversarial and abstention cases, and monitor drift, cost, and latency.

For recurring tool-call failures, model-specific harness behavior, or adapting an agent to its model, load [model-aware agent design](../../capabilities/original/model-aware-agent-design/SKILL.md). It covers trace diagnosis, interface changes and outcome-based comparisons; generic AI work does not require it.
