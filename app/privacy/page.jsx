import PageWrapper from '@/components/shared/PageWrapper';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <PageWrapper>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-14 md:py-20 space-y-8">
        <header className="space-y-3 border-b border-border pb-6">
          <h1 className="text-4xl md:text-5xl font-serif text-brown">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground">Last updated: {new Date().getFullYear()}</p>
        </header>

        <section className="space-y-4 text-brown leading-relaxed">
          <h2 className="text-2xl font-serif text-brown">Information We Collect</h2>
          <p className="text-muted-foreground">
            When you create an account, place an order, or message Bakery &amp; Co., we collect your name, email address, phone number, delivery address, and order history so we can fulfill and support your baked goods orders.
          </p>
        </section>

        <section className="space-y-4 text-brown leading-relaxed">
          <h2 className="text-2xl font-serif text-brown">Payments &amp; Security</h2>
          <p className="text-muted-foreground">
            Online card payments are processed securely through Stripe. We never store full card numbers or security codes on our servers.
          </p>
        </section>

        <section className="space-y-4 text-brown leading-relaxed">
          <h2 className="text-2xl font-serif text-brown">How We Use Your Data</h2>
          <p className="text-muted-foreground">
            We use your information solely to bake, deliver, send order status notifications, answer inquiries, and send our newsletter if you explicitly subscribe. We never sell your personal data to third parties.
          </p>
        </section>

        <p className="text-sm text-muted-foreground pt-4 border-t border-border">
          Questions? Reach us through our <Link href="/#contact" className="text-caramel-text underline font-medium">contact form</Link>.
        </p>
      </div>
    </PageWrapper>
  );
}
