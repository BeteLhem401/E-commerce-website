import apiClient from '../api/client';

class CartService {
  async getCart() {
    return await apiClient.get('/cart');
  }

  async addToCart(productId, quantity) {
    return await apiClient.post('/cart/items', { productId, quantity });
  }

  async removeFromCart(productId) {
    return await apiClient.delete(`/cart/items/${productId}`);
  }

  async clearCart() {
    return await apiClient.delete('/cart');
  }
}

export default new CartService();
