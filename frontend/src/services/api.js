const AUTH_URL = 'http://localhost:3001/api/auth';
const PRODUCT_URL = 'http://localhost:3002/api';
const ORDER_URL = 'http://localhost:3003/api/orders';

function getToken() {
  if (typeof window !== 'undefined') return localStorage.getItem('token');
  return null;
}

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    const message = data.message || data.error || 'Something went wrong';
    throw new Error(message);
  }
  return data;
}

// Auth
export async function registerUser(data) {
  const res = await fetch(`${AUTH_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function loginUser(data) {
  const res = await fetch(`${AUTH_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function getProfile() {
  const res = await fetch(`${AUTH_URL}/profile`, {
    headers: { ...authHeaders() },
  });
  return handleResponse(res);
}

export async function updateProfile(data) {
  const res = await fetch(`${AUTH_URL}/profile`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

// Products
export async function getCategories() {
  const res = await fetch(`${PRODUCT_URL}/categories`);
  return handleResponse(res);
}

export async function getProducts(params = {}) {
  const query = new URLSearchParams();
  if (params.category_id) query.set('category_id', params.category_id);
  if (params.search) query.set('search', params.search);
  if (params.min_price) query.set('min_price', params.min_price);
  if (params.max_price) query.set('max_price', params.max_price);
  const qs = query.toString();
  const url = `${PRODUCT_URL}/products${qs ? '?' + qs : ''}`;
  const res = await fetch(url);
  return handleResponse(res);
}

export async function getProduct(id) {
  const res = await fetch(`${PRODUCT_URL}/products/${id}`);
  return handleResponse(res);
}

// Orders
export async function createOrder(data) {
  const res = await fetch(`${ORDER_URL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
    },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function getUserOrders(userId) {
  const res = await fetch(`${ORDER_URL}/user/${userId}`, {
    headers: { ...authHeaders() },
  });
  return handleResponse(res);
}

export async function getOrderById(orderId) {
  const res = await fetch(`${ORDER_URL}/${orderId}`, {
    headers: { ...authHeaders() },
  });
  return handleResponse(res);
}
