# Migration Guide (v1 Single-File → v2 Multi-File GitHub Pages)

## Overview
v2 replaces the single ~1.0 MB Base64-embedded `index.html` with a clean multi-file static site suitable for GitHub Pages. This cuts initial HTML transfer size dramatically, enables browser caching of font binaries, adds `font-display: swap` progressive enhancement, and offloads ZIP compilation to a Web Worker.

## Steps to Deploy
1. **Back up v1** if you need to keep the single-file offline build.
2. **Copy the v2 directory contents** (`index.html`, `assets/`, `fonts/`, `README.md`, `CHANGELOG.md`, `MIGRATION.md`) to the root of `https://github.com/druvx13/Santipur-OT`.
3. **Commit and push** to your GitHub Pages branch (`main`):
   ```bash
   git add .
   git commit -m "Redesign Santipur OT GitHub Pages site (v2.0)"
   git push origin main
   ```
4. **Verify relative paths**: All URLs use relative paths (`assets/css/styles.css`, `assets/js/app.js`, `fonts/unicode/...`, `fonts/legacy/...`). No build step, bundler, or Node runtime is required.

## Breaking Changes
- **None for users or bookmarks.** All section anchors (`#top`, `#downloads`, `#specimens`, `#playground`, `#upgrades`) and control IDs (`pg-input`, `out-uni`, `out-leg`, `btn-compile-zip`, etc.) remain unchanged.
- **Local `file://` caveat**: Some browsers restrict `fetch()` and `new Worker()` on `file://` origins. Use a local HTTP server (e.g., `python3 -m http.server 8000`) when testing the multi-file site locally. For double-click offline usage, use the companion self-contained `index.html` build.

## Rollback
If you ever need to roll back, restore the previous single-file `index.html` commit:
```bash
git revert HEAD
git push origin main
```
