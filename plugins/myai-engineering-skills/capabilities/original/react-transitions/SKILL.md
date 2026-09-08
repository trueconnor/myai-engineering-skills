---
name: react-transitions
description: React and browser View Transition guidance for route changes, shared elements, enter/exit behavior, list changes, Suspense reveals, direction-aware motion, and reduced-motion fallbacks.
---

# React transitions

Use transitions to preserve spatial continuity or communicate state change.

1. Define the before/after states and what relationship the motion explains.
2. Prefer browser/View Transition primitives when supported by the chosen React and framework versions; verify current APIs before committing to unstable interfaces.
3. Give shared elements stable, unique transition names and avoid collisions during concurrent UI.
4. Keep animation on compositor-friendly properties where possible.
5. Make direction and interaction semantics explicit; forward and back navigation need not share motion.
6. Provide `prefers-reduced-motion` behavior and ensure content remains usable without animation.

Test rapid navigation, interrupted transitions, scroll position, focus movement, Suspense/loading states, and unsupported browsers. Motion must never delay input or hide a state change the user needs to understand.
