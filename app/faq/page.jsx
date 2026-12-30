import PageWrapper from '@/components/shared/PageWrapper';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Frequently Asked Questions',
};

const FAQS = [
  {
    q: 'Where do you deliver and how long does it take?',
    a: 'We deliver fresh within a 15km radius of our Dhaka kitchen, typically arriving in 30–45 minutes for same-day bakes.',
  },
  {
    q: 'How much is delivery?',
    a: 'Standard delivery is ৳60. Orders above our free-delivery threshold qualify automatically at checkout, or you can choose In-Store Pickup for free.',
  },
  {
    q: 'Can I cancel or modify my order?',
    a: 'Yes — Pending or Processing orders can be cancelled within 12 hours of placement from your Customer Dashboard.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept Cash on Delivery (COD) and secure card payments powered by Stripe.',
  },
  {
    q: 'Do you handle allergens like nuts or gluten?',
    a: 'Our kitchen works with wheat, dairy, eggs, and tree nuts. Please add a note at checkout or contact us directly if you have severe allergies.',
  },
  {
    q: 'What if my cake or bread arrives damaged?',
    a: 'Contact us within 24 hours with a photo and your order tracking ID. Our Freshness Guarantee covers a replacement or refund.',
  },
];

export default function FaqPage() {
  return (
    <PageWrapper>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-14 md:py-20 space-y-10">
        <header className="text-center space-y-3">
          <h1 className="text-4xl md:text-5xl font-serif text-brown">Frequently Asked Questions</h1>
          <p className="text-muted-foreground text-base">
            Quick answers about delivery, payments, freshness, and custom orders.
          </p>
        </header>

        <div className="space-y-4">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group bg-surface-elevated border border-border rounded-2xl p-6 shadow-soft"
            >
              <summary className="font-serif text-lg font-bold text-brown cursor-pointer list-none flex justify-between items-center gap-4">
                <span>{item.q}</span>
                <span className="text-caramel-text font-sans text-xl group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
              </summary>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mt-3 pt-3 border-t border-border/60">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="text-center bg-cream-highlight border border-border rounded-3xl p-8 space-y-4">
          <h2 className="text-2xl font-serif text-brown">Still have a question?</h2>
          <p className="text-muted-foreground text-sm">Our bakery team is happy to help with custom cakes and bulk orders.</p>
          <Link href="/#contact">
            <Button className="rounded-xl bg-brown hover:bg-brown-hover text-cream px-8 h-12 font-semibold">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
