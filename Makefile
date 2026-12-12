.PHONY: setup db-up db-down dev lint test

# First-time setup from a fresh clone
setup:
	cp -n .env.example .env 2>/dev/null || true
	cd backend && cp -n .env.example .env 2>/dev/null || true
	uv sync --locked
	docker compose up -d
	cd backend && uv run alembic upgrade head

# Start database only
db-up:
	docker compose up -d

# Stop database
db-down:
	docker compose down

# Run development server
dev:
	cd backend && uv run uvicorn app.main:app --reload

# Run linting
lint:
	cd backend && uv run ruff check .
	cd backend && uv run ruff format --check .

# Run tests
test:
	cd backend && uv run pytest -v

# Run all checks (lint + test)
check: lint test