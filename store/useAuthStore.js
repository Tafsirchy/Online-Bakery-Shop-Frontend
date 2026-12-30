import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from '@/lib/axios';

const decodeJwtPayload = (token) => {
  const part = token.split('.')[1];
  if (!part) return null;
  // Convert base64url to standard base64
  const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
  return JSON.parse(atob(padded));
};

const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const payload = decodeJwtPayload(token);
    if (!payload?.exp) return false;
    return payload.exp <= Math.floor(Date.now() / 1000);
  } catch {
    return true;
  }
};

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      hasHydrated: false,
      error: null,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await axios.post('/auth/register', userData);
          set({ user: response.data.user, token: response.data.token, isLoading: false });
          return response.data;
        } catch (err) {
          set({ error: err.response?.data?.message || 'Registration failed', isLoading: false });
          throw err;
        }
      },

      login: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const response = await axios.post('/auth/login', userData);
          set({ user: response.data.user, token: response.data.token, isLoading: false });
          return response.data;
        } catch (err) {
          set({ error: err.response?.data?.message || 'Login failed', isLoading: false });
          throw err;
        }
      },

      checkAuth: async () => {
        const { token } = get();
        if (!token) {
          set({ user: null, isLoading: false });
          return null;
        }

        if (isTokenExpired(token)) {
          set({ user: null, token: null, isLoading: false, error: null });
          return null;
        }

        set({ isLoading: true, error: null });
        try {
          const response = await axios.get('/auth/me');
          const currentUser = response.data.user || response.data.data || null;
          set({ user: currentUser, isLoading: false });
          return currentUser;
        } catch (err) {
          const status = err.response?.status;
          // Only clear session on explicit unauthorized response, never on transient network errors
          if (status === 401 || status === 403) {
            set({ user: null, token: null, isLoading: false, error: null });
            return null;
          }
          set({ isLoading: false });
          return get().user;
        }
      },

      logout: () => {
        set({ user: null, token: null, error: null });
        if (typeof window !== 'undefined') {
          localStorage.removeItem('appliedCoupon');
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      version: 1,
      migrate: (persistedState) => persistedState,
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated?.(true);
      },
    }
  )
);
