'use client';

import { useState, useEffect, useCallback } from 'react';
import ProductCard from '@/components/product/ProductCard';
import ProductCardSkeleton from '@/components/product/ProductCardSkeleton';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { getFeaturedProducts, getLatestProducts, clearHomeDataCache } from '@/lib/homeDataCache';

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadProducts = useCallback(async (bypassCache = false) => {
    if (bypassCache) clearHomeDataCache();
    setLoading(true);
    setError(false);
    try {
      const featuredRes = await getFeaturedProducts();
      let list = Array.isArray(featuredRes?.data) ? featuredRes.data : [];

      if (list.length === 0) {
        const latestRes = await getLatestProducts();
        list = Array.isArray(latestRes?.data) ? latestRes.data : [];
      }

      setProducts(list);
    } catch (err) {
      console.error('Featured products fetch failed:', err.message);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getFeaturedProducts()
      .then((res) => {
        const list = Array.isArray(res?.data) ? res.data : [];
        if (list.length > 0) return list;
        return getLatestProducts().then((r) => (Array.isArray(r?.data) ? r.data : []));
      })
      .then((list) => {
        if (active) setProducts(list);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="py-12 md:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-14 gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-5xl font-serif text-brown">Featured Delights</h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-md">
              Customer favorites and signature morning bakes, fresh from our ovens.
            </p>
          </div>
          <Link href="/shop" className="text-brown font-semibold hover:text-caramel-text transition-colors underline underline-offset-4">
            View Full Menu
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {[1, 2, 3, 4].map((n) => (
              <ProductCardSkeleton key={n} />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 bg-cream-highlight rounded-3xl border border-border space-y-4">
            <p className="text-brown font-serif text-xl">Fresh bakes are loading slowly.</p>
            <Button onClick={() => loadProducts(true)} variant="outline" className="rounded-xl border-border text-brown h-11">
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 bg-cream-highlight rounded-3xl border border-border">
            <p className="text-muted-foreground">No featured items available right now. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
