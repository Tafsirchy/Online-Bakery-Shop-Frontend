'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { getPublicCategories } from '@/lib/homeDataCache';

const FALLBACK_COLORS = ['bg-[#F9EBD7]', 'bg-[#E3E8D5]', 'bg-[#F2E5D7]', 'bg-[#EBDBCF]'];
const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587',
  'https://images.unsplash.com/photo-1555507036-ab1f4038808a',
  'https://images.unsplash.com/photo-1499636136210-6f4ee915583e',
  'https://images.unsplash.com/photo-1509440159596-0249088772ff',
];

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getPublicCategories()
      .then((res) => {
        if (!active) return;
        const list = (res?.data || [])
          .filter((cat) => cat.isFeatured && cat.isActive)
          .slice(0, 4);
        setCategories(list);
      })
      .catch((err) => {
        console.error('Failed to fetch categories', err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!loading && categories.length === 0) return null;

  return (
    <section className="py-12 md:py-24 bg-[#FFFBF2]/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 md:mb-12">
          <div className="space-y-1">
            <h2 className="text-4xl md:text-6xl font-serif text-brown leading-tight">Our Collections</h2>
            <p className="text-sm md:text-base text-muted-foreground">Curated selections of our finest bakes</p>
          </div>
          <Link
            href="/shop"
            className="text-caramel-text text-sm md:text-base font-bold hover:underline flex items-center gap-2 group transition-all"
          >
            View All Collections
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-[280px] md:h-[320px] rounded-3xl bg-cream-highlight shimmer border border-border"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => {
              const imgSrc = cat.image || FALLBACK_IMAGES[i % FALLBACK_IMAGES.length];
              return (
                <motion.div
                  key={cat._id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.06, 0.2), duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                >
                  <Link href={`/shop?category=${encodeURIComponent(cat.name)}`} className="block">
                    <div
                      className={`${FALLBACK_COLORS[i % FALLBACK_COLORS.length]} rounded-3xl p-6 h-[280px] md:h-[320px] flex flex-col justify-end group cursor-pointer overflow-hidden relative shadow-soft hover:shadow-warm border border-border-light/30 transition-shadow duration-300`}
                    >
                      {/* Layer 1: Default soft foggy photo (stays untouched at rest) */}
                      <Image
                        src={imgSrc}
                        alt={cat.name}
                        fill
                        className="object-cover opacity-55 md:opacity-25 blur-[2px] md:blur-[3px] scale-[1.03] pointer-events-none"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />

                      {/* Default cream fog veil */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-cream via-cream/75 to-cream/20 pointer-events-none"
                      />

                      {/* Layer 2: Crisp unblurred photo — smoothly wipes top→bottom down to 80% height on hover */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none overflow-hidden [clip-path:inset(0_0_100%_0)] md:group-hover:[clip-path:inset(0_0_20%_0)] transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          WebkitMaskImage:
                            'linear-gradient(to bottom, #000 0%, #000 62%, rgba(0,0,0,0.45) 82%, transparent 100%)',
                          maskImage:
                            'linear-gradient(to bottom, #000 0%, #000 62%, rgba(0,0,0,0.45) 82%, transparent 100%)',
                        }}
                      >
                        <Image
                          src={imgSrc}
                          alt=""
                          fill
                          className="object-cover scale-[1.01] md:group-hover:scale-105 transition-transform duration-1000 ease-out"
                          sizes="(max-width: 768px) 100vw, 25vw"
                        />
                      </div>

                      {/* Subtle bottom mist cushion so text stays crisp in the lower 20-30% */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-cream via-cream/80 to-transparent pointer-events-none"
                      />

                      {/* Content (always crisp dark espresso on warm cream fog) */}
                      <div className="relative z-10 space-y-3">
                        <div className="space-y-1">
                          <h3 className="text-3xl md:text-4xl font-serif text-brown leading-tight transition-transform duration-300 md:group-hover:-translate-y-0.5">
                            {cat.name}
                          </h3>
                          <p className="text-xs font-bold text-caramel-text leading-relaxed">
                            {cat.subtitle || `${cat.productCount || 0} freshly baked items`}
                          </p>
                        </div>
                        <div className="w-10 h-1 bg-brown md:group-hover:w-full transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-full opacity-80 md:group-hover:opacity-100" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
