import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from '@/lib/axios';
import { useAuthStore } from './useAuthStore';
import { toast } from 'react-toastify';

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      wishlist: [],
      hasHydrated: false,
      setHasHydrated: (state) => set({ hasHydrated: state }),

      fetchWishlist: async () => {
        const { user, token } = useAuthStore.getState();
        if (!user || !token) return;

        try {
          const guestIds = get()
            .wishlist.map((p) => (typeof p === 'string' ? p : p?._id))
            .filter(Boolean);

          // Merge any guest wishlist items smoothly on login
          if (guestIds.length > 0) {
            const mergeRes = await axios.post('/auth/wishlist/merge', { productIds: guestIds });
            set({ wishlist: mergeRes.data.data || [] });
            return;
          }

          const res = await axios.get('/auth/wishlist');
          set({ wishlist: res.data.data || [] });
        } catch (err) {
          console.error('Failed to sync wishlist', err.message);
        }
      },

      toggleWishlist: async (product) => {
        const productId = typeof product === 'string' ? product : product?._id;
        if (!productId) return;

        const { user, token } = useAuthStore.getState();
        if (user && token) {
          try {
            const res = await axios.post(`/auth/wishlist/${productId}`);
            set({ wishlist: res.data.data || [] });

            const isAdded = (res.data.data || []).some((p) => p?._id === productId || p === productId);
            if (isAdded) {
              toast.success('Added to wishlist');
            } else {
              toast.info('Removed from wishlist');
            }
          } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update wishlist');
          }
        } else {
          const { wishlist } = get();
          const isAdded = wishlist.some((p) => p?._id === productId || p === productId);

          if (isAdded) {
            set({ wishlist: wishlist.filter((p) => p?._id !== productId && p !== productId) });
            toast.info('Removed from wishlist');
          } else {
            const itemToAdd = typeof product === 'object' ? product : productId;
            set({ wishlist: [...wishlist, itemToAdd] });
            toast.success('Added to wishlist');
          }
        }
      },

      isInWishlist: (productId) => {
        const { wishlist } = get();
        return wishlist.some((p) => p?._id === productId || p === productId);
      },

      clearWishlist: () => set({ wishlist: [] }),
    }),
    {
      name: 'bakery-wishlist',
      version: 1,
      migrate: (persistedState) => persistedState,
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated?.(true);
      },
    }
  )
);
