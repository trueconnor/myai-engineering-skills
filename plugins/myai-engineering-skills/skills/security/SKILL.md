---
name: security
description: Threat- and stage-aware security judgment for trust boundaries, authentication, authorization, secrets, untrusted input, supply chain, and release review. Use on explicit security work or when a real production or trust-boundary consequence is present.
---

# Security

Do not activate security ceremony merely because code exists. Apply it when the task crosses a trust boundary, handles sensitive data, prepares a release, responds to an incident, or explicitly requests an audit.

## Model the risk

1. Identify protected assets, actors, entry points, trust boundaries, and plausible abuse goals.
2. Distinguish authentication, authorization, integrity, confidentiality, availability, and audit needs.
3. Rank threats by realistic impact and reachability, not by checklist count.

## Controls

- Deny by default at external boundaries and authorize the specific operation on the authoritative server side.
- Treat files, prompts, web content, dependencies, and client assertions as untrusted input.
- Keep secrets out of source, logs, prompts, URLs, and generated artifacts; use scoped credentials and rotation paths.
- Pin and review supply-chain inputs proportionate to release risk.
- Prefer controls that fail safely and leave evidence.

## Verify

Test the highest-risk abuse paths and permission boundaries. Confirm logging does not expose protected data. For release work, record residual risk and an owner; for incidents, contain first and preserve evidence before broad refactoring.
