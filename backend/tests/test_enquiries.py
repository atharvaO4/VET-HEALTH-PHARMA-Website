from datetime import UTC, datetime
from unittest.mock import MagicMock

from fastapi.testclient import TestClient

from app.core.config import settings
from app.core.security import create_access_token


def _auth_headers() -> dict[str, str]:
    token = create_access_token(settings.ADMIN_USERNAME)
    return {"Authorization": f"Bearer {token}"}


def test_submit_enquiry_success(client: TestClient, mock_db_session: MagicMock):
    """Public enquiry submission creates an enquiry and returns 201."""

    def mock_add(obj):
        obj.id = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1"
        obj.created_at = datetime.now(UTC)

    mock_db_session.add.side_effect = mock_add
    mock_db_session.commit.return_value = None
    mock_db_session.refresh.side_effect = mock_add

    response = client.post(
        "/api/v1/enquiries",
        json={
            "name": "Dr. Sharma",
            "email": "sharma@example.com",
            "phone": "9876543210",
            "company": "Pune Vet Clinic",
            "enquiry_type": "Product Enquiry",
            "subject": "Product details",
            "message": "Please share the catalogue and pricing details.",
        },
    )

    assert response.status_code == 201
    data = response.json()
    assert data["name"] == "Dr. Sharma"
    assert data["email"] == "sharma@example.com"


def test_list_enquiries_requires_auth(client: TestClient):
    """Listing enquiries requires an admin token."""
    response = client.get("/api/v1/enquiries")
    assert response.status_code == 401


def test_list_enquiries_success(client: TestClient, mock_db_session: MagicMock):
    """Authenticated admin can list enquiries."""
    mock_enquiry = MagicMock()
    mock_enquiry.id = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1"
    mock_enquiry.name = "Dr. Sharma"
    mock_enquiry.email = "sharma@example.com"
    mock_enquiry.phone = "9876543210"
    mock_enquiry.company = "Pune Vet Clinic"
    mock_enquiry.enquiry_type = "Product Enquiry"
    mock_enquiry.subject = "Product details"
    mock_enquiry.message = "Please share catalogue."
    mock_enquiry.created_at = datetime.now(UTC)

    mock_db_session.query.return_value.order_by.return_value.offset.return_value.limit.return_value.all.return_value = [
        mock_enquiry
    ]
    mock_db_session.query.return_value.scalar.return_value = 1

    response = client.get("/api/v1/enquiries", headers=_auth_headers())

    assert response.status_code == 200
    data = response.json()
    assert data["total"] == 1
    assert data["enquiries"][0]["name"] == "Dr. Sharma"


def test_delete_enquiry_success(client: TestClient, mock_db_session: MagicMock):
    """Authenticated admin can delete an enquiry."""
    mock_enquiry = MagicMock()
    mock_enquiry.id = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1"

    mock_db_session.query.return_value.filter.return_value.first.return_value = mock_enquiry
    mock_db_session.delete.return_value = None
    mock_db_session.commit.return_value = None

    response = client.delete(
        "/api/v1/enquiries/bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1",
        headers=_auth_headers(),
    )

    assert response.status_code == 204
