'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getProduct } from '../../../services/api';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!id) return;
    getProduct(id)
      .then((data) => setProduct(data.product || data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const addToCart = () => {
    const item = {
      id: product.id || product._id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
      quantity: 1,
    };
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find((c) => (c.id === item.id));
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push(item);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <p>Loading product...</p>;
  if (error) return <p style={{ color: '#e94560' }}>Error: {error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div>
      <Link href="/products" style={{ color: '#1a1a2e', textDecoration: 'none', fontSize: 14, display: 'inline-block', marginBottom: 20 }}>
        &larr; Back to Products
      </Link>

      <div
        style={{
          display: 'flex',
          gap: 40,
          flexWrap: 'wrap',
          background: '#fff',
          borderRadius: 10,
          padding: 32,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        }}
      >
        <div
          style={{
            flex: '0 0 320px',
            height: 320,
            background: '#e8e8e8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            fontSize: 16,
            color: '#888',
          }}
        >
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }} />
          ) : (
            'No Image Available'
          )}
        </div>

        <div style={{ flex: 1, minWidth: 280 }}>
          <h1 style={{ margin: '0 0 12px', fontSize: 28, color: '#1a1a2e' }}>{product.name}</h1>
          {product.category && (
            <p style={{ margin: '0 0 12px', fontSize: 14, color: '#888' }}>Category: {product.category.name || product.category}</p>
          )}
          <p style={{ fontSize: 32, fontWeight: 700, color: '#e94560', margin: '0 0 16px' }}>
            ${parseFloat(product.price).toFixed(2)}
          </p>
          <p
            style={{
              margin: '0 0 20px',
              fontSize: 14,
              color: product.stock > 0 ? '#2e7d32' : '#c62828',
              fontWeight: 600,
            }}
          >
            {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
          </p>
          <p style={{ margin: '0 0 24px', fontSize: 15, lineHeight: 1.6, color: '#555' }}>
            {product.description || 'No description available.'}
          </p>

          <button
            onClick={addToCart}
            disabled={product.stock < 1}
            style={{
              padding: '14px 40px',
              background: product.stock < 1 ? '#ccc' : '#e94560',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              fontSize: 16,
              fontWeight: 600,
              cursor: product.stock < 1 ? 'not-allowed' : 'pointer',
              transition: 'background 0.2s',
            }}
          >
            {product.stock < 1 ? 'Out of Stock' : 'Add to Cart'}
          </button>

          {added && (
            <p style={{ color: '#2e7d32', fontWeight: 600, marginTop: 12 }}>
              Added to cart!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
