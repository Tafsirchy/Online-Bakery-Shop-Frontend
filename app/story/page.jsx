'use client';

import Link from 'next/link';
import PageWrapper from '@/components/shared/PageWrapper';
import StayInTouchCard from '@/components/shared/StayInTouchCard';
import { Button } from '@/components/ui/button';
import { Heart, Leaf, Users, Quote, MapPin, Clock, ArrowRight, Sunrise, Flame } from 'lucide-react';
import Image from 'next/image';
import { useStoreSettings } from '@/lib/useStoreSettings';

export default function StoryPage() {
  const settings = useStoreSettings();

  const timeline = [
    { time: '03:00 AM', title: 'Mixing & Kneading', desc: 'Wild yeast starters meet unbleached flour while the city sleeps.', icon: Sunrise },
    { time: '05:00 AM', title: 'Cold Proofing', desc: 'Dough rests naturally for deep aroma, tenderness, and easy digestion.', icon: Clock },
    { time: '07:00 AM', title: 'Stone-Oven Bake', desc: 'Golden crusts pull from our deck ovens ready for morning delivery.', icon: Flame },
  ];

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 space-y-16 md:space-y-24 overflow-hidden">
        {/* Hero Section */}
        <section className="text-center space-y-6 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-brown leading-tight">
            Baked with <span className="font-normal text-caramel-text">Tradition</span>,{' '}
            <br className="hidden md:block" />
            Served with Love
          </h1>
          <p className="text-base md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            From a small Dhaka kitchen to your favorite neighborhood bakery, our story has always been about patience, honest ingredients, and warm community.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/shop">
              <Button className="h-12 px-8 rounded-xl bg-brown hover:bg-brown-hover text-cream font-semibold shadow-soft">
                Explore Today&apos;s Bakes
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/#contact">
              <Button variant="outline" className="h-12 px-8 rounded-xl border-border text-brown hover:bg-cream-highlight font-semibold">
                Message Our Bakers
              </Button>
            </Link>
          </div>
        </section>

        {/* Founder's Tale */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-warm border-4 border-surface-elevated relative">
              <Image
                src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6"
                alt="Founder of Bakery & Co."
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="mt-6 md:mt-0 md:absolute md:-bottom-8 md:-right-8 bg-brown p-7 rounded-3xl shadow-warm text-cream max-w-xs relative z-10">
              <Quote className="w-6 h-6 text-caramel mb-3" aria-hidden="true" />
              <p className="text-base font-serif leading-relaxed">
                &ldquo;Bread is the soul of every meal. I wanted to bring back the patience and respect that traditional baking demands.&rdquo;
              </p>
              <p className="mt-4 font-semibold text-xs text-caramel">Sarah Jenkins, Founder</p>
            </div>
          </div>

          <div className="space-y-6 pt-2 lg:pt-0">
            <h2 className="text-3xl md:text-4xl font-serif text-brown">A Legacy of Flour and Fire</h2>
            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                Founded in {settings.foundingYear}, {settings.storeName} started with a simple belief:
                that people deserve bread that hasn&apos;t been rushed. Our founder spent years learning
                the craft of slow fermentation and heritage grains before opening our Dhaka ovens.
              </p>
              <p>
                Today, every sourdough starter is nurtured daily, every croissant is hand-laminated
                over three days, and every celebration cake is baked with locally sourced, honest ingredients.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-border">
              <div className="space-y-1">
                <p className="text-3xl md:text-4xl font-serif text-brown">1,200+</p>
                <p className="text-sm text-muted-foreground font-semibold">Local Bread Lovers</p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl md:text-4xl font-serif text-brown">50+</p>
                <p className="text-sm text-muted-foreground font-semibold">Daily Fresh Batches</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2 text-sm text-brown">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-caramel-text shrink-0 mt-0.5" aria-hidden="true" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-start gap-2.5 shrink-0">
                <Clock className="w-4 h-4 text-caramel-text shrink-0 mt-0.5" aria-hidden="true" />
                <span>{settings.hoursWeekday}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Daily Craft Rhythm */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl md:text-4xl font-serif text-brown">From Pre-Dawn to Your Table</h2>
            <p className="text-muted-foreground text-base">Every morning follows the same unhurried rhythm.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {timeline.map((step) => (
              <div key={step.time} className="bg-surface-elevated border border-border rounded-3xl p-7 shadow-soft space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-cream-highlight text-caramel-text flex items-center justify-center">
                    <step.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-bold text-caramel-text bg-cream-highlight px-3 py-1 rounded-full border border-border">
                    {step.time}
                  </span>
                </div>
                <h3 className="text-xl font-serif text-brown">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="bg-cream-highlight rounded-3xl p-8 md:p-14 border border-border shadow-soft">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-3xl md:text-4xl font-serif text-brown">What We Stand For</h2>
            <p className="text-muted-foreground text-base">Our three pillars of artisanal excellence</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Honest Ingredients',
                desc: 'No artificial preservatives. Only pure flour, seasonal fruits, and farm-fresh butter.',
                icon: Leaf,
              },
              {
                title: 'Patience & Care',
                desc: 'We never rush a bake. Time is our most important ingredient for flavor and texture.',
                icon: Heart,
              },
              {
                title: 'Community First',
                desc: 'We support local growers and bake for our neighborhood because bread is best shared.',
                icon: Users,
              },
            ].map((value) => (
              <div key={value.title} className="space-y-3 border-t md:border-t-0 md:border-l first:border-t-0 md:first:border-l-0 border-border pt-6 md:pt-0 md:pl-8 md:first:pl-0">
                <div className="flex items-center gap-3">
                  <value.icon className="w-6 h-6 text-caramel-text shrink-0" aria-hidden="true" />
                  <h3 className="text-xl font-serif text-brown">{value.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Keep Customers in Touch */}
        <StayInTouchCard
          title="Visit, Chat, or Order Something Custom"
          description="Planning a birthday cake, corporate breakfast, or want to check when the next sourdough batch comes out? Reach our kitchen directly."
        />

        {/* Closing Quote */}
        <section className="text-center max-w-3xl mx-auto py-4">
          <p className="text-2xl md:text-4xl font-serif text-brown leading-tight">
            &ldquo;Come for the scent of fresh bread, <br className="hidden md:block" /> stay for the warmth of our welcome.&rdquo;
          </p>
        </section>
      </div>
    </PageWrapper>
  );
}
