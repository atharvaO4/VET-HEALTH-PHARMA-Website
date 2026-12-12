# Requirements

## Confirmed

- **Public product showcase** — Website displays the company's veterinary pharmaceutical products.
- **Private admin panel** — Authenticated interface to manage products (CRUD).
- **Company name** — "Vet Health Pharma" (exact legal company name TBD).
- **Backend stack** — Python 3.13, FastAPI, SQLAlchemy 2 (sync), Alembic, psycopg 3, Pydantic Settings, uv, Ruff, pytest, PostgreSQL 18 via Docker Compose.
- **Authentication required** — Authentication must be implemented before any admin endpoint is built.
- **Frontend stack** — Self-contained Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui setup, and lucide-react under `frontend/`; the FastAPI backend stays separate.
- **Stage 1 scope** — Shared design tokens and typography, accessible motion primitives, public header, hero, and footer. No frontend API calls or database dependency.
- **Stage 2 scope** — Homepage Products and About sections with typed placeholder content and illustrative product visuals. No frontend API calls or database dependency.
- **Placeholder policy** — Do not invent product, company, location, origin, or legal details. Use clearly marked placeholders until approved copy and visual assets are available.

## Open Questions

| # | Question | Status |
|---|----------|--------|
| 1 | What are the exact product fields? (name, description, SKU, price, dosage, species, etc.) | Open |
| 2 | What product categories/taxonomy? | Open |
| 3 | Approximate number of products? | Open |
| 4 | Enquiries only, or online sales/checkout? | Open |
| 5 | Who uses the admin panel? (internal staff, external partners, roles?) | Open |
| 6 | Prescription-only products — any special handling? | Open |
| 7 | Image storage — local filesystem, S3, CDN? | Open |
| 8 | Email service for notifications? | Open |
| 9 | Hosting platform? (VPS, cloud, serverless, etc.) | Open |
| 10 | Domain name? | Open |
| 11 | Project deadline? | Open |
| 12 | Exact legal company name? | Open |
