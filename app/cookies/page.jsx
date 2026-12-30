import PageWrapper from '@/components/shared/PageWrapper';

export const metadata = {
  title: 'Cookie Policy',
};

export default function CookiesPage() {
  return (
    <PageWrapper>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-14 md:py-20 space-y-8">
        <header className="space-y-3 border-b border-border pb-6">
          <h1 className="text-4xl md:text-5xl font-serif text-brown">Cookie &amp; Storage Policy</h1>
          <p className="text-sm text-muted-foreground">Last updated: {new Date().getFullYear()}</p>
        </header>

        <section className="space-y-3">
          <h2 className="text-2xl font-serif text-brown">Essential Browser Storage</h2>
          <p className="text-muted-foreground leading-relaxed">
            Bakery &amp; Co. uses essential browser local storage to keep you signed in, remember items in your shopping cart, preserve your guest wishlist, and apply promotional coupon codes during checkout.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-serif text-brown">Third-Party Services</h2>
          <p className="text-muted-foreground leading-relaxed">
            Google Sign-In and Stripe Checkout may set functional cookies required to authenticate your account and complete secure payments. We do not use intrusive third-party ad tracking cookies.
          </p>
        </section>
      </div>
    </PageWrapper>
  );
}
