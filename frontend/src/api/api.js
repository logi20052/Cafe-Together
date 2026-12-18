import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

if (!API_BASE_URL) {
  console.warn('VITE_API_URL is not set. API calls will fail in production. Set VITE_API_URL to your backend URL (e.g., https://your-backend.vercel.app)');
}

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

// Fetch all products
export const fetchProducts = async () => {
  try {
    const response = await api.get('/products');
    return response.data;
  } catch (error) {
    const { products } = await import('../data/products.js');
    return products;
  }
};

// Fetch one product
export const fetchProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    const { products } = await import('../data/products.js');
    return products.find((p) => p._id === id);
  }
};

// Fetch customer orders
export const fetchMyOrders = async () => {
  const response = await api.get('/orders/my-orders');
  return response.data;
};

// Fetch order by ID
export const fetchOrderById = async (orderId) => {
  const response = await api.get(`/orders/${orderId}`);
  return response.data;
};

// Place an order
export const placeOrder = async (orderData) => {
  const response = await api.post('/orders', orderData);
  return response.data;
};

// Create Stripe Checkout Session
export const createCheckoutSession = async (orderId) => {
  const response = await api.post('/orders/create-checkout-session', { orderId });
  return response.data;
};

// Verify Stripe Checkout Session
export const verifyCheckoutSession = async (sessionId) => {
  const response = await api.post('/orders/verify-checkout-session', { sessionId });
  return response.data;
};

// Update order payment status
export const updateOrderPayment = async (orderId, paymentData) => {
  const response = await api.put(`/orders/${orderId}/payment`, paymentData);
  return response.data;
};

// Submit contact form
export const submitContact = async (formData) => {
  const response = await api.post('/contact/submit', formData);
  return response.data;
};

export default api;