# Swara & Parampara — Versioning & Release Conventions

Follow Semantic Versioning (`MAJOR.MINOR.PATCH`) for `package.json`:

- **Minor (2nd dot, e.g. `1.1.0` → `1.2.0`):** New features, new UI views/controls, or notable audio/UX enhancements. Reset patch to `0`.
- **Patch (3rd dot, e.g. `1.1.0` → `1.1.1`):** Bug fixes, layout/CSS fixes, lint/accessibility fixes, hardening tweaks, or minor polish.
- **Major (1st dot, e.g. `1.x.x` → `2.0.0`):** Breaking changes or major redesigns (only when explicitly requested).

## Release Checklist

1. Bump `"version"` in `package.json` according to the rule above.
2. Bump `CACHE_NAME` in `public/sw.js` (e.g. `swara-parampara-offline-v7` → `v8`) so returning mobile/offline clients immediately fetch the new build and see the updated footer badge (`v<version> • <commit>`).
3. Run `npm run lint && npm run build` before committing and pushing to `main` (pushes auto-deploy to GitHub Pages).
