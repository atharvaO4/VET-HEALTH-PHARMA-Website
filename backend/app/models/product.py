import uuid

from sqlalchemy import Boolean, Column, String, Text
from sqlalchemy.dialects.postgresql import UUID

from app.db.base import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String(255), nullable=False, unique=True, index=True)
    category = Column(String(100), nullable=False, index=True)
    description = Column(Text, nullable=False)
    composition = Column(Text, nullable=False)
    target_species = Column(String(100), nullable=False)
    pack_size = Column(String(100), nullable=False)
    image_src = Column(String(500), nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
