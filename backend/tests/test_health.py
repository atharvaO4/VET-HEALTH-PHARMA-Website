from unittest.mock import MagicMock

from fastapi.testclient import TestClient


def test_health_check_success(client: TestClient, mock_db_session: MagicMock):
    """Test health check returns 200 when database is reachable."""
    # Mock successful database query
    mock_db_session.execute.return_value = None

    response = client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": "ok"}
    mock_db_session.execute.assert_called_once()


def test_health_check_database_unavailable(client: TestClient, mock_db_session: MagicMock):
    """Test health check returns 503 when database is unreachable."""
    # Mock database exception
    mock_db_session.execute.side_effect = Exception("Connection refused")

    response = client.get("/api/v1/health")

    assert response.status_code == 503
    assert response.json() == {"detail": "Database unavailable"}
    mock_db_session.execute.assert_called_once()
