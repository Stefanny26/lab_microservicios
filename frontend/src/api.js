import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const catalogAPI = {
  getProducts: () => api.get('/catalog/api/products'),
  getProduct: (id) => api.get(`/catalog/api/products/${id}`),
  createProduct: (product) => api.post('/catalog/api/products', product),
  updateProduct: (id, product) => api.put(`/catalog/api/products/${id}`, product),
  deleteProduct: (id) => api.delete(`/catalog/api/products/${id}`),
};

export const inventoryAPI = {
  getStock: () => api.get('/inventory/api/stock'),
  getStockBySku: (sku) => api.get(`/inventory/api/stock/${sku}`),
  createStock: (stock) => api.post('/inventory/api/stock', stock),
  updateStock: (sku, quantity) => api.put(`/inventory/api/stock/${sku}`, quantity),
  decreaseStock: (sku, amount) => api.post(`/inventory/api/stock/${sku}/decrease?amount=${amount}`),
};

export const ordersAPI = {
  getOrders: () => api.get('/orders/api/orders'),
  getOrder: (id) => api.get(`/orders/api/orders/${id}`),
  createOrder: (order) => api.post('/orders/api/orders', order),
  updateOrderStatus: (id, status) => api.put(`/orders/api/orders/${id}/status`, JSON.stringify(status)),
  cancelOrder: (id) => api.delete(`/orders/api/orders/${id}`),
};

export const paymentsAPI = {
  getPayments: () => api.get('/payments/api/payments'),
  getPayment: (id) => api.get(`/payments/api/payments/${id}`),
  processPayment: (payment) => api.post('/payments/api/payments', payment),
  getPaymentsByOrder: (orderId) => api.get(`/payments/api/payments/by-order/${orderId}`),
};

export default api;
