'use client';

import { AuthProvider, useAuth } from '../context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';

function NavBar() {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const linkStyle = (path) => ({
    marginRight: 16,
    fontWeight: pathname === path ? 700 : 400,
    color: '#fff',
    textDecoration: 'none',
    fontSize: 15,
  });

  return (
    <nav
      style={{
        background: '#1a1a2e',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Link href="/" style={{ ...linkStyle('/'), fontSize: 20, fontWeight: 700 }}>
          ShopMicro
        </Link>
        <Link href="/products" style={linkStyle('/products')}>
          Products
        </Link>
        <Link href="/cart" style={linkStyle('/cart')}>
          Cart
        </Link>
        {user && (
          <Link href="/orders" style={linkStyle('/orders')}>
            Orders
          </Link>
        )}
      </div>
      <div>
        {loading ? null : user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ color: '#fff', fontSize: 15 }}>{user.first_name || user.name || user.email}</span>
            <button
              onClick={() => { logout(); router.push('/'); }}
              style={{
                background: 'transparent',
                border: '1px solid #fff',
                color: '#fff',
                padding: '6px 14px',
                borderRadius: 4,
                cursor: 'pointer',
                fontSize: 14,
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 8 }}>
            <Link
              href="/login"
              style={{
                color: '#fff',
                textDecoration: 'none',
                padding: '6px 14px',
                border: '1px solid #fff',
                borderRadius: 4,
                fontSize: 14,
              }}
            >
              Login
            </Link>
            <Link
              href="/register"
              style={{
                color: '#1a1a2e',
                textDecoration: 'none',
                padding: '6px 14px',
                background: '#e94560',
                borderRadius: 4,
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>ShopMicro</title>
      </head>
      <body style={{ margin: 0, fontFamily: 'Arial, Helvetica, sans-serif', background: '#f0f2f5' }}>
        <AuthProvider>
          <NavBar />
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px' }}>{children}</div>
        </AuthProvider>
      </body>
    </html>
  );
}
