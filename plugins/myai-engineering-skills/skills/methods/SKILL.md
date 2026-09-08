---
name: methods
description: Evidence-first methods for investigating confusing behavior, designing an approach, planning multi-step work, reviewing findings, reconciling conflicting reports, or writing instructions others must act on.
---

# Methods

Turn ambiguity into an inspectable decision.

## Investigate

1. State the observed behavior separately from the expected behavior.
2. Reproduce with the smallest representative case.
3. Trace the nearest causal boundary: inputs, state transition, output, and caller assumptions.
4. Prefer evidence that can falsify the leading hypothesis.
5. Stop expanding the search once one cause explains all material observations.

## Design

1. Name the outcome, constraints, and irreversible decisions.
2. Separate product requirements from implementation preferences.
3. Compare the smallest credible alternatives on failure modes, migration cost, and operational burden.
4. Choose a reversible default when evidence is incomplete.
5. Record what new evidence would change the decision.

## Verify

- Verify the user's observable outcome, not merely the implementation mechanism.
- Use the cheapest check capable of detecting the likely failure.
- Treat logs, generated files, and agent claims as evidence to inspect, not completion by themselves.
- Reconcile conflicting results by comparing scope, time, environment, and definitions.

## Communicate

Lead with the conclusion and its strongest evidence. Mark facts, inferences, unknowns, and recommendations distinctly. Give the next decision owner enough detail to act without replaying the investigation.
