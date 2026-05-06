import apiClient from '../api/client';

class OrderService {
  async createOrder(orderData) {
    return await apiClient.post('/orders', orderData);
  }

  async getMyOrders() {
    return await apiClient.get('/orders/my-orders');
  }

  async getOrderById(id) {
    return await apiClient.get(`/orders/${id}`);
  }
}

export default new OrderService();
