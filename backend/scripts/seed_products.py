#!/usr/bin/env python
"""Seed the database with placeholder products."""

import sys
import uuid
from pathlib import Path

# Add backend to path
sys.path.append(str(Path(__file__).resolve().parents[1]))

from sqlalchemy.orm import Session

from app.db.session import SessionLocal
from app.models.product import Product

SEED_PRODUCTS = [
    {
        "id": uuid.UUID("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1"),
        "name": "Product name pending 01",
        "category": "Category to be confirmed",
        "description": "Product information pending approval.",
        "composition": "Composition details pending approval.",
        "target_species": "Target species pending confirmation.",
        "pack_size": "Pack size pending confirmation.",
        "image_src": "/assets/product-visual-01.png",
        "is_active": True,
    },
    {
        "id": uuid.UUID("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa2"),
        "name": "Product name pending 02",
        "category": "Category to be confirmed",
        "description": "Product information pending approval.",
        "composition": "Composition details pending approval.",
        "target_species": "Target species pending confirmation.",
        "pack_size": "Pack size pending confirmation.",
        "image_src": "/assets/product-visual-02.png",
        "is_active": True,
    },
    {
        "id": uuid.UUID("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa3"),
        "name": "Product name pending 03",
        "category": "Category to be confirmed",
        "description": "Product information pending approval.",
        "composition": "Composition details pending approval.",
        "target_species": "Target species pending confirmation.",
        "pack_size": "Pack size pending confirmation.",
        "image_src": "/assets/product-visual-03.png",
        "is_active": True,
    },
]


def seed_products(db: Session) -> None:
    for product_data in SEED_PRODUCTS:
        existing = db.query(Product).filter(Product.id == product_data["id"]).first()
        if not existing:
            product = Product(**product_data)
            db.add(product)
            print(f"Created product: {product.name} ({product.id})")
        else:
            print(f"Product already exists: {existing.name} ({existing.id})")
    db.commit()
    print("Seeding complete.")


if __name__ == "__main__":
    db = SessionLocal()
    try:
        seed_products(db)
    finally:
        db.close()
