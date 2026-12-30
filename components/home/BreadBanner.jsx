'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function BreadBanner() {
  return (
    <section className="relative h-[46vh] md:h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden my-12 rounded-3xl md:rounded-none mx-4 md:mx-0 shadow-warm md:shadow-none">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2"
          alt="Assorted artisanal pastries and breads"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-brown/60" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-3xl md:text-6xl font-serif leading-tight text-cream">
            One Loaf, <span className="text-caramel">Endless Flavors</span>
          </h2>
          <p className="text-sm md:text-lg text-cream/90 leading-relaxed max-w-2xl mx-auto">
            From golden honey to dark chocolate and seasonal fruit preserves—our artisanal breads
            are crafted to pair with every craving.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-center gap-4 items-center"
        >
          <Link href="/shop">
            <Button className="w-full sm:w-auto px-9 h-12 rounded-full bg-cream text-brown hover:bg-caramel hover:text-brown text-base font-semibold shadow-warm transition-colors border-none">
              Explore the Menu
            </Button>
          </Link>
          <Link href="/story">
            <Button
              variant="outline"
              className="w-full sm:w-auto px-9 h-12 rounded-full border-cream/60 text-cream bg-transparent hover:bg-cream/15 text-base font-semibold transition-colors"
            >
              Read Our Story
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
