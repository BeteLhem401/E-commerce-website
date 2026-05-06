export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const CONFIG = {
  TIMEOUT: 10000,
  RETRY_COUNT: 3,
  AUTH_TOKEN_KEY: 'ecommerce_auth_token',
  USER_INFO_KEY: 'ecommerce_user_info',
};
