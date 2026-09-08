---
name: react-composition
description: React component API and composition guidance for boolean-prop growth, compound components, slot-like APIs, shared state, reusable libraries, and scalable component boundaries.
---

# React composition

Use composition to express meaningful variants without hiding behavior.

- Prefer explicit subcomponents or slots when boolean props create invalid combinations.
- Keep state in the nearest owner that coordinates it; expose controlled and uncontrolled APIs only when consumers need both.
- Use context for a cohesive compound component, not as a substitute for ordinary props or domain state.
- Preserve semantic markup and accessibility across custom composition APIs.
- Keep escape hatches deliberate: `className`, render functions, or `asChild`-style polymorphism each impose contracts.
- Avoid abstractions used only once or built around imagined variants.

Test the public API from a consumer's point of view. Type valid combinations, document ownership and defaults, and verify focus, refs, events, and server/client boundaries.
