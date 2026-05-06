import apiClient from '../api/client';

class ProductService {
  async getAllProducts(params = {}) {
    return await apiClient.get('/products', { params });
  }

  async getProductById(id) {
    return await apiClient.get(`/products/${id}`);
  }
}

export default new ProductService();
