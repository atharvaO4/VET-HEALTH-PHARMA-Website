# Decisions Log

| Date | Decision | Reason |
|------|----------|--------|
| 2026-12-12 | Python 3.13, FastAPI, SQLAlchemy 2 (sync), Alembic, psycopg 3, Pydantic Settings, uv, Ruff, pytest | Specified in requirements; modern, stable stack |
| 2026-12-12 | PostgreSQL 18 via Docker Compose, volume at `/var/lib/postgresql` | Specified; avoids `/data` subdirectory issues |
| 2026-12-12 | Bind PostgreSQL to `127.0.0.1` only | Security: no external exposure by default |
| 2026-12-12 | CORS origins from comma-separated `CORS_ORIGINS` env var, no wildcard | Security: explicit allowed origins only |
| 2026-12-12 | Default `CORS_ORIGINS=http://localhost:3000` in `.env.example` | Common frontend dev port |
| 2026-12-12 | Config via Pydantic Settings from environment variables | Type-safe, validated, documented |
| 2026-12-12 | Alembic reads `DATABASE_URL` from app config | Single source of truth |
| 2026-12-12 | Health endpoint returns 503 if DB unreachable, no error details | Security: no credential leakage |
| 2026-12-12 | No authentication implementation yet | Required before admin endpoints per spec |
| 2026-12-12 | Synchronous SQLAlchemy (not async) | Simpler for team, adequate for expected load |
| 2026-12-12 | Separate `schemas/` from `models/` | Clean separation: API contracts ≠ DB structure |
| 2026-12-12 | Keep the Next.js frontend in `frontend/`, separate from FastAPI | Independent frontend/runtime; no Stage 1 API or database coupling |
| 2026-12-12 | Use centrally stored, explicitly marked image/location/origin/email placeholders until approved assets and details are supplied | Prevent invented company facts and unsupported product claims |
| 2026-12-12 | Store Stage 1 typography, color, radius, and easing values as semantic CSS tokens | Keep the public site visually consistent and easy to adjust |
| 2026-12-12 | Use native `details` disclosures for homepage product cards until the Stage 3 product-detail route exists | Keep the requested “View details” interaction functional without linking to a route that is not built yet |
| 2026-12-13 | Keep Stage 3 product and company content clearly marked as placeholders and use the existing typed content modules | Product fields, categories, and approved company information remain open; avoid inventing details or adding a data integration |
| 2026-12-13 | Keep the Stage 4 admin as an in-memory UI prototype with an explicit no-auth warning | The confirmed requirements call for a UI-only admin preview; authentication and API-backed CRUD must be designed and implemented in a later approved stage |
| 2026-12-18 | Adopted the finalized VetHealth Pharma palette (`#C5DDA5`, `#829B59`, `#F5F8EB`, `#536C3B`, `#DCE9C9`, `#35462C`) and full corporate blueprint sitemap without inventing unverified facts | Aligns visual identity and site structure with the corporate website blueprint while keeping placeholder disclosures honest |
| 2026-12-18 | Switched frontend to the Alternative Editorial UI (`Playfair Display` + `Inter`, approved logo, split-image hero slider, local illustrative veterinary photos) and normalized `DATABASE_URL` in backend for Supabase (`psycopg` 3 + `sslmode=require`) | Matches approved visual direction and enables direct Supabase PostgreSQL connection once the password is provided |
| 2026-12-23 | Removed the homepage “Our Expertise” and “Our Markets” sections while retaining their standalone `/expertise` and `/markets` pages | The homepage should no longer render these sections, but the existing navigation destinations remain available |
