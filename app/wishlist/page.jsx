'use client';

import { useEffect, useState } from 'react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import ProductCard from '@/components/product/ProductCard';
import { Button } from '@/components/ui/button';
import { Heart, ArrowLeft, Loader2, ShoppingCart } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

export default function WishlistPage() {
  const { wishlist, fetchWishlist, hasHydrated } = useWishlistStore();
  const { addToCart } = useCartStore();
  const { user, hasHydrated: authHydrated } = useAuthStore();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authHydrated || !hasHydrated) return;
    if (user) {
      fetchWishlist().finally(() => setLoading(false));
    } else {
      Promise.resolve().then(() => setLoading(false));
    }
  }, [authHydrated, hasHydrated, user, fetchWishlist]);

  const validProducts = wishlist.filter((p) => p && typeof p === 'object' && p._id);

  const handleMoveAllToCart = () => {
    let addedCount = 0;
    validProducts.forEach((product) => {
      if (addToCart(product)) addedCount += 1;
    });
    if (addedCount > 0) {
      toast.success(`Added ${addedCount} available ${addedCount === 1 ? 'item' : 'items'} to your cart.`);
    } else {
      toast.info('None of these items are currently in stock.');
    }
  };

  if (!authHydrated || !hasHydrated || loading) {
    return (
      <div className="min-h-[70vh] bg-cream flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-sage animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center mb-10 text-center space-y-3">
          <div className="w-14 h-14 bg-destructive-bg text-destructive rounded-full flex items-center justify-center shadow-sm">
            <Heart className="w-7 h-7 fill-destructive" aria-hidden="true" />
          </div>
          <h1 className="text-3xl md:text-5xl font-serif text-brown">Your Wishlist</h1>
          <p className="text-muted-foreground max-w-lg text-base">
            Save your favorite freshly baked goods here and move them to your basket whenever you&apos;re ready.
          </p>
          {!user && (
            <p className="text-xs text-caramel-text font-semibold bg-cream-highlight px-4 py-2 rounded-full border border-border">
              Sign in to sync your saved favorites across devices
            </p>
          )}
          {validProducts.length > 0 && (
            <Button
              type="button"
              onClick={handleMoveAllToCart}
              className="mt-2 bg-sage hover:bg-brown text-cream rounded-xl h-11 px-6 font-semibold"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add All Available to Cart
            </Button>
          )}
        </div>

        {validProducts.length === 0 ? (
          <div className="bg-surface-elevated max-w-xl mx-auto rounded-3xl p-10 text-center shadow-soft border border-border space-y-4">
            <Heart className="w-12 h-12 text-border mx-auto" aria-hidden="true" />
            <h2 className="text-2xl font-serif text-brown">Your wishlist is empty</h2>
            <p className="text-muted-foreground text-sm">
              Looks like you haven&apos;t saved any sweet treats yet.
            </p>
            <Button onClick={() => router.push('/shop')} className="bg-brown hover:bg-brown-hover text-cream rounded-xl h-12 px-8">
              Explore Shop
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {validProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        <div className="mt-14 text-center">
          <Button variant="ghost" onClick={() => router.push('/shop')} className="text-brown hover:bg-cream-highlight rounded-full h-11 px-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}
