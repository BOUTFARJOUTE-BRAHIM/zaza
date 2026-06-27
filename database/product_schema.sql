-- Product Service Schema (product_db)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    category_id UUID REFERENCES categories(id),
    image_url VARCHAR(500),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO categories (name, description) VALUES
    ('Electronics', 'Electronic devices and accessories'),
    ('Clothing', 'Apparel and fashion items'),
    ('Books', 'Physical and digital books'),
    ('Home & Garden', 'Home improvement and garden supplies')
ON CONFLICT (name) DO NOTHING;

WITH cat AS (SELECT id, name FROM categories)
INSERT INTO products (name, description, price, stock, category_id) VALUES
    ('Laptop', 'High-performance laptop with 16GB RAM', 999.99, 25, (SELECT id FROM cat WHERE name = 'Electronics')),
    ('Smartphone', 'Latest model smartphone with 128GB storage', 699.99, 50, (SELECT id FROM cat WHERE name = 'Electronics')),
    ('Wireless Headphones', 'Noise-cancelling Bluetooth headphones', 149.99, 100, (SELECT id FROM cat WHERE name = 'Electronics')),
    ('T-Shirt', 'Cotton crew neck t-shirt', 19.99, 200, (SELECT id FROM cat WHERE name = 'Clothing')),
    ('Jeans', 'Slim-fit denim jeans', 49.99, 150, (SELECT id FROM cat WHERE name = 'Clothing')),
    ('Winter Jacket', 'Insulated waterproof jacket', 89.99, 75, (SELECT id FROM cat WHERE name = 'Clothing')),
    ('Programming Guide', 'Comprehensive guide to modern programming', 39.99, 300, (SELECT id FROM cat WHERE name = 'Books')),
    ('Cookbook', 'World cuisine recipe collection', 24.99, 180, (SELECT id FROM cat WHERE name = 'Books')),
    ('Garden Shovel', 'Ergonomic steel garden shovel', 29.99, 90, (SELECT id FROM cat WHERE name = 'Home & Garden')),
    ('Indoor Plant Pot', 'Ceramic plant pot with drainage', 14.99, 120, (SELECT id FROM cat WHERE name = 'Home & Garden'));
