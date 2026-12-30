'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone, Wheat, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useStoreSettings } from '@/lib/useStoreSettings';
import axios from '@/lib/axios';
import { toast } from 'react-toastify';

const SocialIcon = ({ name }) => {
  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V12H8v3h2v6h3v-6h2.6l.4-3H13V9.5c0-.3.2-.5.5-.5z" />
      </svg>
    );
  }
  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
};

const toWhatsAppHref = (raw = '') => {
  const digits = String(raw).replace(/[^\d]/g, '');
  return digits ? `https://wa.me/${digits}` : 'https://wa.me/';
};

export default function Footer() {
  const settings = useStoreSettings();
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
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

  const shopLinks = [
    { name: 'Shop All', path: '/shop' },
    { name: 'Collections', path: '/categories' },
    { name: 'Wishlist', path: '/wishlist' },
    { name: 'Shopping Basket', path: '/cart' },
  ];

  const helpLinks = [
    { name: 'Our Story', path: '/story' },
    { name: 'FAQ & Delivery', path: '/faq' },
    { name: 'My Orders', path: '/customer?tab=orders' },
    { name: 'Contact Us', path: '/#contact' },
  ];

  const socials = [
    { name: 'facebook', label: 'Bakery & Co. on Facebook', href: settings.socialLinks?.facebook || 'https://facebook.com' },
    { name: 'instagram', label: 'Bakery & Co. on Instagram', href: settings.socialLinks?.instagram || 'https://instagram.com' },
    { name: 'youtube', label: 'Bakery & Co. on YouTube', href: settings.socialLinks?.youtube || 'https://youtube.com' },
  ];

  return (
    <footer className="bg-brown text-cream overflow-hidden">
      {/* Compact top newsletter band */}
      <div className="border-b border-cream/15">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1 max-w-lg">
            <h2 className="text-2xl md:text-3xl font-serif text-cream">Fresh from the oven to your inbox</h2>
            <p className="text-sm text-cream/80 text-pretty">
              Weekly batch highlights, seasonal cakes, and early subscriber offers—no spam.
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 text-cream bg-cream/10 border border-cream/20 px-5 py-3 rounded-xl text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4 text-caramel shrink-0" aria-hidden="true" />
              <span>You&apos;re subscribed—see you soon!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto lg:min-w-[400px]">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <Input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-11 rounded-xl bg-cream text-brown placeholder:text-muted-foreground border-none flex-1"
              />
              <Button
                type="submit"
                disabled={submitting}
                className="h-11 px-6 rounded-xl bg-caramel text-brown hover:bg-cream font-bold shrink-0 border-none"
              >
                {submitting ? 'Joining...' : (
                  <>
                    Subscribe
                    <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* Main 4-column footer directory */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* Brand column */}
        <div className="lg:col-span-4 space-y-5">
          <Link href="/" className="inline-flex items-center gap-2.5 text-2xl font-serif font-bold tracking-tight text-cream">
            <span className="w-9 h-9 rounded-xl bg-cream/10 flex items-center justify-center border border-cream/20">
              <Wheat className="w-5 h-5 text-caramel" aria-hidden="true" />
            </span>
            <span>
              Bakery &amp; <span className="text-caramel">Co.</span>
            </span>
          </Link>

          <p className="text-cream/85 text-sm leading-relaxed max-w-xs text-pretty">
            {settings.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 bg-cream/10 hover:bg-caramel hover:text-brown rounded-xl flex items-center justify-center transition-colors text-cream"
              >
                <SocialIcon name={s.name} />
              </a>
            ))}
            <a
              href={toWhatsAppHref(settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-cream/10 hover:bg-caramel hover:text-brown text-cream text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Menu & Shop */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-serif font-bold text-cream">Menu</h3>
          <ul className="space-y-2.5">
            {shopLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.path}
                  className="text-sm text-cream/85 hover:text-caramel transition-colors inline-block py-0.5"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bakery & Support */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-serif font-bold text-cream">Bakery</h3>
          <ul className="space-y-2.5">
            {helpLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.path}
                  className="text-sm text-cream/85 hover:text-caramel transition-colors inline-block py-0.5"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Visit & Hours */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-base font-serif font-bold text-cream">Visit &amp; Hours</h3>
          <ul className="space-y-3 text-sm text-cream/90">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-caramel shrink-0 mt-1" aria-hidden="true" />
              <span className="text-pretty">{settings.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-caramel shrink-0" aria-hidden="true" />
              <a href={`tel:${settings.phone}`} className="hover:text-caramel transition-colors">
                {settings.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-caramel shrink-0" aria-hidden="true" />
              <a href={`mailto:${settings.email}`} className="hover:text-caramel transition-colors">
                {settings.email}
              </a>
            </li>
          </ul>

          <div className="pt-3 mt-3 border-t border-cream/15 space-y-1.5 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-cream/80">Mon – Fri</span>
              <span className="font-semibold text-cream">{settings.hoursWeekday}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-cream/80">Sat – Sun</span>
              <span className="font-semibold text-cream">{settings.hoursWeekend}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom legal & trust bar */}
      <div className="border-t border-cream/15">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-cream/85">
          <p className="text-center md:text-left">
            &copy; {currentYear} {settings.storeName} &middot; Est. {settings.foundingYear} in Dhaka
          </p>
          <p className="text-cream/80">Cash on Delivery &middot; Secure Card Payments (Stripe)</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-caramel transition-colors py-1">Privacy</Link>
            <Link href="/terms" className="hover:text-caramel transition-colors py-1">Terms</Link>
            <Link href="/cookies" className="hover:text-caramel transition-colors py-1">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
