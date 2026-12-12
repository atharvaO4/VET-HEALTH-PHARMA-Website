# Vet Health Pharma — Frontend

A self-contained Next.js App Router frontend. The FastAPI backend remains a separate service; this public Stage 1 contains no database or API routes.

## Run locally

```bash
cd frontend
npm install
npm run dev
```

## Where to make changes

- **Colours, radii, easing, and typography tokens:** `src/app/globals.css`
- **Fonts and page metadata:** `src/app/layout.tsx`
- **All visible copy and navigation links:** `src/content/site.ts`
- **Public header and navigation:** `src/components/site/site-header.tsx`
- **Hero section:** `src/components/site/sections/hero-section.tsx`
- **Footer section:** `src/components/site/sections/footer-section.tsx`
- **Hero image placeholders:** `src/components/site/sections/hero-section.tsx` and its adjacent CSS module; replace the labeled placeholder panels with approved local images when provided.
- **Motion toggles:** `src/config/motion.ts`
- **Motion effects:** `src/components/motion/`
- **Section-specific presentation:** adjacent CSS modules under `src/components/site/`

The header wordmark is a text treatment because no logo image was present in the provided files. Hero image panels are clearly marked placeholders until approved photography is supplied. The location, origin, and enquiry email are placeholders and should be replaced with confirmed company details.

## Verification

Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` from `frontend/`.
