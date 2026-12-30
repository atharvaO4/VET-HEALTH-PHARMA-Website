from unittest.mock import MagicMock

from fastapi.testclient import TestClient

from app.core.config import settings
from app.core.security import create_access_token


def _auth_headers() -> dict[str, str]:
    token = create_access_token(settings.ADMIN_USERNAME)
    return {"Authorization": f"Bearer {token}"}


def test_list_products_success(client: TestClient, mock_db_session: MagicMock):
    """Test listing products returns 200 with product data."""
    mock_product = MagicMock()
    mock_product.id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1"
    mock_product.name = "Test Product"
    mock_product.category = "Test Category"
    mock_product.description = "Test description"
    mock_product.composition = "Test composition"
    mock_product.target_species = "Test species"
    mock_product.pack_size = "Test pack"
    mock_product.image_src = "/assets/test.png"
    mock_product.is_active = True

    mock_db_session.query.return_value.filter.return_value.offset.return_value.limit.return_value.all.return_value = [
        mock_product
    ]
    mock_db_session.query.return_value.filter.return_value.scalar.return_value = 1

    response = client.get("/api/v1/products")

    assert response.status_code == 200
    data = response.json()
    assert "products" in data
    assert "total" in data
    assert len(data["products"]) == 1
    assert data["products"][0]["name"] == "Test Product"


def test_get_product_success(client: TestClient, mock_db_session: MagicMock):
    """Test getting a single product by ID returns 200."""
    mock_product = MagicMock()
    mock_product.id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1"
    mock_product.name = "Test Product"
    mock_product.category = "Test Category"
    mock_product.description = "Test description"
    mock_product.composition = "Test composition"
    mock_product.target_species = "Test species"
    mock_product.pack_size = "Test pack"
    mock_product.image_src = "/assets/test.png"
    mock_product.is_active = True

    mock_db_session.query.return_value.filter.return_value.first.return_value = mock_product

    response = client.get("/api/v1/products/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1")

    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Test Product"
    assert data["id"] == "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1"


def test_get_product_not_found(client: TestClient, mock_db_session: MagicMock):
    """Test getting a non-existent product returns 404."""
    mock_db_session.query.return_value.filter.return_value.first.return_value = None

    response = client.get("/api/v1/products/nonexistent-id")

    assert response.status_code == 404
    assert response.json() == {"detail": "Product not found"}


def test_create_product_requires_auth(client: TestClient):
    """Test creating a product without a token returns 401."""
    response = client.post(
        "/api/v1/products",
        json={
            "name": "New Product",
            "category": "New Category",
            "description": "New description",
            "composition": "New composition",
            "target_species": "New species",
            "pack_size": "New pack",
            "image_src": "/assets/new.png",
        },
    )
    assert response.status_code == 401


def test_create_product_success(client: TestClient, mock_db_session: MagicMock):
    """Test creating a product returns 201."""
    mock_product = MagicMock()
    mock_product.id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1"
    mock_product.name = "New Product"
    mock_product.category = "New Category"
    mock_product.description = "New description"
    mock_product.composition = "New composition"
    mock_product.target_species = "New species"
    mock_product.pack_size = "New pack"
    mock_product.image_src = "/assets/new.png"
    mock_product.is_active = True

    mock_db_session.query.return_value.filter.return_value.first.return_value = None

    def mock_add(obj):
        obj.id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1"
        obj.name = "New Product"
        obj.category = "New Category"
        obj.description = "New description"
        obj.composition = "New composition"
        obj.target_species = "New species"
        obj.pack_size = "New pack"
        obj.image_src = "/assets/new.png"
        obj.is_active = True

    mock_db_session.add.side_effect = mock_add
    mock_db_session.commit.return_value = None
    mock_db_session.refresh.side_effect = mock_add

    response = client.post(
        "/api/v1/products",
        headers=_auth_headers(),
        json={
            "name": "New Product",
            "category": "New Category",
            "description": "New description",
            "composition": "New composition",
            "target_species": "New species",
            "pack_size": "New pack",
            "image_src": "/assets/new.png",
        },
    )

    assert response.status_code == 201
    data = response.json()
    assert data["name"] == "New Product"


def test_update_product_success(client: TestClient, mock_db_session: MagicMock):
    """Test updating a product returns 200."""
    mock_product = MagicMock()
    mock_product.id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1"
    mock_product.name = "Updated Product"
    mock_product.category = "Test Category"
    mock_product.description = "Test description"
    mock_product.composition = "Test composition"
    mock_product.target_species = "Test species"
    mock_product.pack_size = "Test pack"
    mock_product.image_src = "/assets/test.png"
    mock_product.is_active = True

    mock_db_session.query.return_value.filter.return_value.first.return_value = mock_product
    mock_db_session.commit.return_value = None
    mock_db_session.refresh.return_value = None

    response = client.patch(
        "/api/v1/products/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1",
        headers=_auth_headers(),
        json={"name": "Updated Product"},
    )

    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Updated Product"


def test_delete_product_success(client: TestClient, mock_db_session: MagicMock):
    """Test deleting a product returns 204."""
    mock_product = MagicMock()
    mock_product.id = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1"
    mock_product.name = "Test Product"

    mock_db_session.query.return_value.filter.return_value.first.return_value = mock_product
    mock_db_session.delete.return_value = None
    mock_db_session.commit.return_value = None

    response = client.delete(
        "/api/v1/products/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1",
        headers=_auth_headers(),
    )

    assert response.status_code == 204


def test_delete_product_not_found(client: TestClient, mock_db_session: MagicMock):
    """Test deleting a non-existent product returns 404."""
    mock_db_session.query.return_value.filter.return_value.first.return_value = None

    response = client.delete(
        "/api/v1/products/nonexistent-id",
        headers=_auth_headers(),
    )

    assert response.status_code == 404
    assert response.json() == {"detail": "Product not found"}
