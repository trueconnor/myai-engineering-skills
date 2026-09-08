---
name: frontend
description: Product-aware frontend judgment for choosing a visual direction, building or styling web interfaces, reviewing UI quality, and avoiding generic output. Use for web pages, components, CSS, design systems, accessibility, or visual refinement.
---

# Frontend

Build an interface with a point of view and a job to do.

## Before styling

Identify the primary user, dominant task, information hierarchy, interaction density, brand posture, and target devices. Inspect an existing design system before inventing another.

## Direction

Choose one named visual direction and express it through a small token set: surface, text, accent, spacing rhythm, radius, type scale, shadow, and motion. Use contrast and composition to establish hierarchy; do not rely on decorative gradients or interchangeable card grids.

## Craft

- Design the empty, loading, error, dense, and narrow states alongside the happy path.
- Prefer semantic HTML, visible focus, keyboard reachability, adequate contrast, and reduced-motion support.
- Keep tap targets usable and layout stable.
- Make responsive behavior intentional; rearrange hierarchy instead of merely shrinking it.
- Use motion to explain state or spatial continuity, not as ambient noise.

## Verification

Render and inspect the interface at representative desktop and mobile sizes. Exercise keyboard navigation and the primary task. Treat screenshots as evidence: compare alignment, clipping, hierarchy, contrast, density, and visual coherence.

For framework-specific guidance, invoke `engineering-router`; a generic frontend cue does not imply React, Next.js, React Native, or a WeChat Mini Program.
