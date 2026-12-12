from unittest.mock import MagicMock

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session


@pytest.fixture
def mock_db_session() -> MagicMock:
    """Mock database session for testing without a real database."""
    return MagicMock(spec=Session)


@pytest.fixture
def client(mock_db_session: MagicMock) -> TestClient:
    """Test client with mocked database dependency."""
    from app.api.deps import get_db_session
    from app.main import app

    def override_get_db():
        yield mock_db_session

    app.dependency_overrides[get_db_session] = override_get_db

    with TestClient(app) as test_client:
        yield test_client

    app.dependency_overrides.clear()
