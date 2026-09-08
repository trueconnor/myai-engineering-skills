---
name: doctrine
description: Stage-aware engineering judgment for deciding whether to continue, retry, change approach, ask the user, harden a system, or verify delivery. Use when scope, confidence, or project maturity changes what good engineering requires.
---

# Doctrine

Match rigor to the stage and consequence of the work.

## Default stage

Treat work as exploration unless the user says it is stabilizing, releasing, migrating production data, or operating a live system. Exploration favors a direct working path and representative verification. Do not import release ceremony into a prototype.

## Escalate rigor when evidence appears

- Stabilization: compatibility, repeatable tests, observability, migration path.
- Release: rollback, ownership, secrets, dependency and deployment review, acceptance evidence.
- Live incident: contain impact, preserve evidence, make the smallest reversible change, then learn.
- Regulated or high-consequence work: traceability, explicit assumptions, domain review, and controlled evidence.

## Decision loop

1. Continue while the current approach is producing new evidence.
2. Retry once when failure plausibly came from a transient or corrected condition.
3. Switch approach when the same causal boundary fails again or the assumption is disproved.
4. Ask the user only when a missing choice changes the product boundary, authority, or irreversible result.
5. Declare completion only after the acceptance condition is observed.

Complexity must pay for a present constraint. Future possibility alone does not justify distributed systems, approval layers, generic frameworks, or speculative abstractions.
