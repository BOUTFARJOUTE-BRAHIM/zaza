'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { createOrder } from '../../services/api';

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [orderError, setOrderError] = useState(null);
  const [placing, setPlacing] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(stored);
  }, []);

  const updateQuantity = (id, delta) => {
    const updated = cart
      .map((item) => {
        if ((item.id) === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => (item.id) !== id);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0);

  const placeOrder = async () => {
    if (!user) {
      router.push('/login');
      return;
    }
    setOrderError(null);
    setPlacing(true);
    try {
      const orderData = {
        items: cart.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.price,
        })),
      };
      await createOrder(orderData);
      localStorage.removeItem('cart');
      setCart([]);
      router.push('/orders');
    } catch (err) {
      setOrderError(err.message);
    } finally {
      setPlacing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: 60 }}>
        <h1 style={{ color: '#1a1a2e' }}>Your Cart is Empty</h1>
        <p style={{ color: '#666' }}>Browse products and add items to your cart.</p>
        <Link
          href="/products"
          style={{
            display: 'inline-block',
            marginTop: 16,
            padding: '12px 32px',
            background: '#e94560',
            color: '#fff',
            textDecoration: 'none',
            borderRadius: 6,
            fontWeight: 600,
          }}
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ margin: '0 0 24px', color: '#1a1a2e' }}>Shopping Cart</h1>

      <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '16px 20px',
              borderBottom: '1px solid #eee',
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                background: '#e8e8e8',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                color: '#888',
                flexShrink: 0,
              }}
            >
              {item.image_url ? (
                <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 6 }} />
              ) : (
                'No img'
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: '0 0 4px', fontWeight: 600, fontSize: 15 }}>{item.name}</p>
              <p style={{ margin: 0, fontSize: 14, color: '#e94560', fontWeight: 700 }}>
                ${parseFloat(item.price).toFixed(2)}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                onClick={() => updateQuantity(item.id, -1)}
                style={{
                  width: 32,
                  height: 32,
                  border: '1px solid #ccc',
                  borderRadius: 6,
                  background: '#fff',
                  cursor: 'pointer',
                  fontSize: 18,
                  lineHeight: 1,
                }}
              >
                &minus;
              </button>
              <span style={{ minWidth: 24, textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, 1)}
                style={{
                  width: 32,
                  height: 32,
                  border: '1px solid #ccc',
                  borderRadius: 6,
                  background: '#fff',
                  cursor: 'pointer',
                  fontSize: 18,
                  lineHeight: 1,
                }}
              >
                +
              </button>
            </div>
            <p style={{ margin: 0, fontWeight: 700, fontSize: 15, minWidth: 80, textAlign: 'right' }}>
              ${(parseFloat(item.price) * item.quantity).toFixed(2)}
            </p>
            <button
              onClick={() => removeItem(item.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#c62828',
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 600,
                padding: 4,
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 20,
          background: '#fff',
          borderRadius: 10,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          padding: 24,
          textAlign: 'right',
        }}
      >
        <p style={{ fontSize: 24, fontWeight: 700, margin: '0 0 16px', color: '#1a1a2e' }}>
          Total: ${total.toFixed(2)}
        </p>
        {orderError && (
          <p style={{ color: '#e94560', fontSize: 14, margin: '0 0 12px' }}>{orderError}</p>
        )}
        <button
          onClick={placeOrder}
          disabled={placing}
          style={{
            padding: '14px 48px',
            background: placing ? '#ccc' : '#e94560',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            fontSize: 16,
            fontWeight: 600,
            cursor: placing ? 'not-allowed' : 'pointer',
          }}
        >
          {placing ? 'Placing Order...' : 'Place Order'}
        </button>
      </div>
    </div>
  );
}
