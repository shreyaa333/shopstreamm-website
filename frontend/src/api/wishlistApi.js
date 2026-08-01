import api from './axios';

export const getWishlist = () => api.get('/wishlist').then((r) => r.data);
export const toggleWishlist = (productId) => api.post(`/wishlist/${productId}`).then((r) => r.data);
