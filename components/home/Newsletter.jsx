'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Utensils } from 'lucide-react';
import Image from 'next/image';
import { toast } from 'react-toastify';
import axios from '@/lib/axios';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post('/contact/newsletter', { email: email.trim() });
      toast.success(res.data?.message || 'Subscribed! Welcome to the table.');
      setEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        <div className="bg-cream-highlight rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-warm flex flex-col lg:flex-row border border-border">
          {/* Left: Image */}
          <div className="lg:w-1/2 relative min-h-[280px] md:min-h-[380px] group overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f"
              alt="Freshly baked artisan loaves"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown/80 via-brown/20 to-transparent" />

            <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 text-cream space-y-2">
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-caramel" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wider">Join the Table</span>
              </div>
              <p className="text-xl md:text-2xl font-serif">Every crumb tells a story.</p>
            </div>
          </div>

          {/* Right: Newsletter form */}
          <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center items-center lg:items-start space-y-6 bg-cream-highlight">
            <div className="space-y-4 text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-serif text-brown leading-tight">
                Bread for the <span className="text-caramel-text">curious soul.</span>
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed max-w-md mx-auto lg:mx-0">
                Get the baker&apos;s secret techniques, early access to workshops, and exclusive seasonal menus delivered to your inbox.
              </p>
            </div>

            <form className="w-full max-w-md space-y-3" onSubmit={handleSubscribe}>
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <div className="relative">
                <Input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="h-14 px-5 rounded-xl bg-surface-elevated border-border text-brown placeholder:text-muted-foreground focus-visible:ring-sage text-base"
                />
                <Sparkles className="w-4 h-4 text-caramel-text/60 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-14 px-8 rounded-xl bg-brown hover:bg-brown-hover text-cream font-semibold text-base shadow-soft transition-colors border-none"
              >
                {submitting ? 'Subscribing...' : 'Subscribe to Journal'}
              </Button>
              <p className="text-xs text-muted-foreground text-center lg:text-left pt-1">
                We respect your inbox like we respect our dough—no spam, unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
