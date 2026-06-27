from typing import Optional

from fastapi import HTTPException, status

from app.models.product import (
    create_category as model_create_category,
    get_all_categories,
    get_category_by_id,
    create_product as model_create_product,
    get_all_products,
    get_product_by_id,
    update_product as model_update_product,
    delete_product as model_delete_product,
)
from app.schemas.product import CategoryCreate, ProductCreate, ProductUpdate


def create_category(data: CategoryCreate) -> dict:
    try:
        category = model_create_category(name=data.name, description=data.description)
        return category
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))


def get_categories() -> list[dict]:
    return get_all_categories()


def create_product(data: ProductCreate) -> dict:
    category = get_category_by_id(data.category_id)
    if category is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Category not found")

    if data.price <= 0:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Price must be greater than 0")

    if data.stock < 0:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Stock cannot be negative")

    try:
        product = model_create_product(
            name=data.name,
            description=data.description,
            price=data.price,
            stock=data.stock,
            category_id=data.category_id,
            image_url=data.image_url,
        )
        return product
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))


def get_products(
    category_id: Optional[str] = None,
    search: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
) -> list[dict]:
    return get_all_products(
        category_id=category_id,
        search=search,
        min_price=min_price,
        max_price=max_price,
    )


def get_product(product_id: str) -> dict:
    product = get_product_by_id(product_id)
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return product


def update_product(product_id: str, data: ProductUpdate) -> dict:
    existing = get_product_by_id(product_id)
    if existing is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    if data.category_id is not None:
        category = get_category_by_id(data.category_id)
        if category is None:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Category not found")

    if data.price is not None and data.price <= 0:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Price must be greater than 0")

    if data.stock is not None and data.stock < 0:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Stock cannot be negative")

    fields = data.model_dump(exclude_unset=True)
    updated = model_update_product(product_id, fields)
    if updated is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return updated


def delete_product(product_id: str) -> dict:
    existing = get_product_by_id(product_id)
    if existing is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    deleted = model_delete_product(product_id)
    if not deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    return {"message": "Product deleted successfully", "product_id": product_id}
