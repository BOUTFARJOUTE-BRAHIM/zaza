'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';

export default function RegisterPage() {
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirm_password: '',
  });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (form.password !== form.confirm_password) {
      setError('Passwords do not match');
      return;
    }
    setSubmitting(true);
    try {
      await register({
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email,
        password: form.password,
      });
      router.push('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    border: '1px solid #ccc',
    borderRadius: 6,
    fontSize: 15,
    boxSizing: 'border-box',
  };
  const labelStyle = { display: 'block', marginBottom: 4, fontSize: 14, fontWeight: 600, color: '#333' };
  const fieldStyle = { marginBottom: 14 };

  return (
    <div style={{ maxWidth: 420, margin: '40px auto', background: '#fff', padding: 32, borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
      <h1 style={{ margin: '0 0 24px', textAlign: 'center', color: '#1a1a2e' }}>Register</h1>
      {error && (
        <p style={{ color: '#e94560', background: '#ffe8e8', padding: '10px 14px', borderRadius: 6, margin: '0 0 16px', fontSize: 14 }}>
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ ...fieldStyle, flex: 1 }}>
            <label style={labelStyle}>First Name</label>
            <input name="first_name" value={form.first_name} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={{ ...fieldStyle, flex: 1 }}>
            <label style={labelStyle}>Last Name</label>
            <input name="last_name" value={form.last_name} onChange={handleChange} required style={inputStyle} />
          </div>
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required style={inputStyle} />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Password</label>
          <input type="password" name="password" value={form.password} onChange={handleChange} required minLength={6} style={inputStyle} />
        </div>
        <div style={fieldStyle}>
          <label style={labelStyle}>Confirm Password</label>
          <input type="password" name="confirm_password" value={form.confirm_password} onChange={handleChange} required minLength={6} style={inputStyle} />
        </div>
        <button
          type="submit"
          disabled={submitting}
          style={{
            width: '100%',
            padding: 12,
            background: '#e94560',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            fontSize: 16,
            fontWeight: 600,
            cursor: submitting ? 'not-allowed' : 'pointer',
            opacity: submitting ? 0.7 : 1,
            marginTop: 6,
          }}
        >
          {submitting ? 'Creating account...' : 'Register'}
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#666' }}>
        Already have an account?{' '}
        <Link href="/login" style={{ color: '#e94560', fontWeight: 600 }}>
          Login
        </Link>
      </p>
    </div>
  );
}
