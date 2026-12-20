# Migration Guide: Single-File Site to Multi-File GitHub Pages

## Current site

The repository now contains the multi-file static site at its root. GitHub Pages is configured to publish the `main` branch root at <https://druvx13.github.io/Santipur-OT/>. The files are served directly; no build command or package installation is required.

## Local preview

From the repository root, start a local HTTP server:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/>. An HTTP origin is recommended because browsers may restrict Web Workers and other browser APIs on `file://` URLs.

## Publishing

Commit the site files to `main` and push them to GitHub. GitHub Pages publishes the root directory of that branch. Confirm the repository's **Settings → Pages** source still points to `main` and `/` if the publication configuration has changed.

All site asset paths are relative, which supports the current project URL under `/Santipur-OT/`. The repository does not contain a separate single-file offline build, so this guide does not describe one.

## Rollback

Use the repository's Git history to identify the known-good commit, then revert the specific change using the normal review process. Do not assume the previous commit is the desired rollback target.
