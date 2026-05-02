import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Categories
export const categoryService = {
  getAll: () => apiClient.get('/categories/'),
  getById: (id) => apiClient.get(`/categories/${id}/`),
};

// Products
export const productService = {
  getAll: (params) => apiClient.get('/products/', { params }),
  getById: (id) => apiClient.get(`/products/${id}/`),
  search: (query) => apiClient.get('/products/', { params: { search: query } }),
  filter: (filters) => apiClient.get('/products/', { params: filters }),
  getOnSale: () => apiClient.get('/products/on_sale/'),
  create: (data) => apiClient.post('/products/', data),
  update: (id, data) => apiClient.put(`/products/${id}/`, data),
  delete: (id) => apiClient.delete(`/products/${id}/`),
};

// Reviews
export const reviewService = {
  getAll: (params) => apiClient.get('/reviews/', { params }),
  getById: (id) => apiClient.get(`/reviews/${id}/`),
  getProductReviews: (productId) => apiClient.get(`/products/${productId}/reviews/`),
  addProductReview: (productId, data) => apiClient.post(`/products/${productId}/add_review/`, data),
  create: (data) => apiClient.post('/reviews/', data),
  update: (id, data) => apiClient.put(`/reviews/${id}/`, data),
  delete: (id) => apiClient.delete(`/reviews/${id}/`),
};

// Cart
export const cartService = {
  getCart: () => apiClient.get('/cart/'),
  addItem: (data) => apiClient.post('/cart/', data),
  updateItem: (data) => apiClient.post('/cart/update/', data),
  removeItem: (data) => apiClient.post('/cart/remove/', data),
  clearCart: () => apiClient.post('/cart/clear/'),
};

// Orders
export const orderService = {
  getAll: (params) => apiClient.get('/orders/', { params }),
  getById: (id) => apiClient.get(`/orders/${id}/`),
  create: (data) => apiClient.post('/orders/', data),
  cancel: (id) => apiClient.post(`/orders/${id}/cancel_order/`),
  markShipped: (id, data) => apiClient.post(`/orders/${id}/mark_shipped/`, data),
  markDelivered: (id) => apiClient.post(`/orders/${id}/mark_delivered/`),
};

// Wishlist
export const wishlistService = {
  getAll: () => apiClient.get('/wishlist/'),
  addItem: (data) => apiClient.post('/wishlist/', data),
  removeItem: (data) => apiClient.post('/wishlist/remove/', data),
  moveToCart: (data) => apiClient.post('/wishlist/move-to-cart/', data),
};

export default apiClient;
