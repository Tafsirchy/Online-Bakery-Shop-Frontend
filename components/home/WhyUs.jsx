'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Clock, Heart, ShieldCheck, X } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    title: '100% Organic',
    desc: 'We use only the finest locally sourced organic ingredients for our dough and fillings. Every grain is selected for its purity, ensuring that every bite is free from artificial preservatives.',
    icon: Leaf,
    color: 'bg-success-bg text-success',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff',
  },
  {
    title: 'Always Fresh',
    desc: 'Our bakers start at dawn so every bite is warm from the oven. The true essence of artisan bread is best enjoyed fresh, soft, and aromatic the same morning it is baked.',
    icon: Clock,
    color: 'bg-caramel/20 text-caramel-text',
    img: 'https://images.unsplash.com/photo-1506459225024-1428097a7e18',
  },
  {
    title: 'Made with Love',
    desc: 'Time-honored family recipes crafted with patience and care. We pour our hearts into every loaf to bring warmth and joy to your family table.',
    icon: Heart,
    color: 'bg-destructive-bg text-destructive',
    img: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d',
  },
  {
    title: 'Safe Delivery',
    desc: 'Carefully packed and delivered across Dhaka while maintaining freshness and warmth. Every box arrives ready to share.',
    icon: ShieldCheck,
    color: 'bg-brown/10 text-brown',
    img: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60',
  },
  {
    title: 'Eco-Friendly',
    desc: 'We pack our loaves and pastries in biodegradable, food-safe paper packaging to keep our planet as clean as our ingredients.',
    icon: Leaf,
    color: 'bg-success-bg text-success',
    img: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec',
  },
  {
    title: 'Expert Bakers',
    desc: 'Over 20 years of combined artisanal baking craft. We balance time, temperature, and hydration to deliver consistent perfection.',
    icon: Heart,
    color: 'bg-destructive-bg text-destructive',
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a',
  },
];

export default function WhyUs() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  useEffect(() => {
    if (!selectedFeature) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedFeature(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedFeature]);

  return (
    <section className="py-12 md:py-28 bg-cream overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-center mb-12 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2 space-y-4 md:space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <h2 className="text-3xl md:text-6xl font-serif text-brown leading-tight">
              Why our bakery <br className="hidden md:block" />
              <span className="text-caramel-text">feels like home</span>
            </h2>
            <p className="text-sm md:text-lg text-muted-foreground max-w-md leading-relaxed">
              We don&apos;t just bake; we craft memories. From the first spark of dawn
              to the final golden crust, quality is our only language.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2 grid grid-cols-2 gap-3 md:gap-4 relative max-w-[400px] lg:max-w-none"
          >
            <div className="space-y-3 md:space-y-4 pt-12">
              <div className="aspect-[3/4] rounded-full overflow-hidden border-4 md:border-8 border-surface-elevated shadow-warm relative">
                <Image src={features[0].img} fill className="object-cover" alt="Organic sourdough" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
              <div className="aspect-square rounded-2xl md:rounded-3xl overflow-hidden border-4 md:border-8 border-surface-elevated shadow-warm relative">
                <Image src={features[1].img} fill className="object-cover" alt="Freshly baked bread" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
            </div>
            <div className="space-y-3 md:space-y-4">
              <div className="aspect-square rounded-2xl md:rounded-3xl overflow-hidden border-4 md:border-8 border-surface-elevated shadow-warm relative">
                <Image src={features[2].img} fill className="object-cover" alt="Baked with care" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
              <div className="aspect-[3/4] rounded-full overflow-hidden border-4 md:border-8 border-surface-elevated shadow-warm relative">
                <Image src={features[3].img} fill className="object-cover" alt="Safe bakery delivery" sizes="(max-width: 768px) 50vw, 25vw" />
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 md:w-32 md:h-32 bg-caramel rounded-full flex items-center justify-center text-brown text-center p-3 md:p-4 shadow-warm rotate-12 border-4 border-cream">
              <p className="text-xs md:text-sm font-bold leading-tight">Premium <br /> Quality</p>
            </div>
          </motion.div>
        </div>

        <div className="relative">
          {/* Mobile horizontal cards */}
          <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory pb-6 gap-4 scrollbar-hide -mx-4 px-4">
            {features.map((feature) => (
              <button
                key={feature.title}
                type="button"
                onClick={() => setSelectedFeature(feature)}
                className="min-w-[230px] snap-center aspect-square rounded-full bg-surface-elevated shadow-soft border border-border flex flex-col items-center justify-center p-6 text-center space-y-2 transition-transform duration-200 active:scale-95"
              >
                <div className={`w-11 h-11 ${feature.color} rounded-full flex items-center justify-center`}>
                  <feature.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-brown font-sans">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 px-2">{feature.desc}</p>
              </button>
            ))}
          </div>

          {/* Desktop orbital layout */}
          <div className="hidden lg:block relative h-[680px] w-full">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border-2 border-dashed border-caramel/30 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-caramel/20 will-change-transform pointer-events-none"
              />
              <div className="text-center space-y-1.5 p-10 bg-cream z-10 rounded-full border-4 border-surface-elevated shadow-warm">
                <span className="text-caramel-text font-bold text-xs">Since 2024</span>
                <h3 className="text-2xl font-serif text-brown">Truly <br /> Artisanal</h3>
              </div>
            </div>

            {features.map((feature, i) => {
              const angle = (i * 360) / features.length;
              const radius = 290;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;

              return (
                <motion.button
                  key={feature.title}
                  type="button"
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, x, y, scale: 1 }}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.96 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    marginTop: '-88px',
                    marginLeft: '-88px',
                  }}
                  onClick={() => setSelectedFeature(feature)}
                  className="w-44 h-44 rounded-full bg-surface-elevated shadow-warm border-4 border-surface-elevated flex flex-col items-center justify-center p-5 text-center space-y-2 group focus-visible:ring-2 focus-visible:ring-sage"
                >
                  <div className={`w-11 h-11 ${feature.color} rounded-full flex items-center justify-center transition-transform duration-200 group-hover:scale-110`}>
                    <feature.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-brown leading-tight font-sans">{feature.title}</h3>
                  <span className="text-xs text-caramel-text font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                    Tap for details
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Snappy GPU-composited modal (zero backdrop-blur lag, zero lazy image decode stall) */}
      <AnimatePresence>
        {selectedFeature && (
          <motion.div
            key="whyus-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={() => setSelectedFeature(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="whyus-modal-title"
            className="fixed inset-0 z-[70] bg-brown/50 flex items-center justify-center p-4"
          >
            <motion.div
              key={selectedFeature.title}
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-cream rounded-3xl p-7 md:p-8 shadow-warm border border-border text-center space-y-4"
            >
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-brown hover:bg-cream-highlight transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className={`w-16 h-16 mx-auto ${selectedFeature.color} rounded-2xl flex items-center justify-center shadow-soft`}>
                <selectedFeature.icon className="w-8 h-8" aria-hidden="true" />
              </div>

              <h3 id="whyus-modal-title" className="text-2xl md:text-3xl font-serif text-brown">
                {selectedFeature.title}
              </h3>

              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                {selectedFeature.desc}
              </p>

              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className="mt-2 inline-flex items-center justify-center h-11 px-8 rounded-xl bg-brown hover:bg-brown-hover text-cream text-sm font-semibold transition-colors"
              >
                Got It
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
