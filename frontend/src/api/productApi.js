import api from './axios';

export const getProducts = (params) => api.get('/products', { params }).then((r) => r.data);
export const getFeaturedProducts = () => api.get('/products/featured').then((r) => r.data);
export const getProductById = (id) => api.get(`/products/${id}`).then((r) => r.data);
export const createProduct = (formData) =>
  api.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data);
export const updateProduct = (id, formData) =>
  api.put(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`).then((r) => r.data);
export const addReview = (id, data) => api.post(`/products/${id}/reviews`, data).then((r) => r.data);
