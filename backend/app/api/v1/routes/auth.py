from fastapi import APIRouter, Depends, HTTPException, status

from app.api.deps import require_admin
from app.core.security import create_access_token, verify_admin_credentials
from app.schemas.auth import LoginRequest, TokenResponse, UserResponse

router = APIRouter()


@router.post(
    "/login",
    response_model=TokenResponse,
    summary="Admin login",
    description="Authenticates admin credentials and returns a bearer token.",
)
def login(credentials: LoginRequest):
    if not verify_admin_credentials(credentials.username, credentials.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    token = create_access_token(credentials.username.strip())
    return TokenResponse(access_token=token, username=credentials.username.strip())


@router.get(
    "/me",
    response_model=UserResponse,
    summary="Current authenticated admin",
    description="Verifies the bearer token and returns the current admin user.",
)
def me(username: str = Depends(require_admin)):
    return UserResponse(username=username)
