from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.api.deps import get_db_session

router = APIRouter()


@router.get(
    "",
    summary="Health check",
    description="Returns service status and database connectivity.",
    responses={
        200: {"description": "Service healthy"},
        503: {"description": "Database unavailable"},
    },
)
def health_check(db: Session = Depends(get_db_session)):
    """Check service and database health."""
    try:
        # Execute a simple query to verify DB connectivity
        db.execute(text("SELECT 1"))
        return {"status": "ok", "database": "ok"}
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database unavailable",
        ) from None
