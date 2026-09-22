# Trace diagnosis

## Establish what can actually be observed

Identify the model name and returned revision if exposed, service/route, protocol and adapter, sampling/reasoning settings, tool schema version, and context conditions. Unknown service internals stay unknown. Compare behavior of these configured systems rather than inferring a permanent model trait.

Build one compact evidence chain:

| Boundary | Evidence | Question |
|---|---|---|
| User → assembled request | Original input and serialized request | Was the current instruction actually sent, in the intended role and order? |
| Request → provider → adapter | Sent payload, raw response/events, parsed action | Did a template, stream assembler, or parser alter the action? |
| Action → tool | Raw arguments, accepted values, receipt | Was rejection caused by missing information, shape, or tool semantics? |
| Tool → state | Before/after state or authoritative readback | Did the intended effect happen, and exactly once? |
| State → continuation | Next request and subsequent action | Could the model see the effect? Was it acting on stale or ambiguous feedback? |
| Reply → completion | Delivery and terminal timestamps | Was the user waiting for an answer, or was bookkeeping keeping the turn busy? |

Trace IDs and precise artifact locations are preferable to copied full transcripts. Redact credentials and unrelated user content. Keep enough raw evidence privately to revisit the finding.

## Classify for intervention

Classify by the first supported divergence, not just the final exception:

- **Contract friction:** missing fields, ambiguous names, incompatible variants, opaque identifiers, excessive options.
- **Execution defect:** legal action rejected, limits checked against the wrong representation (patch versus merged state), duplicate side effects, faulty merge, stale revisions.
- **Observation defect:** success without the intended change, hidden partial completion, missing effect IDs, stale state in the next input.
- **Selection/sequencing:** wrong tool, redoing a completed action, batching steps whose next input depends on a receipt.
- **Grounding:** current user correction ignored, tool example treated as task data, calculation result correct for the wrong premise.
- **Service/transport:** rate limiting, timeout, argument stream assembly, unsupported protocol field or template mismatch.

One trace can expose more than one mechanism. A timeout after a state failure does not prove the state failure consumed all the time. A locally validated arithmetic receipt does not validate the numbers the model chose.

## Inspect representations before explaining behavior

Preserve and inspect the original argument string as well as its parsed form. Examples:

- Repeated object keys can be accepted with last-value-wins behavior: the tool can report success while the intended update is absent.
- A receipt may be successful for only part of an operation. Check effect IDs and actual state, not a single `ok` flag.
- A quoted JSON array and an array are different values. First inspect whether the provider, SDK, or tool converts them.
- A source reference can exist yet belong to the wrong source class. A model-written assertion is not transformed into user evidence by changing its label.

If execution behavior can be reproduced from saved arguments and synthetic state, start there. Do not call a model to diagnose a deterministic merge limit.

## Use explanations as hypotheses

For an uncertain failure, retain competing explanations with their distinguishing observation. For example, repeated writes can mean an unclear success receipt, an overly broad update interface, or an unacknowledged state change. Simplifying the prompt alone does not separate them.

Search for successful cases under similar conditions and failures with different surface wording. This prevents a memorable example from becoming a universal rule. Also inspect a random or representative slice: a hand-picked failure set discovers mechanisms but cannot estimate their prevalence.

A useful finding states: observed condition → first divergence → supporting raw evidence → intervention boundary → uncertainty. If only aggregate usage or a final answer is available, report the limit and identify the missing boundary; do not invent a causal trace.
