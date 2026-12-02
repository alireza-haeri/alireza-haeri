# SEO, performance & publishing notes — alireza-haeri.ir

## Publishing layout

The website is published from this `docs/` directory. In GitHub Pages, select **Deploy from a branch**, then `main` and `/docs`.

`README.md` in the repository root is intentionally kept as the GitHub profile README.

## Languages

- Persian (default): `https://alireza-haeri.ir/`
- English: `https://alireza-haeri.ir/en/`

Each version has its own canonical URL, localized metadata and crawlable content. Both HTML files and `sitemap.xml` contain matching `fa-IR`, `en` and `x-default` alternates.

## Search metadata

The page includes:

- localized `title` and `description`
- canonical and `hreflang` links
- Open Graph and Twitter large-image cards
- `Person`, `WebSite`, `ProfilePage` and project structured data
- a two-URL sitemap and a permissive `robots.txt`

Google can rewrite titles/descriptions or choose its own favicon. Changes are not guaranteed to appear immediately. After deployment, use Google Search Console to inspect both URLs and request indexing if needed.

## Icons and social image

- `favicon.svg` and `favicon.ico` (16/32/48)
- `icon-48.png`, `icon-96.png`, `icon-192.png`, `icon-512.png`
- `apple-touch-icon.png` (180×180)
- `og-image.png` (1200×630)

Keep favicon URLs stable so search engines can recrawl them.

## Runtime dependencies

The site has **no third-party runtime requests**:

- Vazirmatn variable WOFF2 fonts are self-hosted in `assets/fonts/`.
- No CSS/JS framework or CDN is used.
- The avatar/logo and project illustrations are local SVG/CSS.
- No GitHub API call blocks or delays rendering.

The branded intro appears only once per browser session. It follows the real page-load lifecycle, has a short minimum duration for a smooth reveal, and always closes within four seconds. It is skipped for reduced-motion users and never runs without JavaScript.

## Post-deploy checklist

1. Set GitHub Pages to `main` / `/docs`.
2. Verify both language URLs, canonical tags and the language switch.
3. Submit `https://alireza-haeri.ir/sitemap.xml` in Search Console.
4. Test structured data and the social card.
5. Run Lighthouse/PageSpeed on mobile and desktop.
6. Update `lastmod` and `dateModified` only when content changes materially.
