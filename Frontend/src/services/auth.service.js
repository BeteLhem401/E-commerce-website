import apiClient from '../api/client';

class AuthService {
  async register(userData) {
    return await apiClient.post('/auth/register', userData);
  }

  async login(credentials) {
    return await apiClient.post('/auth/login', credentials);
  }

  async getMe() {
    return await apiClient.get('/auth/me');
  }
}

export default new AuthService();
