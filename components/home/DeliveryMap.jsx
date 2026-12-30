'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useStoreSettings } from '@/lib/useStoreSettings';

const MapComponent = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-cream-highlight animate-pulse flex items-center justify-center">
      <p className="text-muted-foreground font-serif">Loading Map...</p>
    </div>
  ),
});

export default function DeliveryMap() {
  const settings = useStoreSettings();

  return (
    <section className="py-12 md:py-24 overflow-hidden bg-cream-highlight/40">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 text-left flex flex-col items-start">
            <h2 className="text-3xl md:text-5xl font-serif text-brown leading-tight">
              We deliver <span className="text-caramel-text">Freshness</span> to your Doorstep
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-md">
              We deliver within a {settings.deliveryRadiusKm}km radius of our Dhaka kitchen.
              Orders over {settings.currencySymbol}{settings.freeShippingThreshold} enjoy free delivery.
            </p>
            <div className="pt-2 flex gap-8 justify-start items-center">
              <div className="text-left">
                <p className="text-2xl font-serif text-brown font-bold">30-45</p>
                <p className="text-xs text-muted-foreground font-semibold">Minutes</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-left">
                <p className="text-2xl font-serif text-brown font-bold">{settings.deliveryRadiusKm}km</p>
                <p className="text-xs text-muted-foreground font-semibold">Radius</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-left">
                <p className="text-2xl font-serif text-brown font-bold">{settings.currencySymbol}{settings.shippingFee}</p>
                <p className="text-xs text-muted-foreground font-semibold">Flat Delivery</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[320px] md:h-[400px] w-full rounded-3xl overflow-hidden shadow-warm border-4 border-surface-elevated relative z-0"
          >
            <MapComponent />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
