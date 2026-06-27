from fastapi import APIRouter, Query

from app.schemas.product import CategoryCreate, ProductCreate, ProductUpdate
from app.controllers.product_controller import (
    create_category_handler,
    get_categories_handler,
    create_product_handler,
    get_products_handler,
    get_product_handler,
    update_product_handler,
    delete_product_handler,
)

router = APIRouter()


@router.post("/api/categories")
def create_category(data: CategoryCreate):
    return create_category_handler(data)


@router.get("/api/categories")
def get_categories():
    return get_categories_handler()


@router.get("/api/products")
def get_products(
    category_id: str = Query(None, description="Filter by category ID"),
    search: str = Query(None, description="Search term for name or description"),
    min_price: float = Query(None, description="Minimum price filter"),
    max_price: float = Query(None, description="Maximum price filter"),
):
    return get_products_handler(
        category_id=category_id,
        search=search,
        min_price=min_price,
        max_price=max_price,
    )


@router.post("/api/products")
def create_product(data: ProductCreate):
    return create_product_handler(data)


@router.get("/api/products/{product_id}")
def get_product(product_id: str):
    return get_product_handler(product_id)


@router.put("/api/products/{product_id}")
def update_product(product_id: str, data: ProductUpdate):
    return update_product_handler(product_id, data)


@router.delete("/api/products/{product_id}")
def delete_product(product_id: str):
    return delete_product_handler(product_id)
