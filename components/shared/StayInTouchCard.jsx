'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Phone, MessageCircle, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStoreSettings } from '@/lib/useStoreSettings';
import axios from '@/lib/axios';
import { toast } from 'react-toastify';

const toWhatsAppHref = (rawPhone = '') => {
  const digits = String(rawPhone).replace(/[^\d]/g, '');
  return digits ? `https://wa.me/${digits}` : 'https://wa.me/';
};

export default function StayInTouchCard({
  title = 'Stay in Touch with Our Ovens',
  description = 'Get seasonal menu drops, custom cake availability, or talk directly with our bakers.',
  showNewsletter = true,
  className = '',
}) {
  const settings = useStoreSettings();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email address.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await axios.post('/contact/newsletter', { email: email.trim() });
      toast.success(res.data?.message || 'Subscribed to our bakery journal!');
      setEmail('');
      setSubscribed(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className={`bg-cream-highlight border border-border rounded-3xl p-6 sm:p-8 md:p-12 shadow-soft ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Direct bakery touchpoints */}
        <div className="space-y-5">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-brown leading-tight">
              {title}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-lg">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={toWhatsAppHref(settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-sage hover:bg-brown text-cream text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={`tel:${settings.phone}`}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-surface-elevated border border-border hover:bg-cream text-brown text-sm font-semibold transition-colors"
            >
              <Phone className="w-4 h-4 text-caramel-text" aria-hidden="true" />
              Call Bakery
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-surface-elevated border border-border hover:bg-cream text-brown text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4 text-caramel-text" aria-hidden="true" />
              Send Message
            </Link>
          </div>

          <p className="text-xs text-muted-foreground">
            Open Mon–Fri ({settings.hoursWeekday}) &middot; Sat–Sun ({settings.hoursWeekend})
          </p>
        </div>

        {/* Newsletter signup (flattened with divider, no nested card) */}
        {showNewsletter && (
          <div className="lg:border-l lg:border-border lg:pl-10 pt-6 lg:pt-0 border-t lg:border-t-0 border-border space-y-4">
            {subscribed ? (
              <div className="flex items-start gap-3 py-2">
                <div className="w-10 h-10 rounded-full bg-success-bg text-success flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-brown">You&apos;re on the list!</h3>
                  <p className="text-sm text-muted-foreground">
                    We&apos;ll send fresh seasonal bake alerts and subscriber offers straight to your inbox.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-bold text-brown">Fresh Batch Alerts</h3>
                  <p className="text-sm text-muted-foreground">
                    Weekly menu updates &amp; early access to holiday cakes.
                  </p>
                </div>
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="stay-in-touch-email" className="sr-only">
                    Email address for bakery updates
                  </label>
                  <Input
                    id="stay-in-touch-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 rounded-xl border-border bg-cream text-brown flex-1"
                  />
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-11 px-6 rounded-xl bg-brown hover:bg-brown-hover text-cream font-semibold shrink-0"
                  >
                    {submitting ? 'Joining...' : (
                      <>
                        Subscribe
                        <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                      </>
                    )}
                  </Button>
                </form>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
