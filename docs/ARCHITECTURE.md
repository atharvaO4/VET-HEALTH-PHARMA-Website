# Architecture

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