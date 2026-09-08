---
name: web-interface-quality
description: Audit or refine web UI for accessibility, interaction, responsive behavior, visual hierarchy, performance, forms, navigation state, theming, and internationalization.
---

# Web interface quality

Review the user's primary journey in the rendered interface, not only isolated source rules.

## Audit order

1. Information hierarchy and task completion.
2. Semantic structure, labels, focus order, keyboard operation, and contrast.
3. Responsive reflow, zoom, text scaling, touch targets, safe overflow, and layout stability.
4. Forms: persistent labels, input purpose, autocomplete, validation timing, error recovery, and submit state.
5. Navigation: real links, meaningful URLs, history behavior, deep links, and preserved state.
6. Motion and media: reduced motion, controls, alternative text, dimensions, loading strategy.
7. Locale: expandable text, language, number/date formatting, writing direction.
8. Performance: critical rendering path, long tasks, hydration, images, fonts, and third parties.

Report issues by user impact and include the exact element or journey. Prefer a small set of high-confidence fixes over a long undifferentiated checklist. Re-render after changes and exercise keyboard plus a narrow viewport.
