from fastapi.testclient import TestClient

from app.core.config import settings


def test_login_success(client: TestClient):
    """Valid admin credentials return a bearer token."""
    response = client.post(
        "/api/v1/auth/login",
        json={"username": settings.ADMIN_USERNAME, "password": settings.ADMIN_PASSWORD},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["token_type"] == "bearer"
    assert data["username"] == settings.ADMIN_USERNAME
    assert data["access_token"]


def test_login_invalid_credentials(client: TestClient):
    """Invalid credentials return 401."""
    response = client.post(
        "/api/v1/auth/login",
        json={"username": settings.ADMIN_USERNAME, "password": "wrong-password"},
    )
    assert response.status_code == 401
    assert response.json() == {"detail": "Invalid username or password"}


def test_me_requires_auth(client: TestClient):
    """/auth/me rejects requests without a bearer token."""
    response = client.get("/api/v1/auth/me")
    assert response.status_code == 401


def test_me_success(client: TestClient):
    """/auth/me returns the authenticated admin user for a valid token."""
    login_resp = client.post(
        "/api/v1/auth/login",
        json={"username": settings.ADMIN_USERNAME, "password": settings.ADMIN_PASSWORD},
    )
    token = login_resp.json()["access_token"]

    response = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 200
    assert response.json() == {"username": settings.ADMIN_USERNAME, "role": "admin"}
