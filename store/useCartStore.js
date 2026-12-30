import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const isValidObjectId = (value) => /^[a-fA-F0-9]{24}$/.test(String(value || ''));

const sanitizeCartItems = (items = []) => {
  return items
    .map((item) => ({
      productId: String(item?.productId || '').trim(),
      name: item?.name || 'Bakery Item',
      price: Number(item?.price || 0),
      image: item?.image || '',
      stock: item?.stock !== undefined ? Number(item.stock) : undefined,
      quantity: Math.max(1, Math.floor(Number(item?.quantity || 1))),
    }))
    .filter((item) => isValidObjectId(item.productId) && Number.isFinite(item.price) && item.price > 0);
};

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      appliedCoupon: null,

      setAppliedCoupon: (code) => {
        const clean = code ? String(code).trim().toUpperCase() : null;
        set({ appliedCoupon: clean });
        if (typeof window !== 'undefined') {
          if (clean) localStorage.setItem('appliedCoupon', clean);
          else localStorage.removeItem('appliedCoupon');
        }
      },
      clearAppliedCoupon: () => {
        set({ appliedCoupon: null });
        if (typeof window !== 'undefined') {
          localStorage.removeItem('appliedCoupon');
        }
      },

      addToCart: (product, quantity = 1) => {
        const productId = String(product?._id || product?.id || '').trim();
        if (!isValidObjectId(productId)) return false;

        const maxStock = product?.stock !== undefined ? Math.max(0, Number(product.stock)) : Infinity;
        if (maxStock <= 0) return false;

        const safeQuantity = Math.max(1, Math.floor(Number(quantity || 1)));
        const unitPrice = Number(product?.discountPrice > 0 ? product.discountPrice : product?.price || 0);
        if (!Number.isFinite(unitPrice) || unitPrice <= 0) return false;

        const currentItems = get().items;
        const existingItem = currentItems.find((item) => item.productId === productId);

        if (existingItem) {
          const nextQty = Math.min(maxStock, existingItem.quantity + safeQuantity);
          set({
            items: currentItems.map((item) =>
              item.productId === productId
                ? { ...item, quantity: nextQty, stock: Number.isFinite(maxStock) ? maxStock : item.stock }
                : item
            ),
          });
        } else {
          set({
            items: [
              ...currentItems,
              {
                productId,
                name: product.name,
                price: unitPrice,
                image: product?.images?.[0] || '',
                stock: Number.isFinite(maxStock) ? maxStock : undefined,
                quantity: Math.min(maxStock, safeQuantity),
              },
            ],
          });
        }

        return true;
      },

      removeFromCart: (productId) => {
        set({
          items: get().items.filter((item) => item.productId !== productId),
        });
      },

      updateQuantity: (productId, quantity) => {
        const num = Math.floor(Number(quantity));
        if (!Number.isFinite(num) || num < 1) return;
        set({
          items: get().items.map((item) => {
            if (item.productId !== productId) return item;
            const cap = item.stock !== undefined ? Math.max(1, Number(item.stock)) : Infinity;
            return { ...item, quantity: Math.min(cap, num) };
          }),
        });
      },

      removeInvalidItems: () => {
        set({ items: sanitizeCartItems(get().items) });
      },

      clearCart: () => {
        set({ items: [], appliedCoupon: null });
        if (typeof window !== 'undefined') {
          localStorage.removeItem('appliedCoupon');
        }
      },

      getTotalItems: () => get().items.reduce((acc, item) => acc + item.quantity, 0),
      getTotalPrice: () => get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    }),
    {
      name: 'cart-storage',
      version: 2,
      migrate: (persistedState, version) => {
        if (version < 2) {
          if (!persistedState || typeof persistedState !== 'object') return { items: [], appliedCoupon: null };
          return { ...persistedState, items: sanitizeCartItems(persistedState.items || []) };
        }
        return persistedState;
      },
    }
  )
);
