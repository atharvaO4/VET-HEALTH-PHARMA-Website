# Vet Health Pharma Website

Repository for the Vet Health Pharma veterinary pharmaceutical website. The public frontend and FastAPI backend are separate applications: the frontend lives in `frontend/`, and the API/database live in `backend/`.

## Prerequisites

- **Git** ≥ 2.40
- **uv** ≥ 0.11 (Python package manager) — `pip install uv` or see [uv docs](https://docs.astral.sh/uv/getting-started/installation/)
- **Docker** ≥ 27 with Compose plugin — [Docker Desktop](https://www.docker.com/products/docker-desktop/) or [Engine](https://docs.docker.com/engine/install/)
- **Python** 3.13 (managed by uv via `.python-version`)
- **Node.js** ≥20.9 and npm (for `frontend/`)

## First-Time Setup (Fresh Clone)

```bash
# 1. Clone and enter
git clone <this-repo>
cd VET-HEALTH-PHARMA-Website

# 2. Run setup (creates .env files, installs deps, starts DB, runs migrations)
make setup

# 3. Start development server
make dev
```

The API will be available at `http://127.0.0.1:8000`.
- Health check: `GET http://127.0.0.1:8000/api/v1/health`
- API docs: `http://127.0.0.1:8000/docs`

## Frontend (Stages 1–2)

```bash
cd frontend
npm install
npm run dev
```

The frontend contains the public header, hero, Products and About sections, and footer. Its content and visual assets remain placeholders where company-approved details are not available; it does not yet call the API. See [`frontend/README.md`](frontend/README.md) for the frontend structure, edit locations, and checks.

## Daily Commands

| Command | Description |
|---------|-------------|
| `make dev` | Start API with auto-reload |
| `make db-up` | Start PostgreSQL container |
| `make db-down` | Stop PostgreSQL container |
| `make lint` | Run Ruff check + format check |
| `make test` | Run pytest |
| `make check` | Run lint + test |

## Folder Guide

```
.
├── AGENTS.md              # Instructions for AI agents
├── Makefile               # Common commands
├── docker-compose.yml     # PostgreSQL service
├── .env.example           # Root env template (DB credentials)
├── .gitignore
├── .editorconfig
├── docs/                  # Project documentation
│   ├── REQUIREMENTS.md    # Confirmed + open questions
│   ├── ARCHITECTURE.md    # Request flow, code organization
│   ├── DECISIONS.md       # Dated technical decisions
│   └── PROGRESS.md        # Work log
├── frontend/              # Self-contained Next.js app
│   ├── package.json       # Frontend scripts and dependencies
│   └── src/               # Routes, components, content, and tokens
└── backend/               # Self-contained FastAPI app
    ├── pyproject.toml     # Dependencies (managed by uv)
    ├── uv.lock            # Locked dependencies
    ├── .python-version    # Python 3.13
    ├── .env.example       # Backend env template
    ├── alembic.ini        # Alembic config
    ├── alembic/           # Migrations
    ├── app/               # Application code
    │   ├── main.py        # App factory
    │   ├── api/           # Routes & dependencies
    │   ├── core/          # Config, logging, errors
    │   ├── db/            # DB base & session
    │   ├── models/        # SQLAlchemy models
    │   ├── schemas/       # Pydantic schemas
    │   └── services/      # Business logic
    └── tests/             # Pytest suite
```

## Troubleshooting

### Port 5432 Already in Use

If you have a local PostgreSQL running on port 5432:

```bash
# Option 1: Stop your local PostgreSQL
# (depends on your OS/install method)

# Option 2: Use a different port in your local .env
echo "POSTGRES_PORT=5433" >> .env
# Then update backend/.env DATABASE_URL to use port 5433
```

After changing the port, run `make db-down && make db-up` to restart the container.

### Database Connection Refused

```bash
# Check container status
docker compose ps

# View logs
docker compose logs postgres

# Verify healthcheck
docker compose exec postgres pg_isready -U vethealth -d vethealth
```

### UV Lockfile Out of Sync

```bash
cd backend
uv sync --locked
```

### Python Version Issues

The project uses Python 3.13 via `.python-version`. uv will install it automatically. If you have issues:

```bash
cd backend
uv python install 3.13
uv sync --locked
```

### Alembic Migration Errors

```bash
cd backend
# Check current revision
uv run alembic current

# Check history
uv run alembic history

# Reset (destructive!)
# uv run alembic downgrade base
# uv run alembic upgrade head
```

## Environment Variables

### Root `.env` (for Docker Compose)

| Variable | Default | Description |
|----------|---------|-------------|
| `POSTGRES_USER` | `vethealth` | Database user |
| `POSTGRES_PASSWORD` | `vethealth` | Database password |
| `POSTGRES_DB` | `vethealth` | Database name |
| `POSTGRES_PORT` | `5432` | Host port binding |

### Backend `.env` (for FastAPI app)

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `postgresql+psycopg://vethealth:vethealth@127.0.0.1:5432/vethealth` | SQLAlchemy connection string |
| `CORS_ORIGINS` | `http://localhost:3000` | Comma-separated allowed origins |
| `ENVIRONMENT` | `development` | `development` or `production` |

**Never commit real `.env` files.** Only `.env.example` templates are tracked.
