'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getProducts } from '../services/api';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(Array.isArray(data) ? data : data.products || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div
        style={{
          textAlign: 'center',
          padding: '60px 20px 40px',
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          borderRadius: 12,
          marginBottom: 32,
          color: '#fff',
        }}
      >
        <h1 style={{ fontSize: 42, margin: '0 0 12px' }}>Welcome to ShopMicro</h1>
        <p style={{ fontSize: 18, opacity: 0.85, margin: 0 }}>
          Discover amazing products at great prices
        </p>
      </div>

      <h2 style={{ margin: '0 0 20px', color: '#1a1a2e' }}>Featured Products</h2>

      {loading && <p>Loading products...</p>}
      {error && <p style={{ color: '#e94560' }}>Error: {error}</p>}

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
                <p style={{ margin: 0, fontSize: 13, color: p.stock > 0 ? '#2e7d32' : '#c62828' }}>
                  {p.stock > 0 ? `In Stock (${p.stock})` : 'Out of Stock'}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
