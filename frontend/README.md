# Vet Health Pharma — Frontend

A self-contained Next.js App Router frontend. The FastAPI backend remains a separate service; the current public stages use typed placeholders and contain no database or API routes.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

## Where to make changes

- **Colours, radii, easing, and typography tokens:** `src/app/globals.css`
- **Fonts and page metadata:** `src/app/layout.tsx`
- **All visible copy, navigation links, and homepage product/About placeholders:** `src/content/site.ts`
- **Site content access functions:** `src/lib/home-content.ts`
- **Public header and navigation:** `src/components/site/site-header.tsx`
- **Hero section:** `src/components/site/sections/hero-section.tsx`
- **Footer section:** `src/components/site/sections/footer-section.tsx`
- **Hero image placeholders:** `src/components/site/sections/hero-section.tsx` and its adjacent CSS module; replace the labeled placeholder panels with approved local images when provided.
- **Public catalogue, product details, About, and Contact pages:** `src/app/(site)/products/`, `src/app/(site)/about/`, `src/app/(site)/contact/`, and `src/components/site/product-catalog.tsx` / `contact-form.tsx`.
- **Typed public-page placeholders:** `src/content/public-pages.ts`; keep product, category, composition, species, and pack-size text clearly marked until approved.
- **Products and About homepage sections:** `src/components/site/sections/products-section.tsx` and `about-section.tsx`, with adjacent CSS modules.
- **Admin preview:** `src/app/admin/page.tsx` and `src/components/admin/`; see the Admin preview section below for its UI-only limitation.
- **Product visuals:** `public/assets/product-visual-*.png`; these are illustrative concept images, not actual products. Replace them with approved product photography when available.
- **Motion toggles:** `src/config/motion.ts`
- **Motion effects:** `src/components/motion/`
- **Section-specific presentation:** adjacent CSS modules under `src/components/site/`

The header wordmark is a text treatment because no logo image was present in the provided files. Hero image panels are clearly marked placeholders until approved photography is supplied. The location, origin, and enquiry email are placeholders and should be replaced with confirmed company details.

## Admin preview

Visit `/admin` to explore the Stage 4 UI prototype. The login screen is not real authentication; the admin interface uses temporary in-memory demo state only. Product edits and deletions do not persist, uploads are previewed locally, and the enquiries screen is not connected to the public contact form or a database. Do not use this preview to manage real product or customer data.

## Verification

Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` from `frontend/`.
