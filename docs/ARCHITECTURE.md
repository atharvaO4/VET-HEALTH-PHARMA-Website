# Architecture

## Application Boundaries

- `frontend/` is a self-contained Next.js App Router application for the public website and later admin UI.
- `backend/` remains a separate FastAPI service; the Stage 1 frontend makes no API or database requests.
- Frontend routes, components, copy, design tokens, and motion configuration live under `frontend/src/`.
- Stage 3 public catalogue and contact experiences currently read typed placeholders; they do not call the API or persist submissions.
- Stage 4 `/admin` is a clearly labeled in-memory UI prototype only; it does not provide authentication or API-backed CRUD. Product and admin behavior will connect to FastAPI only in a later, explicitly approved stage.

## Request Flow

```
HTTP Request
    │
    ▼
┌─────────────────────────────────────────────┐
│ FastAPI Application (app/main.py)           │
│ - Middleware (CORS, logging, errors)        │
│ - Router registration                       │
└─────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────┐
│ API Routes (app/api/v1/routes/*.py)         │
│ - Request validation (Pydantic schemas)     │
│ - Dependency injection (db session, auth)   │
└─────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────┐
│ Services (app/services/*.py)                │
│ - Business logic                            │
│ - Orchestrates models & external calls      │
└─────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────┐
│ Models (app/models/*.py)                    │
│ - SQLAlchemy ORM models                     │
│ - Database table definitions                │
└─────────────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────────────┐
│ Database (PostgreSQL via SQLAlchemy)        │
│ - Session management (app/db/session.py)    │
│ - Base metadata (app/db/base.py)            │
└─────────────────────────────────────────────┘
```

## Code Organization

| Layer | Location | Responsibility |
|-------|----------|----------------|
| **Web frontend** | `frontend/src/app/` | Public pages, layouts, and site-level routing |
| **Entry point** | `app/main.py` | Create app, register middleware, include routers |
| **API Routes** | `app/api/v1/routes/` | HTTP endpoints, request/response validation |
| **Dependencies** | `app/api/deps.py` | Shared dependencies (DB session, later auth) |
| **Configuration** | `app/core/config.py` | Pydantic Settings from environment variables |
| **Logging** | `app/core/logging.py` | Structured logging setup |
| **Errors** | `app/core/errors.py` | Exception handlers, error responses |
| **Database Base** | `app/db/base.py` | SQLAlchemy DeclarativeBase |
| **Database Session** | `app/db/session.py` | Engine, sessionmaker, get_db dependency |
| **Models** | `app/models/` | SQLAlchemy table definitions |
| **Schemas** | `app/schemas/` | Pydantic models for requests/responses |
| **Services** | `app/services/` | Business logic, data access patterns |
| **Migrations** | `alembic/versions/` | Alembic migration scripts |

## Design Principles

- **Synchronous SQLAlchemy** — No async database layer; simpler for this scale
- **Dependency injection** — FastAPI's `Depends` for DB sessions, config, auth
- **Schema separation** — Database models ≠ API schemas (no ORM models in responses)
- **Single responsibility** — Each file/module has one clear purpose
- **Explicit over implicit** — Configuration from env vars, no magic defaults
