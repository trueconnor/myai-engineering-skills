---
name: backend
description: Stage-aware backend engineering for services, APIs, schemas, business logic, queues, caching, and server-side reviews. Use when choosing boundaries or implementing behavior behind a client.
---

# Backend

Start from business invariants and failure behavior.

1. Define the authoritative state, ownership boundary, and operations that change it.
2. Choose the simplest interface that expresses those operations; avoid generic CRUD when the domain has meaningful commands.
3. Put idempotency, concurrency, and transaction boundaries where duplicate or partial work can occur.
4. Validate at trust boundaries and return errors clients can act on.
5. Prefer one service and one durable store until scaling or ownership evidence requires separation.
6. Add queues only for real asynchronous boundaries; define retries, deduplication, poison handling, and observability together.
7. Cache only with an explicit source of truth, invalidation rule, and tolerated staleness.

Exploration needs a direct path and representative tests. Release work additionally needs migrations, rollback, operational ownership, metrics, and failure drills proportionate to consequence.
