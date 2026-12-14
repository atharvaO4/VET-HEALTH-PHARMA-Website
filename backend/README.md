# Vet Health Pharma — Backend

FastAPI backend for the veterinary pharmaceutical website.

## Quick Start

```bash
# From repository root
make setup    # Installs deps, starts DB, runs migrations, seeds data
make dev      # Runs server at http://127.0.0.1:8000
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/health` | Health check (DB connectivity) |
| GET | `/api/v1/products` | List products (paginated) |
| GET | `/api/v1/products/{id}` | Get product by ID |
| POST | `/api/v1/products` | Create product (admin) |
| PATCH | `/api/v1/products/{id}` | Update product (admin) |
| DELETE | `/api/v1/products/{id}` | Delete product (admin) |

## Development

```bash
# Run with auto-reload
uv run uvicorn app.main:app --reload

# Run tests
uv run pytest -v

# Lint
uv run ruff check .
uv run ruff format --check .

# Seed database with sample products
uv run python scripts/seed_products.py

# Migrations
uv run alembic revision --autogenerate -m "message"
uv run alembic upgrade head
```

## Environment

Copy `.env.example` to `.env` and adjust:

```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string (SQLAlchemy format) |
| `CORS_ORIGINS` | Comma-separated allowed origins |
| `ENVIRONMENT` | `development`, `production`, or `test` |

## Project Structure

```
app/
├── main.py              # App factory, middleware, routers
├── api/
│   ├── deps.py          # Shared dependencies (DB session)
│   └── v1/
│       ├── router.py    # API v1 router
│       └── routes/      # Route modules (health, products)
├── core/
│   ├── config.py        # Pydantic Settings
│   ├── logging.py       # Logging setup
│   └── errors.py        # Exception handlers
├── db/
│   ├── base.py          # SQLAlchemy DeclarativeBase
│   └── session.py       # Engine, sessionmaker, get_db
├── models/              # SQLAlchemy models (tables)
├── schemas/             # Pydantic schemas (API contracts)
└── services/            # Business logic
scripts/
└── seed_products.py     # Database seeding utility
tests/
├── conftest.py          # Pytest fixtures
├── test_health.py       # Health endpoint tests
└── test_products.py     # Product CRUD endpoint tests
```