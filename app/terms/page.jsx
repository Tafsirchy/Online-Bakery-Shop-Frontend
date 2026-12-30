import PageWrapper from '@/components/shared/PageWrapper';
import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions',
};

export default function TermsPage() {
  return (
    <PageWrapper>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-14 md:py-20 space-y-8">
        <header className="space-y-3 border-b border-border pb-6">
          <h1 className="text-4xl md:text-5xl font-serif text-brown">Terms &amp; Conditions</h1>
          <p className="text-sm text-muted-foreground">Last updated: {new Date().getFullYear()}</p>
        </header>

        <section className="space-y-3">
          <h2 className="text-2xl font-serif text-brown">Orders &amp; Availability</h2>
          <p className="text-muted-foreground leading-relaxed">
            All breads, pastries, and cakes are baked fresh daily in limited batches. Inventory is verified at checkout before order confirmation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-serif text-brown">Cancellations &amp; Freshness Guarantee</h2>
          <p className="text-muted-foreground leading-relaxed">
            Orders in Pending or Processing status may be cancelled within 12 hours of placement from your customer dashboard. Because our products are perishable food items, we do not accept returns, but we will replace or refund any order that arrives damaged or incorrect.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-serif text-brown">Allergen Notice</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our kitchen handles wheat/gluten, dairy, eggs, soy, and tree nuts. Please mention any dietary restrictions or allergies in your order notes or contact our team before ordering.
          </p>
        </section>

        <p className="text-sm text-muted-foreground pt-4 border-t border-border">
          Need assistance with an order? Visit our <Link href="/faq" className="text-caramel-text underline font-medium">FAQ</Link> or <Link href="/#contact" className="text-caramel-text underline font-medium">contact us</Link>.
        </p>
      </div>
    </PageWrapper>
  );
}
