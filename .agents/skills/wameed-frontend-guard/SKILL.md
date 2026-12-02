---
name: wameed-frontend-guard
description: Review or write Wameed React, TypeScript, and Tailwind CSS 4 UI code. Use when building components, pages, layouts, themes, or styling for Wameed.
---

Enforce Wameed's visual identity, bilingual RTL/LTR support, accessibility, and file-size discipline across `src/`.

## Core Rules

1. **Logical CSS & Directionality**
   - Use logical properties (`padding-inline`, `margin-inline`, `inset-inline`, `text-start`, `border-is`) so RTL (`/`) and LTR (`/en/`) mirror cleanly.
   - Isolate technical terms, code labels, numbers, and phone/handles inside Arabic text with `<bdi>` or `dir="ltr"`.
   - Maintain a single heading hierarchy (`H1` -> `H2` per section -> `H3` per card).

2. **Themes & Semantic Tokens**
   - Default to the dark night palette (`#0A1128` background, `#13235B` surface, `#00D4FF` neon accent, `#F4F7FF` text) and support the light palette (`#F4F7FF` background, white surfaces, `#0A1128` primary text, `#56627D` secondary, `#007A99` links).
   - Consume semantic Tailwind CSS 4 tokens defined once in `src/styles/tokens.css` rather than hardcoding hex values inside components.
   - Verify WCAG AA contrast in both themes and pair status colors with visible text labels.
   - Prevent theme flash during hydration.

3. **Accessibility & Motion**
   - Provide a skip-to-content link, accessible names on icon buttons, visible focus indicators, and keyboard-dismissible menus/drawers (`Escape` returns focus to trigger).
   - Use `role="status"` for non-urgent updates and `role="alert"` for urgent errors; associate form errors with inputs and move focus to the first invalid field.
   - Respect `prefers-reduced-motion: reduce` for all ambient glows, beams, and transitions.

4. **Architecture & File Budget**
   - Keep React components focused on presentation via composition; keep data loading, validation, and HTTP calls outside UI components.
   - Target `<= 150` lines per manual file and treat `250` lines as the hard ceiling (`wc -l`). Split by domain/responsibility before exceeding it.
   - Reference [0001-site-architecture.md](../../../docs/adr/0001-site-architecture.md) and [home/README.md](../../../docs/home/README.md) as the source of truth.
