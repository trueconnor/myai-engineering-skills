# Experiments and conditional behavior profiles

## Match the test to the decision

- **Known execution defect:** replay saved arguments against isolated synthetic state; validate the intended state transition and relevant neighboring behavior.
- **Uncertain model interaction:** use small representative tasks that exercise the suspect boundary; repeat when stochastic variation could change the decision.
- **Accepted interface change:** test fresh variants and full multi-step behavior, including required dependencies and completion.
- **Broad adoption or model upgrade:** compare on the product's task distribution, including failures, ordinary successes and relevant long-context conditions.

Do not impose a fixed sample count. State how many independent tasks and repetitions were observed, what uncertainty remains, and what decision the evidence supports. A one-call probe cannot establish success on a continuous tool chain.

## Design a discriminating comparison

Keep the target model/service and task fixed when comparing an interface. Record the full request-building version and relevant settings. Change one main surface initially; test interactions when the evidence suggests coupled causes. Alternate or randomize run order when service load or cache warm-up could distort results.

Use separate session state for variants, with equivalent seeded facts. Confirm both variants receive the same user correction. Use fresh provider request identities where required; replayed metadata, cache keys or conversation IDs can confound interpretation. Do not blindly replay side effects.

| Suspected friction | Candidate comparison | Preserve |
|---|---|---|
| Large nested update | Full record vs small typed change set | Prior facts, attribution, explicit deletion and correction semantics |
| Identifier confusion | Long opaque IDs vs scoped short references | Mapping to the exact source/object and authorization |
| Poor error recovery | Generic failure vs field-specific diagnostic | Validation criteria; never relax correctness to improve acceptance |
| State not recognized | Generic success vs compact applied-effects receipt | Actual stored effect and idempotence |
| Repeated bookkeeping | Separate reply/update vs an optional combined operation | Delivery order, failure visibility and required persistence |
| Context competition | Existing layout vs bounded current state beside latest input | User wording, authority ordering and access to older details |
| Excessive reasoning | Supported settings or simpler operation contract | Correctness and complete tool chain; unsupported settings stay out |

A task may have multiple valid action paths. Require an exact sequence only when the user or operation has a real dependency (for example, the next calculation must consume the prior receipt). Otherwise evaluate the result and costs rather than resemblance to the baseline trace.

## Correctness before efficiency

Track distinct outcomes:

- task answer/action correct;
- requested state persisted correctly, with no unauthorized or duplicate effect;
- first proposed call valid, and recovery calls needed;
- time to first useful delivered response and time to full completion;
- provider request count, tool calls, input/cache/output/reasoning usage where available.

A run that stops calling tools, drops facts, suppresses errors or silently does nothing has not become efficient. Keep timeouts and incomplete turns in the outcome report. Report latency conditional on success separately from completion/failure rates; do not hide failures by reporting only fast survivors. Missing usage is unknown, not zero. Reasoning tokens are not a direct stopwatch for reasoning compute.

For paired aggregate comparisons, use matching task coverage. Explain changes in action paths and answer lengths before attributing latency differences. Service-route comparisons characterize those routes; they do not isolate model weights.

## Separate discovery, selection and confirmation

Use observed failures to design a candidate and keep them as regressions. Select among candidates on development/validation tasks. Confirm the chosen candidate on fresh tasks that were not used to tune it. Repeatedly consulting the same test set makes it a selection set; obtain fresh confirmation before stronger claims.

Vary values, phrasing, history length, source types and existing state where those conditions could matter. Test a known-good behavior the change might harm. Give objective schema/state/math checks to code; use human review or calibrated judges for semantic distinctions. The proposer must not be the only authority declaring its fix successful.

## Experiment note

Use the fields relevant to the task; a small check need not become a paperwork exercise:

- **Question and conditions:** task, model/service identity (including unknowns), settings, schema/context version.
- **Observation:** raw evidence locations and current outcome.
- **Hypotheses:** plausible causes and the observation that distinguishes them.
- **Candidate:** changed surface, predicted benefit, behavior at risk, baseline.
- **Evidence:** tasks, repetitions, state checks, failures, latency/cost denominators.
- **Decision:** keep, reject, or unresolved; scope of the conclusion and recheck trigger.

## Optional automation

GEPA-style search is useful after there is an evaluator that reflects the actual product outcome and feedback that pinpoints failures. Bound the editable surfaces and evaluation spend; preserve the evaluator and reporting from candidate changes. Keep raw candidate evidence and rejection history. Reserve independent tasks for final confirmation. Start manually when there are few candidates or expensive runs; no optimizer is required by this skill.
