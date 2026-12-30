import axios from 'axios';

const envApiUrl = process.env.NEXT_PUBLIC_API_URL;
const resolvedApiUrl = envApiUrl
  ? envApiUrl.replace(/\/+$/, '')
  : 'http://localhost:5000/api';

const baseURL = resolvedApiUrl.endsWith('/api')
  ? `${resolvedApiUrl}/`
  : `${resolvedApiUrl}/api/`;

const instance = axios.create({
  baseURL,
  timeout: 20000,
});

const PUBLIC_AUTH_PATHS = [
  'auth/login',
  'auth/register',
  'auth/google',
  'auth/forgotpassword',
  'auth/resetpassword',
];

const isPublicAuthPath = (url = '') => {
  const normalized = String(url).replace(/^\/+/, '');
  return PUBLIC_AUTH_PATHS.some((p) => normalized.startsWith(p));
};

// Request interceptor
instance.interceptors.request.use(
  (config) => {
    if (config.url && config.url.startsWith('/')) {
      config.url = config.url.substring(1);
    }

    if (typeof window !== 'undefined' && !isPublicAuthPath(config.url)) {
      try {
        const authData = localStorage.getItem('auth-storage');
        if (authData) {
          const parsed = JSON.parse(authData);
          const token = parsed?.state?.token;
          if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
      } catch {
        localStorage.removeItem('auth-storage');
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401 && typeof window !== 'undefined') {
      const requestUrl = error.config?.url || '';
      if (!isPublicAuthPath(requestUrl)) {
        const currentPath = window.location.pathname;
        const isProtectedRoute =
          currentPath.startsWith('/customer') ||
          currentPath.startsWith('/admin') ||
          currentPath.startsWith('/management') ||
          currentPath.startsWith('/checkout');

        localStorage.removeItem('auth-storage');

        if (isProtectedRoute && currentPath !== '/login') {
          const returnTo = encodeURIComponent(currentPath + window.location.search);
          window.location.href = `/login?redirect=${returnTo}`;
        }
      }
    }
    return Promise.reject(error);
  }
);

export default instance;
