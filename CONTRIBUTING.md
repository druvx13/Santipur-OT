# Contributing

Santipur OT is a static GitHub Pages site, a browser-side transliteration tool, and a set of font binaries and technical references. Contributions should remain consistent with the shipped files and should not claim permissions or font behavior that has not been verified.

## Before making a change

- Check the README and relevant references in `docs/` before changing font facts or ITRANS mappings.
- For changes to font binaries, include the source, conversion or editing process, and verification evidence. Do not replace the legacy binaries without documenting why.
- For changes to the site, preserve its relative asset paths so it continues to work at the `/Santipur-OT/` project-site path.
- For documentation changes, keep filenames and links accurate, and retain descriptive alternative text for documentation images.

## Development

No package manager, dependency installation, bundler, or build step is required. Serve the repository root over HTTP:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/> in a browser. This is preferable to opening `index.html` as a `file://` URL because browsers can restrict Web Workers on file origins.

The repository does not currently define an automated test suite or CI workflow. For a minimal transliteration smoke check, run:

```bash
node -e "const t=require('./assets/js/transliterate.js'); console.log(t.itransToDeva('pa~ncha')); console.log(t.devaToItrans('पञ्च'))"
```

Expected output:

```text
पञ्च
pa~ncha
```

Also test the affected page behavior in a browser when changing `index.html`, `assets/css/`, or `assets/js/`. Verify the page at both a local root and, where possible, the GitHub Pages project path.

## Pull requests

1. Fork the repository or create a branch from `main`.
2. Keep the change focused and explain the user-visible or documentation impact.
3. Include the checks you ran and note anything that still needs a manual check.
4. Open a pull request against `main`. Link relevant issues when applicable and include before/after screenshots for visual changes.

There is no required branch naming or commit-message format. Do not include generated archives, unrelated formatting changes, or font files without provenance and permission to redistribute them.

## Reporting issues

Use the repository's GitHub Issues page for reproducible bugs, documentation corrections, and feature proposals. Include browser and operating-system details for site issues, a minimal input example for transliteration issues, and font/application details for shaping issues. Do not post security-sensitive reports as public issues; see [SECURITY.md](SECURITY.md).
