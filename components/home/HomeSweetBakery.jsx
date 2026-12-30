'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useStoreSettings } from '@/lib/useStoreSettings';

export default function HomeSweetBakery() {
  const settings = useStoreSettings();

  return (
    <section className="py-12 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative group max-w-md mx-auto lg:max-w-none w-full"
          >
            <div className="aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden shadow-warm border-4 border-surface-elevated relative">
              <Image
                src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec"
                alt="Baker shaping artisanal dough"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-serif text-brown leading-tight">
                Home Sweet Bakery
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg max-w-md">
                Every loaf we bake is a piece of our heart. We use time-honored fermentation
                and organic grains so every order arrives warm, fragrant, and unforgettable.
              </p>
            </div>

            <div className="space-y-4 w-full max-w-sm">
              <h3 className="text-sm font-bold text-brown flex items-center justify-center lg:justify-start gap-2 font-sans">
                <span className="w-2 h-2 bg-sage rounded-full" aria-hidden="true" />
                Opening Hours
              </h3>
              <div className="space-y-3 text-brown font-medium">
                <div className="flex justify-between border-b border-border pb-2 text-sm md:text-base">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span className="text-caramel-text font-semibold">{settings.hoursWeekday}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2 text-sm md:text-base">
                  <span className="text-muted-foreground">Saturday - Sunday</span>
                  <span className="text-caramel-text font-semibold">{settings.hoursWeekend}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground pt-1">{settings.address}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
