'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getUserOrders } from '../../services/api';
import Link from 'next/link';

function OrderItems({ items }) {
  if (!items || items.length === 0) return <p style={{ fontSize: 14, color: '#666' }}>No items</p>;
  return (
    <div style={{ marginTop: 12 }}>
      <p style={{ fontWeight: 600, margin: '0 0 8px', fontSize: 14 }}>Items:</p>
      {items.map((item, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '6px 0',
            borderBottom: '1px solid #eee',
            fontSize: 14,
          }}
          onMouseEnter={undefined}
          onMouseLeave={undefined}
        >
          <span>{item.name || item.product_name || `Product #${item.product_id}`} x{item.quantity}</span>
          <span style={{ fontWeight: 600 }}>${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
}

function statusColor(status) {
  switch ((status || '').toLowerCase()) {
    case 'pending':
      return '#f57f17';
    case 'confirmed':
      return '#1565c0';
    case 'shipped':
      return '#6a1b9a';
    case 'delivered':
      return '#2e7d32';
    case 'cancelled':
      return '#c62828';
    default:
      return '#555';
  }
}

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }
    const userId = user.id || user._id || user.userId;
    if (!userId) {
      setError('User ID not found');
      setLoading(false);
      return;
    }
    getUserOrders(userId)
      .then((data) => setOrders(Array.isArray(data) ? data : data.orders || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user, authLoading]);

  const toggleExpand = (orderId) => {
    setExpanded(expanded === orderId ? null : orderId);
  };

  if (authLoading || loading) return <p>Loading orders...</p>;

  if (!user) {
    return (
      <div style={{ textAlign: 'center', padding: 60 }}>
        <h1 style={{ color: '#1a1a2e' }}>My Orders</h1>
        <p style={{ color: '#666' }}>Please log in to view your orders.</p>
        <Link
          href="/login"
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
          Login
        </Link>
      </div>
    );
  }

  if (error) return <p style={{ color: '#e94560' }}>Error: {error}</p>;

  if (orders.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: 60 }}>
        <h1 style={{ color: '#1a1a2e' }}>My Orders</h1>
        <p style={{ color: '#666' }}>You haven&apos;t placed any orders yet.</p>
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
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ margin: '0 0 24px', color: '#1a1a2e' }}>My Orders</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {orders.map((order) => {
          const orderId = order.id || order._id;
          const isExpanded = expanded === orderId;
          return (
            <div
              key={orderId}
              style={{
                background: '#fff',
                borderRadius: 10,
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                overflow: 'hidden',
              }}
            >
              <div
                onClick={() => toggleExpand(orderId)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 20px',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <p style={{ margin: '0 0 4px', fontSize: 13, color: '#888' }}>
                    Order #{orderId ? (typeof orderId === 'string' ? orderId.substring(0, 8) + '...' : orderId) : 'N/A'}
                  </p>
                  <p style={{ margin: 0, fontSize: 14, color: '#666' }}>
                    {order.created_at ? new Date(order.created_at).toLocaleDateString() : (order.date || '')}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      borderRadius: 12,
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#fff',
                      background: statusColor(order.status),
                    }}
                  >
                    {order.status || 'Pending'}
                  </span>
                  <span style={{ fontWeight: 700, fontSize: 16, color: '#1a1a2e' }}>
                    ${parseFloat(order.total || order.total_amount || 0).toFixed(2)}
                  </span>
                  <span style={{ fontSize: 12, color: '#888' }}>{isExpanded ? '▲' : '▼'}</span>
                </div>
              </div>
              {isExpanded && (
                <div style={{ padding: '0 20px 16px', borderTop: '1px solid #eee' }}>
                  <OrderItems items={order.items} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
