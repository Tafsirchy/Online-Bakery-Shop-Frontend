'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import PageWrapper from '@/components/shared/PageWrapper';
import StayInTouchCard from '@/components/shared/StayInTouchCard';
import { ArrowRight, RefreshCw, Search, Sparkles, Coffee, CakeSlice, Wheat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import axios from '@/lib/axios';

const OCCASIONS = [
  { label: 'Morning Coffee Pairings', hint: 'Flaky croissants & sweet bites', href: '/shop?category=Pastries', icon: Coffee },
  { label: 'Celebration Centerpieces', hint: 'Rich cakes for special days', href: '/shop?category=Cakes', icon: CakeSlice },
  { label: 'Everyday Artisan Loaves', hint: 'Slow-fermented breads baked daily', href: '/shop?category=Bread', icon: Wheat },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  const fetchCategories = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('/categories');
      setCategories(res.data?.data || []);
    } catch {
      setError('Unable to load bakery collections right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    axios
      .get('/categories')
      .then((res) => {
        if (active) setCategories(res.data?.data || []);
      })
      .catch(() => {
        if (active) setError('Unable to load bakery collections right now.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (cat) =>
        cat.name?.toLowerCase().includes(q) ||
        cat.description?.toLowerCase().includes(q)
    );
  }, [categories, query]);

  const totalProducts = useMemo(
    () => categories.reduce((sum, c) => sum + Number(c.productCount || 0), 0),
    [categories]
  );

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 space-y-12 md:space-y-16">
        <header className="text-center max-w-3xl mx-auto space-y-5">
          <h1 className="text-4xl md:text-6xl font-serif text-brown">Our Collections</h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Explore {totalProducts > 0 ? `${totalProducts} freshly baked treats` : 'our artisan menu'} grouped by craft—from morning pastries to custom celebration cakes.
          </p>

          {/* Search & quick-jump chips */}
          {!loading && categories.length > 0 && (
            <div className="max-w-md mx-auto pt-2">
              <div className="relative">
                <Search className="w-4 h-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <label htmlFor="category-search" className="sr-only">Filter collections</label>
                <Input
                  id="category-search"
                  placeholder="Find a collection (e.g. Cakes, Bread)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="h-12 pl-11 rounded-xl bg-surface-elevated border-border text-brown"
                />
              </div>
            </div>
          )}

          {!loading && categories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 pt-1" role="navigation" aria-label="Collection shortcuts">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  href={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full bg-cream-highlight border border-border text-sm font-medium text-brown hover:bg-brown hover:text-cream transition-colors"
                >
                  <span>{cat.name}</span>
                  <span className="text-xs opacity-75">({cat.productCount || 0})</span>
                </Link>
              ))}
            </div>
          )}
        </header>

        {/* Main collection grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-64 rounded-3xl bg-cream-highlight shimmer border border-border" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16 bg-destructive-bg rounded-3xl border border-destructive/20 space-y-4">
            <p className="text-brown font-serif text-xl">{error}</p>
            <Button onClick={fetchCategories} variant="outline" className="rounded-xl border-border text-brown min-h-11 bg-surface-elevated">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 bg-cream-highlight rounded-3xl border border-border space-y-4">
            <p className="text-brown font-serif text-xl">
              {query ? `No collections match "${query}".` : 'Collections are being updated.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {query && (
                <Button variant="outline" onClick={() => setQuery('')} className="rounded-xl border-border text-brown h-11">
                  Clear Search
                </Button>
              )}
              <Link href="/shop">
                <Button className="rounded-xl bg-brown hover:bg-brown-hover text-cream h-11 px-6">
                  Browse All Products
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {filtered.map((cat, i) => (
              <motion.div
                key={cat._id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.2), duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="bg-surface-elevated rounded-3xl p-5 sm:p-7 flex flex-col sm:flex-row gap-6 items-stretch border border-border shadow-soft hover:shadow-warm transition-shadow group"
              >
                <div className="w-full sm:w-2/5 aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden relative bg-cream-highlight shrink-0">
                  {cat.image ? (
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-serif text-muted-foreground">
                      {cat.name}
                    </div>
                  )}
                  {cat.isFeatured && cat.image && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-caramel text-brown text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      Featured
                    </span>
                  )}
                </div>

                <div className="w-full sm:w-3/5 flex flex-col justify-between gap-4 py-1">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <h2 className="text-2xl md:text-3xl font-serif text-brown flex flex-wrap items-center gap-2">
                        <span>{cat.name}</span>
                        {cat.isFeatured && !cat.image && (
                          <span className="inline-flex items-center gap-1 bg-caramel text-brown text-xs font-sans font-bold px-2.5 py-0.5 rounded-full">
                            <Sparkles className="w-3 h-3" aria-hidden="true" />
                            Featured
                          </span>
                        )}
                      </h2>
                      <span className="text-xs font-semibold text-caramel-text bg-cream-highlight px-3 py-1 rounded-full border border-border shrink-0">
                        {cat.productCount || 0} {cat.productCount === 1 ? 'Item' : 'Items'}
                      </span>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                      {cat.description || `Explore our freshly baked ${cat.name.toLowerCase()} selection made daily.`}
                    </p>
                  </div>

                  <Link href={`/shop?category=${encodeURIComponent(cat.name)}`} className="block">
                    <Button className="w-full h-11 rounded-xl bg-brown hover:bg-brown-hover text-cream font-semibold group/btn border-none">
                      Browse {cat.name}
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Pick by occasion helper */}
        <section className="space-y-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-serif text-brown">Not sure what to pick?</h2>
            <p className="text-sm md:text-base text-muted-foreground mt-1">Jump straight in by mood or moment.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OCCASIONS.map((occ) => (
              <Link
                key={occ.label}
                href={occ.href}
                className="bg-cream-highlight border border-border rounded-2xl p-5 flex items-center gap-4 hover:bg-surface-elevated hover:shadow-soft transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-border text-caramel-text flex items-center justify-center shrink-0">
                  <occ.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans font-semibold text-sm text-brown">{occ.label}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{occ.hint}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-caramel-text shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        {/* Custom orders & stay in touch */}
        <StayInTouchCard
          title="Need a Custom Cake or Bulk Order?"
          description="Planning a birthday, office breakfast, or wedding dessert table? Message our bakers directly and we'll craft something special."
        />
      </div>
    </PageWrapper>
  );
}
