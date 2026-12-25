import axios from 'axios';

/**
 * Central Axios Instance for PhishGuard Frontend
 * Configured with baseURL from environment variable VITE_API_URL
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

/**
 * Request Interceptor:
 * Automatically attaches JWT Bearer token from localStorage to every outgoing request
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('phishguard_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor:
 * Global error handler (e.g. handling token expiration)
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If token is invalid or expired (401), clear local storage if on a protected route
    if (error.response && error.response.status === 401) {
      const isAuthRoute =
        window.location.pathname.includes('/login') ||
        window.location.pathname.includes('/register');
      
      if (!isAuthRoute && localStorage.getItem('phishguard_token')) {
        localStorage.removeItem('phishguard_token');
        localStorage.removeItem('phishguard_user');
        window.location.href = '/login?session_expired=true';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
