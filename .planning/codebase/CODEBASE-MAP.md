# Codebase Map

## Scope
- Repository: `C:\Users\Arthu\LANDER\landerlan-revamp`
- Purpose: isolated Landerlan landing-page revamp repo
- Current state: early Next.js App Router scaffold plus downloaded reference assets/snapshots

## Top-Level Layout
- `app/`
  - App Router entrypoints.
  - `layout.tsx`
  - `page.tsx`
  - `certificacao/page.tsx`
  - `produto/[slug]/page.tsx`
  - `not-found.tsx`
- `components/`
  - UI building blocks for header/footer/home/detail pages.
  - `hero-carousel.tsx` is the only client component currently present.
- `lib/`
  - Local typed content/data sources.
  - `products.ts`
  - `site-content.ts`
- `public/`
  - Localized runtime assets: product images, hero images, certification image, fonts, icons, text document.
- `snapshot/`
  - Downloaded reference HTML/chunks from the live deploy. Not runtime app code.
- `assets-download/`
  - Raw downloaded assets used to populate `public/`. Not runtime app code.
- `index.html`
  - Raw homepage snapshot at repo root. Reference artifact, not part of Next runtime.

## Current Source Architecture

### App layer
- `app/layout.tsx`
  - Global metadata and icon wiring.
  - Imports `@/app/globals.css`.
- `app/page.tsx`
  - Renders `HomePage`.
- `app/produto/[slug]/page.tsx`
  - Static params + metadata + product detail routing.
- `app/certificacao/page.tsx`
  - Dedicated certification route.
- `app/not-found.tsx`
  - 404 fallback.

### Component layer
- `components/home-page.tsx`
  - Main landing composition: hero, product grid, videos, brand pillars, certification, FAQ.
- `components/product-detail-page.tsx`
  - Product hero, specs, prose, FAQ, related products.
- `components/product-card.tsx`
  - Shared product card used on home and related-products sections.
- `components/site-header.tsx`
  - Sticky top navigation + CTA.
- `components/site-footer.tsx`
  - Contact, trust, and offer-condition sections.
- `components/floating-whatsapp.tsx`
  - Persistent WhatsApp CTA.
- `components/hero-carousel.tsx`
  - Rotating hero media block.

### Data layer
- `lib/products.ts`
  - Typed product catalog, helpers for lookup/related products/price formatting.
- `lib/site-content.ts`
  - Brand, hero slides, FAQ, certification metadata, process videos, trust content.

## Asset Layout
- `public/images/products/`
  - Product packshots localized from the live deploy and blob storage.
- `public/images/hero/`
  - Hero slides localized locally.
- `public/images/story/`
  - Facility image.
- `public/images/certification/`
  - Certificate image.
- `public/images/branding/`
  - Logo asset.
- `public/fonts/`
  - Two localized `.woff2` fonts available for CSS integration.
- `public/icons/`
  - Light/dark/favicon assets.
- `public/documents/`
  - `certificado-gmp.txt`
  - `certificado-gmp.pdf` currently looks like a text payload, not a real PDF binary.

## Immediate Build/Implementation Gaps
- Missing `app/globals.css`
  - Hard blocker. `app/layout.tsx` imports it, so build will fail immediately until the file exists.
- Dependencies not installed yet
  - No `node_modules/` and no lockfile present.
- `.planning/` was absent before this note
  - GSD metadata was not initialized; only this mapping note exists now.
- Root reference artifacts are still present
  - `index.html`, `snapshot/`, and `assets-download/` are useful for source reconstruction but are not runtime code.
- `public/documents/certificado-gmp.pdf`
  - Likely invalid as a PDF deliverable; current usable local document is the `.txt` version.

## Risk Notes
- PowerShell output shows mojibake when reading some TSX files.
  - This may be shell-display encoding only, not necessarily a file-content problem.
  - Worth validating in build/runtime once dependencies are installed.
- `home-page.tsx` uses remote YouTube thumbnail URLs directly via `<img>`.
  - Fine for runtime, but those assets are not localized.

## Recommended Next Steps
1. Add `app/globals.css`.
2. Install dependencies and generate a lockfile.
3. Run a first build to surface TS/Next issues.
4. Decide whether to keep or ignore `index.html` at repo root.
5. Replace or remove the faux `certificado-gmp.pdf` if a real downloadable document is required.
