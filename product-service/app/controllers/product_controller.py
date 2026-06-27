from fastapi import HTTPException, status

from app.schemas.product import CategoryCreate, ProductCreate, ProductUpdate
from app.services.product_service import (
    create_category as service_create_category,
    get_categories as service_get_categories,
    create_product as service_create_product,
    get_products as service_get_products,
    get_product as service_get_product,
    update_product as service_update_product,
    delete_product as service_delete_product,
)


def create_category_handler(data: CategoryCreate):
    try:
        category = service_create_category(data)
        return {"status": "success", "data": category}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))


def get_categories_handler():
    try:
        categories = service_get_categories()
        return {"status": "success", "data": categories}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))


def create_product_handler(data: ProductCreate):
    try:
        product = service_create_product(data)
        return {"status": "success", "data": product}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))


def get_products_handler(
    category_id: str = None,
    search: str = None,
    min_price: float = None,
    max_price: float = None,
):
    try:
        products = service_get_products(
            category_id=category_id,
            search=search,
            min_price=min_price,
            max_price=max_price,
        )
        return {"status": "success", "data": products}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))


def get_product_handler(product_id: str):
    try:
        product = service_get_product(product_id)
        return {"status": "success", "data": product}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))


def update_product_handler(product_id: str, data: ProductUpdate):
    try:
        product = service_update_product(product_id, data)
        return {"status": "success", "data": product}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))


def delete_product_handler(product_id: str):
    try:
        result = service_delete_product(product_id)
        return {"status": "success", "data": result}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
