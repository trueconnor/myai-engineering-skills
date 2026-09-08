---
name: vercel-optimization
description: Evidence-led optimization of a deployed Vercel project for cost, latency, reliability, caching, function usage, images, builds, and traffic behavior.
---

# Vercel optimization

Begin with deployed evidence, then inspect only the routes and files implicated by it.

## Measure

Establish project, environment, traffic window, baseline cost or latency, cache behavior, function duration, error rate, build time, image usage, and regional distribution. Separate user latency from build and platform spend.

## Diagnose

- High invocation count: route fan-out, polling, middleware reach, bots, cache misses.
- High duration or memory: waterfalls, cold paths, large dependencies, inefficient queries, region mismatch.
- Bandwidth/image cost: image dimensions and formats, cache control, transformations, repeated downloads.
- Build cost: invalidated caches, monorepo scope, generated artifacts, dependency installation.
- Reliability: timeouts, retries, concurrency, upstream failures, missing observability.

Rank recommendations by expected impact, confidence, engineering cost, and risk. Prefer a reversible change with a measurable hypothesis. Compare the same metrics after deployment and distinguish normal traffic variance from improvement.
