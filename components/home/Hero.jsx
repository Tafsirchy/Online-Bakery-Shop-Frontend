'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useStoreSettings } from '@/lib/useStoreSettings';

const HERO_EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const settings = useStoreSettings();

  return (
    <section className="relative min-h-[82vh] lg:min-h-0 bg-cream overflow-hidden py-10 md:py-20 flex flex-col justify-center">
      {/* Subtle warm ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-20 w-[30rem] h-[30rem] bg-caramel/10 rounded-full blur-[90px]" />
        <div className="absolute bottom-1/4 -right-20 w-[30rem] h-[30rem] bg-sage-soft/10 rounded-full blur-[90px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Animated Right-Side Geometric Bakery Cluster */}
          <div className="relative order-1 lg:order-2 flex items-center justify-center lg:justify-end">
            <div className="relative w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] md:w-[440px] md:h-[440px]">
              {/* Slowly revolving dashed oven ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1, rotate: 360 }}
                transition={{
                  opacity: { duration: 0.6, ease: HERO_EASE },
                  scale: { duration: 0.75, ease: HERO_EASE },
                  rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
                }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-caramel/35 will-change-transform pointer-events-none"
                aria-hidden="true"
              />

              {/* Main bread circle */}
              <motion.div
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: HERO_EASE }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[70%] aspect-square rounded-full overflow-hidden shadow-warm border-8 border-surface-elevated group"
              >
                <Image
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff"
                  alt="Artisanal crusty sourdough loaf"
                  fill
                  priority
                  sizes="(max-width: 768px) 60vw, 35vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </motion.div>

              {/* Floating Croissant circle */}
              <motion.div
                initial={{ opacity: 0, scale: 0.82, x: 16, y: -18 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: HERO_EASE }}
                className="absolute top-0 right-0 z-30 w-[44%] aspect-square"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-full rounded-full overflow-hidden shadow-warm border-4 border-surface-elevated group will-change-transform"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1555507036-ab1f4038808a"
                    alt="Golden flaky croissants"
                    fill
                    sizes="(max-width: 768px) 30vw, 20vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                  />
                </motion.div>
              </motion.div>

              {/* Counter-floating Cake circle */}
              <motion.div
                initial={{ opacity: 0, scale: 0.82, x: -12, y: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                transition={{ duration: 0.65, delay: 0.24, ease: HERO_EASE }}
                className="absolute bottom-4 right-0 z-30 w-[38%] aspect-square"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="w-full h-full rounded-full overflow-hidden shadow-warm border-4 border-surface-elevated group will-change-transform"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
                    alt="Handcrafted chocolate celebration cake"
                    fill
                    sizes="(max-width: 768px) 25vw, 15vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                  />
                </motion.div>
              </motion.div>

              {/* Artisanal stamp with gentle tilt */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: -24 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                transition={{ duration: 0.55, delay: 0.34, ease: HERO_EASE }}
                className="absolute -bottom-2 left-0 z-40"
              >
                <motion.div
                  animate={{ rotate: [-5, 5, -5] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-24 h-24 bg-brown rounded-full flex items-center justify-center text-cream p-2 border-4 border-cream shadow-warm will-change-transform"
                >
                  <p className="text-xs font-bold text-center leading-tight">
                    Baked<br />Daily<br /><span className="text-caramel">Est. {settings.foundingYear}</span>
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Left content */}
          <div className="order-2 lg:order-1 relative w-full">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: HERO_EASE }}
              className="p-0 space-y-7 flex flex-col items-start text-left w-full"
            >
              <div className="space-y-4 md:space-y-5">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold text-brown leading-[1.1] tracking-tight">
                  Baking the World{' '}
                  <span className="font-normal text-caramel-text block mt-1">
                    a Better Place
                  </span>
                </h1>
                <p className="text-base md:text-lg text-muted-foreground max-w-md leading-relaxed">
                  Slow-fermented sourdough, buttery croissants, and celebration cakes handcrafted fresh every morning in Dhaka.
                </p>
              </div>

              {/* Desktop CTAs */}
              <div className="hidden lg:flex gap-4">
                <Link href="/shop">
                  <Button size="lg" className="px-9 h-14 rounded-2xl bg-brown hover:bg-brown-hover text-cream text-base font-semibold shadow-warm transition-colors group">
                    Shop Fresh Now
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/story">
                  <Button variant="outline" size="lg" className="px-9 h-14 rounded-2xl border-2 border-border text-brown text-base font-semibold hover:bg-cream-highlight transition-colors">
                    Our Story
                  </Button>
                </Link>
              </div>

              {/* Mobile CTA grid */}
              <div className="grid grid-cols-2 gap-3 w-full lg:hidden">
                <Link href="/shop" className="col-span-2">
                  <Button className="w-full h-14 rounded-2xl bg-brown hover:bg-brown-hover text-cream text-base font-semibold shadow-soft">
                    Shop Fresh Now
                  </Button>
                </Link>
                <Link href="/story">
                  <Button variant="outline" className="w-full h-12 rounded-2xl border-border text-brown text-sm font-semibold bg-surface-elevated">
                    Our Story
                  </Button>
                </Link>
                <Link href="/categories">
                  <Button variant="outline" className="w-full h-12 rounded-2xl border-border text-brown text-sm font-semibold bg-surface-elevated">
                    Categories
                  </Button>
                </Link>
              </div>

              {/* Trust indicator */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-5 border-t border-border w-full">
                <div className="flex -space-x-2" aria-hidden="true">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-surface-elevated bg-caramel/20 overflow-hidden shadow-sm relative">
                      <Image
                        src={`https://i.pravatar.cc/100?img=${i + 20}`}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="32px"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="font-bold text-brown">1,200+</span> local bread lovers
                  <span className="mx-2 text-caramel-text" aria-hidden="true">&bull;</span>
                  <span>4.9/5 customer rating</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
