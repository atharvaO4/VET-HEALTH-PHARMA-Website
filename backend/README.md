# Vet Health Pharma — Backend

FastAPI backend for the veterinary pharmaceutical website.

## Quick Start

```bash
# From repository root
make setup    # Installs deps, starts DB, runs migrations
make dev      # Runs server at http://127.0.0.1:8000
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/health` | Health check (DB connectivity) |

## Development

```bash
# Run with auto-reload
uv run uvicorn app.main:app --reload

# Run tests
uv run pytest -v

# Lint
uv run ruff check .
uv run ruff format --check .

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
| `ENVIRONMENT` | `development` or `production` |

## Project Structure

```
app/
├── main.py              # App factory, middleware, routers
├── api/
│   ├── deps.py          # Shared dependencies (DB session)
│   └── v1/
│       ├── router.py    # API v1 router
│       └── routes/      # Route modules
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
```