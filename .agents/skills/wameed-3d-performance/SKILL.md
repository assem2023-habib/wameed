---
name: wameed-3d-performance
description: Build and optimize 3D scenes, WebGL canvases, or interactive hero models for Wameed. Use when implementing or reviewing 3D assets, Three.js, React Three Fiber, or animated hero visuals.
---

Keep any 3D hero model or interactive canvas fast, lightweight, accessible, and aligned with Wameed's cybernetic identity.

## Core Rules

1. **Protect Initial Load (LCP & SSG)**
   - Lazy-load the 3D canvas (`React.lazy` + `Suspense`) only on the client after hydration; keep SSR/SSG HTML free of WebGL dependencies.
   - Render a lightweight SVG/CSS placeholder matching the canvas dimensions so layout shift (CLS) stays `0`.
   - Prefer procedural geometry (e.g., faceted octagon + neon wireframe/edges + inner lightning core) over heavy external `.glb` downloads unless strictly required.

2. **Motion, Accessibility & Fallback**
   - Mark decorative 3D canvases with `aria-hidden="true"` and never block keyboard navigation or screen readers.
   - Pause or disable continuous rotation and pointer-tracking parallax when `prefers-reduced-motion: reduce` is active.
   - Provide an error boundary and WebGL-unavailable fallback that renders Wameed's static 2D faceted octagon SVG gracefully.

3. **Resource & Frame Discipline**
   - Cap pixel ratio (`dpr={[1, 2]}`) and dispose geometries, materials, and event listeners on unmount.
   - Keep lighting and post-processing minimal (avoid expensive multi-pass bloom when additive/emissive materials or CSS backdrop glow achieve the neon `#00D4FF` look cleanly).
