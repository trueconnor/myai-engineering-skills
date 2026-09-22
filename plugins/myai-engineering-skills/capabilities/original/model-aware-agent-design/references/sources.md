# Sources, adaptations and limits

Reviewed 2026-09-22. This module is original project prose, informed by the following public work. No third-party skill body or executable code is vendored here. The references support candidate methods, not a promise of gains for a particular model.

| Primary source | Idea used here | Limit or adaptation |
|---|---|---|
| [SWE-agent, ACI paper](https://arxiv.org/html/2405.15793) | Treat model-facing actions and feedback as a designed interface; inspect behavior and compare configurations | Coding-task experiments do not establish defaults for conversation/state tools |
| [Aider edit formats](https://aider.chat/docs/more/edit-formats.html) and [benchmarks](https://aider.chat/docs/benchmarks.html) | Select representations using observed format adherence and task cost | Historical model choices are not universal or current-Qwen recommendations |
| [Anthropic: Writing tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents) | Use tool traces, actionable errors and held-out tasks to improve interfaces | No fixed tool-count or token limit is imported |
| [Context Engineering: tool-design](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering/blob/main/skills/tool-design/SKILL.md) | Clarify tool boundaries, parameter names, return contracts and recovery | Consolidation competes with parameter complexity; host naming conventions vary |
| [Eval Skills: error-discovery](https://github.com/ai-evals-course/evals-skills/blob/main/skills/error-discovery/SKILL.md) and [review loop](https://github.com/ai-evals-course/evals-skills/blob/main/skills/error-discovery/review-loop.md) | Discover failures from diverse traces and separate suggestions from confirmed labels | UI construction, mandatory human pauses and background agents are not imported; discovery samples do not estimate frequency |
| [Eval Skills: eval-audit](https://github.com/ai-evals-course/evals-skills/blob/main/skills/eval-audit/SKILL.md) | Audit whether checks measure real errors and whether judges are validated | No fixed sample target or universal scoring scale is imposed |
| [GEPA skill](https://github.com/gepa-ai/gepa/blob/main/.claude/skills/gepa-optimize-anything/SKILL.md) | Feed detailed execution feedback to bounded candidate search; distinguish selection from confirmation | Optional, no new dependency; optimizers cannot define product correctness |
| [AHE paper v4](https://arxiv.org/html/2604.25850v4) and [repository](https://github.com/china-qijizhifeng/agentic-harness-engineering) | Link editable components, evidence and predicted effects; verify the next iteration | Agent Debugger is only partly open; no dependence on its stack or claims of complete reproducibility |
| [Qwen-Agent](https://github.com/QwenLM/Qwen-Agent) | Template, parsing and service choices belong in the identity of an experiment | Does not reveal a third-party endpoint's implementation |

The former `hamelsmu/evals-skills` repository declares migration to `ai-evals-course/evals-skills`; the reviewed current discovery skill is `error-discovery`. Repository main branches and provider documentation can change. Refresh references before relying on version-specific behavior. Preserve upstream license/provenance if a future revision vendors content instead of writing original guidance.

## Local engineering evidence

DigiAI development exposed three useful mechanisms: repeated JSON keys hiding intended changes; question-shaped items submitted as facts; a cumulative storage cap rejecting legal updates and provoking repeated retries. These motivate raw-argument inspection, effect verification and deterministic boundary replay. They are not included as a claim about all Qwen models or as hardcoded production rules. Public validation fixtures use newly authored synthetic cases rather than private customer traces.
