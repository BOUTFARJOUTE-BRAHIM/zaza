'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getProducts, getCategories } from '../../services/api';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categoryId, setCategoryId] = useState('');
  const [search, setSearch] = useState('');

  const fetchProducts = () => {
    setLoading(true);
    setError(null);
    const params = {};
    if (categoryId) params.category_id = categoryId;
    if (search) params.search = search;
    getProducts(params)
      .then((data) => setProducts(Array.isArray(data) ? data : data.products || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getCategories()
      .then((data) => setCategories(Array.isArray(data) ? data : data.categories || []))
      .catch(() => {});
    fetchProducts();
  }, []);

  const handleFilter = () => fetchProducts();

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') fetchProducts();
  };

  return (
    <div>
      <h1 style={{ margin: '0 0 20px', color: '#1a1a2e' }}>Products</h1>

      <div
        style={{
          display: 'flex',
          gap: 12,
          marginBottom: 24,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{
            padding: '10px 14px',
            border: '1px solid #ccc',
            borderRadius: 6,
            fontSize: 15,
            flex: 1,
            minWidth: 200,
          }}
        />
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          style={{
            padding: '10px 14px',
            border: '1px solid #ccc',
            borderRadius: 6,
            fontSize: 15,
            minWidth: 160,
          }}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id || c._id} value={c.id || c._id}>
              {c.name}
            </option>
          ))}
        </select>
        <button
          onClick={handleFilter}
          style={{
            padding: '10px 24px',
            background: '#1a1a2e',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            fontSize: 15,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Filter
        </button>
      </div>

      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: '#e94560' }}>Error: {error}</p>}

      {!loading && !error && products.length === 0 && (
        <p style={{ color: '#666', textAlign: 'center', padding: 40 }}>No products found.</p>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: 20,
        }}
      >
        {products.map((p) => (
          <Link
            key={p.id || p._id}
            href={`/products/${p.id || p._id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div
              style={{
                background: '#fff',
                borderRadius: 10,
                overflow: 'hidden',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                transition: 'transform 0.15s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <div
                style={{
                  height: 180,
                  background: '#e8e8e8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  color: '#888',
                }}
              >
                {p.image_url ? (
                  <img src={p.image_url} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  'No Image'
                )}
              </div>
              <div style={{ padding: 16 }}>
                <h3 style={{ margin: '0 0 8px', fontSize: 17 }}>{p.name}</h3>
                <p style={{ margin: '0 0 4px', fontSize: 20, fontWeight: 700, color: '#e94560' }}>
                  ${parseFloat(p.price).toFixed(2)}
                </p>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '3px 10px',
                    borderRadius: 12,
                    fontSize: 12,
                    fontWeight: 600,
                    color: p.stock > 0 ? '#fff' : '#fff',
                    background: p.stock > 0 ? '#2e7d32' : '#c62828',
                  }}
                >
                  {p.stock > 0 ? `In Stock (${p.stock})` : 'Out of Stock'}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
