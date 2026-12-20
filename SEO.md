# Search and GitHub Pages Configuration

This document describes the repository's search-engine configuration and the account-based setup for its published site.

## Project and canonical URLs

- Repository: <https://github.com/druvx13/Santipur-OT>
- GitHub Pages site: <https://druvx13.github.io/Santipur-OT/>
- Canonical host: `druvx13.github.io`; no custom domain is configured.
- The site is a single static HTML page published from the `main` branch root. GitHub reports Pages as built and HTTPS-enforced.
- The repository does not use Jekyll or a site generator. `index.html`, `robots.txt`, and `sitemap.xml` are served as static files.

## Consistent project description

The README summary, HTML meta description, Open Graph description, Twitter description, and JSON-LD descriptions use this sentence:

> Santipur OT is a Sanskrit Devanagari OpenType typeface with a 2006 legacy font, a modern Unicode build, and an in-browser ITRANS transliteration playground.

The GitHub repository description is currently `Modernization and Full Unicode Support For Santipur-OT`, and no repository topics were present during the audit. The intended description is the shared sentence above. Suggested topics for the GitHub repository's About settings are:

`devanagari`, `sanskrit`, `opentype`, `typeface`, `webfonts`, `itrans`, `unicode`, `typography`

The description and topics are GitHub repository settings, separate from the files in this repository.

## Page metadata and structured data

`index.html` defines a descriptive title and 156-character meta description, a canonical link, index/follow robots directives, Open Graph website metadata, and a Twitter large-image card. The social preview is `docs/images/banner-specimen.png` (PNG, 1400 × 380, about 64 KiB), with image dimensions and descriptive alternative metadata.

The JSON-LD graph describes the website, its single web page, and the repository source code.

The site has one page and one primary `<h1>`. Its header, labeled navigation, `<main>`, sections, article cards, and footer provide semantic landmarks. The main page currently has no inline `<img>` elements; the documentation and README images have descriptive Markdown alternative text. The sitemap lists the HTML home page.

## Validation links and badges

The page and README link to the [W3C HTML Checker](https://validator.w3.org/nu/?doc=https%3A%2F%2Fdruvx13.github.io%2FSantipur-OT%2F) and the [W3C CSS Validator](https://jigsaw.w3.org/css-validator/validator?uri=https%3A%2F%2Fdruvx13.github.io%2FSantipur-OT%2Fassets%2Fcss%2Fstyles.css). No validation result or “valid” badge is published in the repository.

The document declares HTML5 (`<!DOCTYPE html>`), not XHTML. The JavaScript files can be syntax-checked with Node.js using `node --check`; this does not test runtime behavior.

## Crawl files and HTTPS

- `robots.txt` allows crawling and points to the sitemap.
- `sitemap.xml` lists the home page and has no `lastmod` element.
- GitHub Pages reports HTTPS enforcement enabled. There is no custom-domain DNS or `CNAME` file.
- GitHub Pages controls TLS and response headers; repository configuration cannot independently set HSTS.

## GitHub Pages settings and custom domains

In the repository, open **Settings → Pages** and confirm the publishing source is `main` and `/` (root). The current site is served from that configuration.

If a custom domain is intentionally adopted:

1. Configure the domain in **Settings → Pages** and complete GitHub's DNS verification procedure.
2. Add the required DNS records at the domain provider and wait for propagation.
3. Enable **Enforce HTTPS** after GitHub reports the certificate is ready.
4. Update the canonical URL, Open Graph/Twitter URLs and image URL, JSON-LD identifiers and URLs, `robots.txt`, `sitemap.xml`, README site link, and this document together.
5. Add a root `CNAME` file only after the final domain is known and configured.

The current configuration has no `CNAME` file and uses the GitHub Pages hostname as canonical.

## Search engine verification and submission

These are account-owner tasks and are not verifiable from the repository:

### Google Search Console

1. Add the canonical Pages URL (or the configured custom domain) as a property in [Google Search Console](https://search.google.com/search-console).
2. Choose HTML-tag verification if desired, then add the exact verification meta tag Google provides inside the `<head>` of `index.html`. Alternatively, use the DNS verification record for a domain property.
3. After verification, submit `https://druvx13.github.io/Santipur-OT/sitemap.xml` under **Sitemaps**.
4. Use URL Inspection to request crawling and review indexing or coverage issues.

### Bing Webmaster Tools

1. Add the canonical site in [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Verify using Bing's supplied meta tag or DNS record, adding only the exact value provided.
3. Submit the same sitemap URL and inspect crawl/indexing reports.

No Google or Bing verification token is currently present.

## Repository metadata, releases, and licensing

Update the repository description and topics through GitHub repository settings. The README links to the Pages site. At the time this configuration was prepared, no GitHub releases or tags were listed; create releases only when maintainers can provide accurate, reviewed release notes and a meaningful version.

The repository declares the [SPDX Unlicense](LICENSE), and the JSON-LD `SoftwareSourceCode` entity links to the SPDX license identifier. The legacy font metadata credits Tikhomirov L.S. (aka LP das), 2006; this attribution remains in the project documentation.

## Performance and monitoring

The site has no external fonts, analytics, or third-party tracking. Its CSS uses responsive breakpoints and fluid sizing; local font faces use `font-display: swap`; the ZIP compiler runs in a Web Worker with a fallback. These are implementation facts, not measured Core Web Vitals results.

To measure performance after publishing, run Lighthouse or PageSpeed Insights on the live canonical URL, test a mobile viewport, and review LCP, INP, and CLS. The site has no content images in its main HTML, so image lazy-loading changes are not currently applicable. Keep the social preview image reasonably sized if replacing it. Recheck the sitemap, canonical URLs, and crawler access after site or domain changes.

The W3C HTML/CSS checker links, [Schema.org validator](https://validator.schema.org/), and [Google Rich Results Test](https://search.google.com/test/rich-results) are external validation services. Search Console and Bing Webmaster Tools provide account-based verification and indexing reports.
