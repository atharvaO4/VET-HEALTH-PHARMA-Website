# Agent Instructions

Every agent session working on this repository MUST:

1. **Read docs/ first** — Start by reading all files in `docs/` to understand requirements, architecture, decisions, and progress.

2. **Make small, focused changes** — One logical change per commit. Do not refactor unrelated code.

3. **Update PROGRESS.md after each task** — Add a dated entry describing what was done, files touched, and what is next.

4. **Update DECISIONS.md after each new choice** — Record the decision, date, and reasoning.

5. **Ask before adding a dependency or assuming a requirement** — If something is not in the requirements, ask the user.

6. **Run lint and tests before reporting done** — Execute `make lint` and `make test` (or `make check`) and ensure they pass.

7. **Never commit secrets** — Real `.env` files, `.venv`, and any credentials must never be committed. Only `.env.example` files are tracked.

---

## Quick Reference

| File | Purpose |
|------|---------|
| `docs/REQUIREMENTS.md` | Confirmed requirements and open questions |
| `docs/ARCHITECTURE.md` | Request flow and code organization |
| `docs/DECISIONS.md` | Dated record of technical decisions |
| `docs/PROGRESS.md` | Dated log of work completed |
| `backend/` | Self-contained FastAPI application |
| `Makefile` | Common development commands |