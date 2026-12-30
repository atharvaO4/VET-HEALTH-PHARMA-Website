from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.api.deps import get_db_session, require_admin
from app.schemas.product import ProductCreate, ProductListResponse, ProductResponse, ProductUpdate
from app.services.product import (
    create_product,
    delete_product,
    get_product,
    get_products,
    get_products_count,
    update_product,
)

router = APIRouter()


@router.get(
    "",
    response_model=ProductListResponse,
    summary="List products",
    description="Returns a paginated list of active products.",
)
def list_products(
    db: Session = Depends(get_db_session),
    skip: int = Query(0, ge=0, description="Number of products to skip"),
    limit: int = Query(20, ge=1, le=100, description="Maximum number of products to return"),
):
    products = get_products(db, skip=skip, limit=limit)
    total = get_products_count(db)
    return ProductListResponse(
        products=[ProductResponse.model_validate(p) for p in products], total=total
    )


@router.get(
    "/{product_id}",
    response_model=ProductResponse,
    summary="Get product by ID",
    description="Returns a single product by its UUID.",
)
def get_product_by_id(product_id: str, db: Session = Depends(get_db_session)):
    product = get_product(db, product_id)
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return ProductResponse.model_validate(product)


@router.post(
    "",
    response_model=ProductResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create product",
    description="Creates a new product. Admin only (auth required).",
)
def create_product_endpoint(
    product_in: ProductCreate,
    db: Session = Depends(get_db_session),
    _admin: str = Depends(require_admin),
):
    product = create_product(db, product_in)
    return ProductResponse.model_validate(product)


@router.patch(
    "/{product_id}",
    response_model=ProductResponse,
    summary="Update product",
    description="Updates a product by ID. Admin only (auth required).",
)
def update_product_endpoint(
    product_id: str,
    product_in: ProductUpdate,
    db: Session = Depends(get_db_session),
    _admin: str = Depends(require_admin),
):
    product = update_product(db, product_id, product_in)
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return ProductResponse.model_validate(product)


@router.delete(
    "/{product_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete product",
    description="Deletes a product by ID. Admin only (auth required).",
)
def delete_product_endpoint(
    product_id: str,
    db: Session = Depends(get_db_session),
    _admin: str = Depends(require_admin),
):
    success = delete_product(db, product_id)
    if not success:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
