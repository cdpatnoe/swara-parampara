# Swara & Parampara — Versioning & Release Conventions

Follow Semantic Versioning (`MAJOR.MINOR.PATCH`) for `package.json`:

- **Minor (2nd dot, e.g. `1.1.0` → `1.2.0`):** New features, new UI views/controls, or notable audio/UX enhancements. Reset patch to `0`.
- **Patch (3rd dot, e.g. `1.1.0` → `1.1.1`):** Bug fixes, layout/CSS fixes, lint/accessibility fixes, hardening tweaks, or minor polish.
- **Major (1st dot, e.g. `1.x.x` → `2.0.0`):** Breaking changes or major redesigns (only when explicitly requested).

## Accessibility Validation Policy

Always validate UI changes with **`axe-core`** and a **screen-reader handoff smoke test** (`npm run test:a11y`, powered by `scripts/a11y_audit.py`) across WCAG 2.0 / 2.1 / 2.2 Level A, AA, and `best-practice` tags on mobile (`390×844`, `has_touch: true`) and desktop (`1280×800`), covering every primary tab, sub-view, Playwright `aria_snapshot()`, CDP `Accessibility.getFullAXTree`, `lang="hi"` attributes, and `[aria-live]` announcement checks. Fix all violations and note any manual screen-reader checks still needed (such as TalkBack/VoiceOver).

## Release Checklist

1. Bump `"version"` in `package.json` according to the rule above.
2. Bump `CACHE_NAME` in `public/sw.js` (e.g. `swara-parampara-offline-v7` → `v8`) so returning mobile/offline clients immediately fetch the new build and see the updated footer badge (`v<version> • <commit>`).
3. Run the matching verification before committing and pushing to `main` (pushes auto-deploy to GitHub Pages):
   - **UI / HTML / CSS / interaction / DOM-affecting changes:** `npm run lint && npm run build && npm run test:a11y`.
   - **Pure logic changes** (data/helpers, tests, docs/config, no markup/style/rendered-control changes): `npm run lint && npm run build` (skip `test:a11y` unless the change alters rendered DOM states, labels, or controls).
