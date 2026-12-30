'use client';

import { useEffect, useState, useRef, useCallback, useSyncExternalStore, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useStoreSettings } from '@/lib/useStoreSettings';
import axios from '@/lib/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, Truck, Store, Loader2, LogIn, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { toast } from 'react-toastify';

const emptySubscribe = () => () => {};
const isValidObjectId = (value) => /^[a-fA-F0-9]{24}$/.test(String(value || ''));
const DRAFT_KEY = 'bakery-checkout-draft';

const DELIVERY_SLOTS = [
  'Next Available (30-45 min)',
  'Morning (9:00 AM - 12:00 PM)',
  'Afternoon (1:00 PM - 5:00 PM)',
  'Evening (5:00 PM - 8:30 PM)',
];

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-sage" />
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const settings = useStoreSettings();
  const { items, getTotalPrice, clearCart, removeInvalidItems, removeFromCart, appliedCoupon, clearAppliedCoupon } = useCartStore();
  const { user } = useAuthStore();
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const orderPlacedRef = useRef(false);
  const couponAppliedRef = useRef(false);

  const [fulfillmentType, setFulfillmentType] = useState('delivery');
  const [deliverySlot, setDeliverySlot] = useState(DELIVERY_SLOTS[0]);
  const [orderNotes, setOrderNotes] = useState('');
  const [shippingInfo, setShippingInfo] = useState({
    street: '',
    city: 'Dhaka',
    zipCode: '',
    country: 'Bangladesh',
    phone: '',
  });
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponMessage, setCouponMessage] = useState({ type: '', text: '' });
  const [showMobileItems, setShowMobileItems] = useState(false);

  const subtotal = getTotalPrice();
  const baseShippingFee = settings.shippingFee ?? 60;
  const freeThreshold = settings.freeShippingThreshold ?? 1500;
  const shippingFee =
    fulfillmentType === 'pickup' || (freeThreshold > 0 && subtotal >= freeThreshold)
      ? 0
      : baseShippingFee;
  const discountAmount = (subtotal * discount) / 100;
  const finalTotal = Math.max(0, subtotal + shippingFee - discountAmount);

  // Restore saved checkout draft + user defaults once mounted
  useEffect(() => {
    if (!isMounted) return;
    removeInvalidItems();
    try {
      const saved = sessionStorage.getItem(DRAFT_KEY);
      if (saved) {
        const draft = JSON.parse(saved);
        Promise.resolve().then(() => {
          if (draft.shippingInfo) setShippingInfo((prev) => ({ ...prev, ...draft.shippingInfo }));
          if (draft.fulfillmentType) setFulfillmentType(draft.fulfillmentType);
          if (draft.deliverySlot) setDeliverySlot(draft.deliverySlot);
          if (draft.orderNotes) setOrderNotes(draft.orderNotes);
          if (draft.paymentMethod) setPaymentMethod(draft.paymentMethod);
        });
      } else if (user) {
        Promise.resolve().then(() => {
          setShippingInfo((prev) => ({
            ...prev,
            street: prev.street || user.address || '',
            phone: prev.phone || user.phone || '',
          }));
        });
      }
    } catch {
      // ignore storage errors
    }
  }, [isMounted, user, removeInvalidItems]);

  // Persist draft across redirects
  useEffect(() => {
    if (!isMounted) return;
    try {
      sessionStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ shippingInfo, fulfillmentType, deliverySlot, orderNotes, paymentMethod })
      );
    } catch {
      // ignore
    }
  }, [isMounted, shippingInfo, fulfillmentType, deliverySlot, orderNotes, paymentMethod]);

  const handleApplyCoupon = useCallback(
    async (codeToApply) => {
      const isExplicitString = typeof codeToApply === 'string';
      const code = (isExplicitString ? codeToApply : couponCode)?.trim();
      if (!code) return;
      if (!user) {
        toast.info('Please sign in to apply a coupon code.');
        return;
      }

      setCouponLoading(true);
      setCouponMessage({ type: '', text: '' });
      try {
        const response = await axios.post('coupons/validate', {
          code,
          totalAmount: subtotal,
        });
        setDiscount(response.data.discount);
        setCouponMessage({ type: 'success', text: `Coupon applied! ${response.data.discount}% off.` });
        if (isExplicitString) setCouponCode(codeToApply);
      } catch (err) {
        setCouponMessage({ type: 'error', text: err.response?.data?.message || 'Invalid coupon' });
        setDiscount(0);
      } finally {
        setCouponLoading(false);
      }
    },
    [couponCode, subtotal, user]
  );

  useEffect(() => {
    if (!isMounted || !user || couponAppliedRef.current) return;
    const activeCoupon = searchParams.get('coupon') || appliedCoupon;
    if (activeCoupon && subtotal > 0 && discount === 0) {
      couponAppliedRef.current = true;
      handleApplyCoupon(activeCoupon);
    }
  }, [isMounted, user, searchParams, appliedCoupon, subtotal, discount, handleApplyCoupon]);

  useEffect(() => {
    if (isMounted && items.length === 0 && !orderPlacedRef.current) {
      router.replace('/cart');
    }
  }, [isMounted, items.length, router]);

  const handlePlaceOrder = async (e) => {
    if (e) e.preventDefault();
    if (!user) {
      toast.info('Please sign in to place your order. Your details are saved!');
      router.push('/login?redirect=checkout');
      return;
    }

    if (fulfillmentType === 'delivery' && (!shippingInfo.street.trim() || !shippingInfo.city.trim() || !shippingInfo.phone.trim())) {
      toast.error('Please enter your street address, city, and phone number.');
      return;
    }
    if (fulfillmentType === 'pickup' && !shippingInfo.phone.trim()) {
      toast.error('Please provide a contact phone number for pickup.');
      return;
    }

    setLoading(true);
    try {
      const sanitizedProducts = items
        .filter((item) => isValidObjectId(item.productId))
        .map((item) => ({
          productId: String(item.productId),
          quantity: Math.max(1, Math.floor(Number(item.quantity || 1))),
        }));

      if (sanitizedProducts.length === 0) {
        throw new Error('Your cart has invalid items. Please re-add them from the shop.');
      }

      const orderData = {
        products: sanitizedProducts,
        shippingAddress: shippingInfo,
        paymentMethod,
        fulfillmentType,
        deliverySlot,
        orderNotes: orderNotes.trim(),
        couponCode: discount > 0 ? couponCode : undefined,
      };

      if (paymentMethod === 'Stripe') {
        const sessionResponse = await axios.post('orders/checkout-session', orderData);
        if (sessionResponse.data?.sessionUrl) {
          sessionStorage.removeItem(DRAFT_KEY);
          window.location.href = sessionResponse.data.sessionUrl;
        } else {
          throw new Error('Failed to start Stripe checkout session.');
        }
        return;
      }

      const response = await axios.post('orders', orderData);
      orderPlacedRef.current = true;
      sessionStorage.removeItem(DRAFT_KEY);
      router.push(`/shop?cod_success=true&orderId=${response.data.data._id}`);
      clearCart();
    } catch (err) {
      const unavailable = err.response?.data?.unavailableItems;
      if (Array.isArray(unavailable) && unavailable.length > 0) {
        unavailable.forEach((item) => {
          if (item.productId) removeFromCart(item.productId);
        });
      }
      toast.error(err.response?.data?.message || err.message || 'Order placement failed.');
    } finally {
      setLoading(false);
    }
  };

  if (!isMounted || items.length === 0) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 pb-32 md:pb-12">
      <h1 className="text-3xl md:text-4xl font-serif text-brown mb-6">Checkout</h1>

      {!user && (
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-warning-bg border border-warning/30 p-4 rounded-2xl">
          <div className="flex items-center gap-3 text-brown text-sm">
            <LogIn className="w-5 h-5 text-warning shrink-0" />
            <span>Sign in to apply vouchers and complete your order. Your form progress will be saved.</span>
          </div>
          <Link href="/login?redirect=checkout" className="shrink-0">
            <Button className="bg-brown hover:bg-brown-hover text-cream rounded-xl h-11 px-5 text-sm font-semibold">
              Sign In
            </Button>
          </Link>
        </div>
      )}

      {/* Mobile Summary Toggle Bar */}
      <div className="lg:hidden bg-surface-elevated -mx-4 px-4 py-3.5 border-y border-border mb-6 flex justify-between items-center">
        <div>
          <p className="text-xs font-semibold text-muted-foreground">Total Due</p>
          <p className="text-xl font-serif text-brown font-bold">৳{finalTotal.toFixed(2)}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setShowMobileItems(!showMobileItems)}
          className="text-brown font-semibold text-sm h-11 border-border rounded-xl"
        >
          {showMobileItems ? 'Hide Summary' : `View ${items.length} Items`}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-start">
        {/* Form */}
        <form onSubmit={handlePlaceOrder} className="space-y-8">
          {/* Fulfillment Mode */}
          <section className="space-y-4">
            <h2 className="text-2xl font-serif text-brown">How would you like it?</h2>
            <div role="radiogroup" aria-label="Fulfillment method" className="grid grid-cols-2 gap-3">
              {[
                { id: 'delivery', label: 'Home Delivery', sub: shippingFee === 0 ? 'Free' : `৳${shippingFee}`, icon: Truck },
                { id: 'pickup', label: 'In-Store Pickup', sub: 'Free · Dhaka Kitchen', icon: Store },
              ].map((opt) => {
                const active = fulfillmentType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setFulfillmentType(opt.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-colors flex items-center gap-3 min-h-16 ${
                      active ? 'border-sage bg-success-bg/60' : 'border-border bg-surface-elevated'
                    }`}
                  >
                    <opt.icon className={`w-5 h-5 shrink-0 ${active ? 'text-sage' : 'text-muted-foreground'}`} aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-sm text-brown">{opt.label}</p>
                      <p className="text-xs text-muted-foreground">{opt.sub}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Shipping Details */}
          <section className="space-y-4">
            <h2 className="text-2xl font-serif text-brown">
              {fulfillmentType === 'delivery' ? 'Delivery Details' : 'Pickup Contact'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fulfillmentType === 'delivery' && (
                <>
                  <div className="md:col-span-2 space-y-1.5">
                    <Label htmlFor="checkout-street" className="text-sm font-semibold text-brown">Street Address</Label>
                    <Input
                      id="checkout-street"
                      required
                      placeholder="House, road, flat number"
                      className="h-12 rounded-xl border-border bg-surface-elevated"
                      value={shippingInfo.street}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, street: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-city" className="text-sm font-semibold text-brown">City</Label>
                    <Input
                      id="checkout-city"
                      required
                      className="h-12 rounded-xl border-border bg-surface-elevated"
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="checkout-zip" className="text-sm font-semibold text-brown">Postal Code</Label>
                    <Input
                      id="checkout-zip"
                      className="h-12 rounded-xl border-border bg-surface-elevated"
                      value={shippingInfo.zipCode}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                    />
                  </div>
                </>
              )}
              <div className="md:col-span-2 space-y-1.5">
                <Label htmlFor="checkout-phone" className="text-sm font-semibold text-brown">Phone Number</Label>
                <Input
                  id="checkout-phone"
                  required
                  type="tel"
                  placeholder="+880 1XXX-XXXXXX"
                  className="h-12 rounded-xl border-border bg-surface-elevated"
                  value={shippingInfo.phone}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                />
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <Label htmlFor="checkout-slot" className="text-sm font-semibold text-brown">
                  Preferred {fulfillmentType === 'delivery' ? 'Delivery' : 'Pickup'} Window
                </Label>
                <select
                  id="checkout-slot"
                  value={deliverySlot}
                  onChange={(e) => setDeliverySlot(e.target.value)}
                  className="w-full h-12 rounded-xl border border-border bg-surface-elevated px-3 text-sm text-brown"
                >
                  {DELIVERY_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2 space-y-1.5">
                <Label htmlFor="checkout-notes" className="text-sm font-semibold text-brown">
                  Order / Cake Message Notes (optional)
                </Label>
                <Textarea
                  id="checkout-notes"
                  maxLength={500}
                  placeholder="Allergen alerts, cake inscription, or gate instructions..."
                  className="min-h-[88px] rounded-xl border-border bg-surface-elevated"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                />
              </div>
            </div>
            {fulfillmentType === 'delivery' && (
              <p className="text-xs text-muted-foreground">
                Delivering within {settings.deliveryRadiusKm}km of our Dhaka bakery ({settings.address}).
              </p>
            )}
          </section>

          {/* Payment */}
          <section className="space-y-4">
            <h2 className="text-2xl font-serif text-brown">Payment Method</h2>
            <div role="radiogroup" aria-label="Payment method" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: 'Stripe', title: 'Card Payment', sub: 'Stripe Secure Checkout', icon: CreditCard },
                { id: 'COD', title: 'Cash on Delivery', sub: 'Pay at doorstep / pickup', icon: Truck },
              ].map((opt) => {
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-colors flex items-center gap-3 min-h-16 ${
                      active ? 'border-sage bg-success-bg/60' : 'border-border bg-surface-elevated'
                    }`}
                  >
                    <opt.icon className={`w-5 h-5 shrink-0 ${active ? 'text-sage' : 'text-muted-foreground'}`} aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-sm text-brown">{opt.title}</p>
                      <p className="text-xs text-muted-foreground">{opt.sub}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Coupon Input */}
          <section className="p-5 bg-cream-highlight rounded-2xl border border-border space-y-3">
            <Label htmlFor="checkout-coupon" className="text-sm font-semibold text-brown">Voucher Code</Label>
            <div className="flex gap-2">
              <Input
                id="checkout-coupon"
                placeholder="Enter promo code"
                className="h-12 rounded-xl border-border uppercase text-sm bg-surface-elevated"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                disabled={discount > 0}
              />
              {discount > 0 ? (
                <Button
                  type="button"
                  className="h-12 rounded-xl px-5 bg-destructive text-cream hover:bg-destructive/90"
                  onClick={() => {
                    setDiscount(0);
                    setCouponCode('');
                    setCouponMessage({ type: '', text: '' });
                    clearAppliedCoupon();
                    couponAppliedRef.current = false;
                  }}
                >
                  Remove
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 rounded-xl border-border px-6 font-semibold text-sm text-brown bg-surface-elevated"
                  onClick={() => handleApplyCoupon()}
                  disabled={couponLoading || !couponCode}
                >
                  {couponLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Apply'}
                </Button>
              )}
            </div>
            {couponMessage.text && (
              <p className={`text-xs font-semibold ${couponMessage.type === 'success' ? 'text-success' : 'text-destructive'}`}>
                {couponMessage.text}
              </p>
            )}
          </section>

          <Button
            type="submit"
            className="w-full h-14 rounded-2xl bg-sage hover:bg-brown text-cream text-lg font-semibold shadow-warm transition-colors hidden lg:flex border-none"
            disabled={loading}
          >
            {loading ? <Loader2 className="animate-spin" /> : `Confirm Order · ৳${finalTotal.toFixed(2)}`}
          </Button>
        </form>

        {/* Order Summary */}
        <aside className={`space-y-6 ${showMobileItems ? 'block' : 'hidden lg:block'}`}>
          <Card className="rounded-3xl border-border shadow-soft overflow-hidden bg-surface-elevated">
            <CardHeader className="bg-cream-highlight border-b border-border p-6">
              <CardTitle className="text-2xl font-serif text-brown">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between items-center gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-border relative bg-cream-highlight">
                        {item.image ? (
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="60px" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                            <ShoppingBag className="w-5 h-5" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-brown truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold text-brown shrink-0">
                      ৳{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-border text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>৳{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{fulfillmentType === 'pickup' ? 'Pickup' : 'Delivery'}</span>
                  <span>{shippingFee === 0 ? 'Free' : `৳${shippingFee.toFixed(2)}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-success font-semibold">
                    <span>Discount ({discount}%)</span>
                    <span>-৳{discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-2xl font-serif text-brown pt-4 border-t border-border">
                  <span>Total Due</span>
                  <span>৳{finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>

        {/* Mobile Sticky Confirmation Bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-surface-elevated/95 backdrop-blur-xl border-t border-border z-[40] shadow-warm">
          <Button
            type="button"
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full h-14 rounded-2xl bg-sage hover:bg-brown text-cream font-semibold text-base border-none"
          >
            {loading ? <Loader2 className="animate-spin" /> : `Confirm Order · ৳${finalTotal.toFixed(2)}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
