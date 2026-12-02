---
name: wameed-content-contract
description: Manage and validate Wameed localized JSON content, TypeScript entity contracts, and SSG route/SEO metadata. Use when editing content files, schemas, loadContent, or prerendering.
---

Keep Wameed's Arabic (`/`) and English (`/en/`) content synchronized, type-safe, and ready for static pre-rendering without a database.

## Core Rules

1. **Single-Locale Delivery via `loadContent(locale)`**
   - Never import raw JSON files directly inside React components.
   - Load and assemble localized content at build time through `loadContent(locale)` so components receive plain, single-language typed objects.
   - Split large JSON files by section or domain to stay under the `250`-line file ceiling while preserving the unified `loadContent(locale)` contract.

2. **Cross-Locale ID & Reference Integrity**
   - Keep stable `id` values identical across `ar` and `en` for `Service`, `ProcessStep`, `TeamMember`, `Project`, `ProjectFeature`, `ProjectApp`, `ProjectLink`, and `ProjectImage`.
   - Validate at build time that:
     - IDs are unique within each list and match across both locales.
     - Foreign references (`serviceId`, `stepId`, `memberId`, `charterValueIds`, `project.memberIds`) resolve to existing records.
     - Missing fields fail the build with the exact file path, locale, and field key.

3. **Projects & Many-to-Many Team Links**
   - Derive each member's projects (both `scope: "team"` and `scope: "personal"`) from `projects[].memberIds` at build time rather than duplicating project lists inside `team[]`.
   - Follow [project-extension.schema.json](../../../docs/project-apps-links-and-images/project-extension.schema.json) for optional `links`, `cover`, `gallery`, and `apps`.

4. **Pre-rendering & SEO Metadata**
   - Emit complete HTML per published route and locale with `<html lang="..." dir="...">`, unique `<title>`, `<meta name="description">`, `canonical`, reciprocal `hreflang` links, and absolute `og:image` URLs.
   - Select `og:image` from `cover.sources.default` (falling back to the site share image) because social crawlers read HTML before theme selection.
