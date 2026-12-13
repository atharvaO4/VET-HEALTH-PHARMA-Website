from uuid import UUID

from pydantic import BaseModel, ConfigDict


class ProductBase(BaseModel):
    name: str
    category: str
    description: str
    composition: str
    target_species: str
    pack_size: str
    image_src: str
    is_active: bool = True


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: str | None = None
    category: str | None = None
    description: str | None = None
    composition: str | None = None
    target_species: str | None = None
    pack_size: str | None = None
    image_src: str | None = None
    is_active: bool | None = None


class ProductResponse(ProductBase):
    id: UUID

    model_config = ConfigDict(from_attributes=True)


class ProductListResponse(BaseModel):
    products: list[ProductResponse]
    total: int
