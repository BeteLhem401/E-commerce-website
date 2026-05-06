import axios from 'axios';
import { API_URL, CONFIG } from '../config';

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(CONFIG.AUTH_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Global Error Handling & Token Refresh Simulation
apiClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // Handle Token Expiry / Logout logic here
      // e.g., trigger a global event or clear storage
      localStorage.removeItem(CONFIG.AUTH_TOKEN_KEY);
      localStorage.removeItem(CONFIG.USER_INFO_KEY);
      window.location.href = '/login';
    }

    return Promise.reject(error?.response?.data || { message: 'Network Error' });
  }
);

export default apiClient;
