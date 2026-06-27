from typing import Optional

from app.config.database import get_connection


def create_category(name: str, description: Optional[str] = None) -> dict:
    conn = None
    try:
        conn = get_connection()
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO categories (name, description) VALUES (%s, %s) RETURNING id, name, description, created_at",
                (name, description),
            )
            row = cur.fetchone()
            return {
                "id": str(row[0]),
                "name": row[1],
                "description": row[2],
                "created_at": row[3].isoformat() if row[3] else None,
            }
    except Exception as e:
        raise e
    finally:
        if conn:
            conn.close()


def get_all_categories() -> list[dict]:
    conn = None
    try:
        conn = get_connection()
        with conn.cursor() as cur:
            cur.execute("SELECT id, name, description, created_at FROM categories ORDER BY created_at DESC")
            rows = cur.fetchall()
            return [
                {
                    "id": str(row[0]),
                    "name": row[1],
                    "description": row[2],
                    "created_at": row[3].isoformat() if row[3] else None,
                }
                for row in rows
            ]
    except Exception as e:
        raise e
    finally:
        if conn:
            conn.close()


def get_category_by_id(category_id: str) -> Optional[dict]:
    conn = None
    try:
        conn = get_connection()
        with conn.cursor() as cur:
            cur.execute(
                "SELECT id, name, description, created_at FROM categories WHERE id = %s",
                (category_id,),
            )
            row = cur.fetchone()
            if row is None:
                return None
            return {
                "id": str(row[0]),
                "name": row[1],
                "description": row[2],
                "created_at": row[3].isoformat() if row[3] else None,
            }
    except Exception as e:
        raise e
    finally:
        if conn:
            conn.close()


def create_product(
    name: str,
    description: Optional[str],
    price: float,
    stock: int,
    category_id: str,
    image_url: Optional[str] = None,
) -> dict:
    conn = None
    try:
        conn = get_connection()
        with conn.cursor() as cur:
            cur.execute(
                """INSERT INTO products (name, description, price, stock, category_id, image_url)
                   VALUES (%s, %s, %s, %s, %s, %s)
                   RETURNING id, name, description, price, stock, category_id, image_url, created_at, updated_at""",
                (name, description, price, stock, category_id, image_url),
            )
            row = cur.fetchone()
            return {
                "id": str(row[0]),
                "name": row[1],
                "description": row[2],
                "price": float(row[3]),
                "stock": row[4],
                "category_id": str(row[5]),
                "image_url": row[6],
                "created_at": row[7].isoformat() if row[7] else None,
                "updated_at": row[8].isoformat() if row[8] else None,
            }
    except Exception as e:
        raise e
    finally:
        if conn:
            conn.close()


def get_all_products(
    category_id: Optional[str] = None,
    search: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
) -> list[dict]:
    conn = None
    try:
        conn = get_connection()
        with conn.cursor() as cur:
            query = """SELECT p.id, p.name, p.description, p.price, p.stock,
                              p.category_id, c.name AS category_name,
                              p.image_url, p.created_at, p.updated_at
                       FROM products p
                       LEFT JOIN categories c ON p.category_id = c.id
                       WHERE 1=1"""
            params = []

            if category_id:
                query += " AND p.category_id = %s"
                params.append(category_id)
            if search:
                query += " AND (p.name ILIKE %s OR p.description ILIKE %s)"
                params.append(f"%{search}%")
                params.append(f"%{search}%")
            if min_price is not None:
                query += " AND p.price >= %s"
                params.append(min_price)
            if max_price is not None:
                query += " AND p.price <= %s"
                params.append(max_price)

            query += " ORDER BY p.created_at DESC"

            cur.execute(query, params)
            rows = cur.fetchall()
            return [
                {
                    "id": str(row[0]),
                    "name": row[1],
                    "description": row[2],
                    "price": float(row[3]),
                    "stock": row[4],
                    "category_id": str(row[5]),
                    "category_name": row[6],
                    "image_url": row[7],
                    "created_at": row[8].isoformat() if row[8] else None,
                    "updated_at": row[9].isoformat() if row[9] else None,
                }
                for row in rows
            ]
    except Exception as e:
        raise e
    finally:
        if conn:
            conn.close()


def get_product_by_id(product_id: str) -> Optional[dict]:
    conn = None
    try:
        conn = get_connection()
        with conn.cursor() as cur:
            cur.execute(
                """SELECT p.id, p.name, p.description, p.price, p.stock,
                          p.category_id, c.name AS category_name,
                          p.image_url, p.created_at, p.updated_at
                   FROM products p
                   LEFT JOIN categories c ON p.category_id = c.id
                   WHERE p.id = %s""",
                (product_id,),
            )
            row = cur.fetchone()
            if row is None:
                return None
            return {
                "id": str(row[0]),
                "name": row[1],
                "description": row[2],
                "price": float(row[3]),
                "stock": row[4],
                "category_id": str(row[5]),
                "category_name": row[6],
                "image_url": row[7],
                "created_at": row[8].isoformat() if row[8] else None,
                "updated_at": row[9].isoformat() if row[9] else None,
            }
    except Exception as e:
        raise e
    finally:
        if conn:
            conn.close()


def update_product(product_id: str, fields: dict) -> Optional[dict]:
    if not fields:
        return get_product_by_id(product_id)

    set_parts = []
    params = []
    for key, value in fields.items():
        if value is not None:
            set_parts.append(f"{key} = %s")
            params.append(value)

    if not set_parts:
        return get_product_by_id(product_id)

    set_parts.append("updated_at = NOW()")
    query = f"UPDATE products SET {', '.join(set_parts)} WHERE id = %s"
    params.append(product_id)

    conn = None
    try:
        conn = get_connection()
        with conn.cursor() as cur:
            cur.execute(query, params)
            if cur.rowcount == 0:
                return None
        return get_product_by_id(product_id)
    except Exception as e:
        raise e
    finally:
        if conn:
            conn.close()


def delete_product(product_id: str) -> bool:
    conn = None
    try:
        conn = get_connection()
        with conn.cursor() as cur:
            cur.execute("DELETE FROM products WHERE id = %s", (product_id,))
            return cur.rowcount > 0
    except Exception as e:
        raise e
    finally:
        if conn:
            conn.close()


def update_stock(product_id: str, quantity: int) -> Optional[dict]:
    conn = None
    try:
        conn = get_connection()
        with conn.cursor() as cur:
            cur.execute(
                "UPDATE products SET stock = stock - %s, updated_at = NOW() WHERE id = %s AND stock >= %s",
                (quantity, product_id, quantity),
            )
            if cur.rowcount == 0:
                return None
        return get_product_by_id(product_id)
    except Exception as e:
        raise e
    finally:
        if conn:
            conn.close()
