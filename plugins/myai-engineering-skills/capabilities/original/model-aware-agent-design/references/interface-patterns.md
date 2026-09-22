# Interface patterns: candidates, not universal rules

Choose a pattern because it addresses an observed failure. Maintain the established product and its capabilities.

## Move recoverable bookkeeping into the host

Let deterministic code supply what it actually knows: current execution identity, scoped source mappings, storage limits, merge mechanics and operation IDs. The model should express the semantic change, not reconstruct the database protocol.

Do not fill unknown meaning with a convenient default. A prior user's statement may need a prior source reference; the latest message ID is not automatically correct. A program must not guess who owns a question or invent a citation merely to pass validation. Optimistic concurrency may still require a version token when the model acts on a stale observation.

## Prefer small changes when the operation is a correction

Offer a bounded change set with explicit additions, replacements and removals when rewriting all retained state causes mistakes. Keep existing data the model did not mention. Make identity resolution visible; reject an ambiguous target rather than deleting or replacing the nearest match.

The useful design is not always one giant tool or one tool per field. Consolidate steps that predictably belong together, while keeping genuinely independent or differently authorized operations separable. More modes and optional parameters can erase the gains from fewer calls. Measure with the target model and workflows.

## Make syntax less demanding without hiding semantic conflicts

Use shallow, consistent field names, restricted value sets where helpful, and defaults only for determined values. Explain the boundary where the model must choose. Prefer short examples that illustrate shape; keep example content distinguishable from task facts and test for example copying.

A local normalizer can repair an unambiguous representational difference if its behavior is documented and checked. Preserve raw arguments. Do not silently resolve conflicting duplicate keys, contradictory updates, stale versions, unsupported actions or source attribution. Detect such cases before a parser discards the evidence. Format acceptance is only one part of correctness.

## Show the actual effect

A success receipt should make the next action evident: applied changes, affected scoped IDs, current version, and any explicitly rejected or unapplied part. Keep it compact. Never return blanket success when the intended update was absent.

Choose atomic or partial application intentionally. For partial results, identify what already happened and make retries safe for those effects. Distinguish a deliberate no-op from a successful new change. Give a readback path when the model needs more detail; do not resend all state after every write.

## Make failure repair local and specific

An input error should identify the field/path, reason, valid form and whether an effect already occurred. Example: `changes[2] has a question but no fact value; submit it as an open question. No changes applied.` Provide accepted enum values or a minimal shape when helpful. Keep secrets and unnecessary payloads out of diagnostics.

Retry only when something relevant changed or a transient condition warrants it. Transport retries and semantic correction are different mechanisms. Do not encourage the model to keep guessing after an unchanged structural rejection. Respect the existing task's stop conditions and handle exhaustion visibly.

## Reduce slow post-reply work carefully

An optional reply-plus-change operation can save a model round trip. Test what happens when the reply is valid but persistence fails, when execution is interrupted, and when the user immediately continues. Avoid announcing that something was saved before the host knows it was saved.

If persistence is deferred, expose the product's actual consistency behavior to the next turn. A fast visible reply does not justify hiding a stalled or failed background operation. If no state change is needed, allow a clean finish without ceremonial updates.

## Keep model-specific decisions replaceable

Use measured settings for an exact model/service/interface combination. Prefer a shared fix when it improves several configurations. Recheck a special-case setting on upgrades and remove it when evidence no longer supports it. Training familiarity with a format is a hypothesis unless behavior tests support the choice in this product.
