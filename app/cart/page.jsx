'use client';

import { useSyncExternalStore } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const emptySubscribe = () => () => {};

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, appliedCoupon, clearAppliedCoupon } = useCartStore();
  const settings = useStoreSettings();
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  if (!isMounted) {
    return null;
  }

  const totalPrice = getTotalPrice();
  const freeThreshold = settings.freeShippingThreshold || 1500;
  const remainingForFreeShipping = Math.max(0, freeThreshold - totalPrice);
  const freeShippingProgress = Math.min(100, (totalPrice / freeThreshold) * 100);

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-5">
        <div className="w-20 h-20 bg-cream-highlight rounded-full flex items-center justify-center border border-border">
          <ShoppingBag className="w-10 h-10 text-caramel-text" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-serif text-brown">Your basket is empty</h1>
        <p className="text-muted-foreground max-w-sm">
          Looks like you haven&apos;t added any fresh treats yet. Explore today&apos;s bakes!
        </p>
        <Link href="/shop">
          <Button className="bg-brown hover:bg-brown-hover text-cream px-8 h-12 rounded-xl font-semibold">
            Browse Shop
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 pb-32 md:pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl md:text-4xl font-serif text-brown">Your Shopping Basket</h1>
        <Link href="/shop" className="text-sm font-semibold text-caramel-text hover:underline flex items-center gap-1.5">
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>
      </div>

      {/* Free delivery meter */}
      <div className="mb-8 bg-cream-highlight border border-border rounded-2xl p-4 md:p-5 space-y-2.5">
        <p className="text-sm font-medium text-brown">
          {remainingForFreeShipping > 0 ? (
            <>
              Add <strong className="text-caramel-text">৳{remainingForFreeShipping.toFixed(0)}</strong> more for <strong>free delivery</strong> across Dhaka!
            </>
          ) : (
            <span className="text-success font-semibold">You&apos;ve unlocked free delivery on this order!</span>
          )}
        </p>
        <div className="w-full h-2 bg-border/60 rounded-full overflow-hidden">
          <div
            className="h-full bg-sage rounded-full transition-all duration-500"
            style={{ width: `${freeShippingProgress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map((item) => {
              const atMaxStock = item.stock !== undefined && item.quantity >= item.stock;
              return (
                <motion.div
                  key={item.productId}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 md:p-5 bg-surface-elevated rounded-2xl border border-border shadow-soft"
                >
                  <div className="flex gap-4 items-center flex-1 min-w-0">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-cream-highlight rounded-xl overflow-hidden shrink-0 border border-border relative">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="100px" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <ShoppingBag className="w-6 h-6" />
                        </div>
                      )}
                    </div>

                    <div className="flex-grow space-y-1 min-w-0">
                      <Link href={`/product/${item.productId}`}>
                        <h2 className="text-lg font-serif text-brown leading-tight hover:text-caramel-text transition-colors truncate">
                          {item.name}
                        </h2>
                      </Link>
                      <p className="text-caramel-text font-bold text-sm">৳{item.price}</p>
                      {item.stock !== undefined && (
                        <p className="text-xs text-muted-foreground">{item.stock} available in stock</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-none border-border">
                    <div className="flex items-center gap-1 bg-cream-highlight p-1 rounded-xl border border-border">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="w-11 h-11 flex items-center justify-center rounded-lg hover:bg-surface-elevated text-brown disabled:opacity-40 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-bold text-sm text-brown" aria-live="polite">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        disabled={atMaxStock}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="w-11 h-11 flex items-center justify-center rounded-lg hover:bg-surface-elevated text-brown disabled:opacity-40 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId)}
                      aria-label={`Remove ${item.name} from cart`}
                      className="w-11 h-11 flex items-center justify-center rounded-xl bg-destructive-bg text-destructive hover:bg-destructive hover:text-cream transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-brown p-7 rounded-3xl shadow-warm text-cream space-y-6 sticky top-24 hidden md:block">
            <h2 className="text-2xl font-serif text-cream">Order Summary</h2>

            {appliedCoupon && (
              <div className="flex items-center justify-between bg-cream/10 border border-cream/20 rounded-xl px-3.5 py-2.5 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-caramel">
                  <Tag className="w-3.5 h-3.5" />
                  Coupon: {appliedCoupon}
                </span>
                <button
                  type="button"
                  onClick={clearAppliedCoupon}
                  className="text-cream/80 hover:text-cream underline"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="space-y-3 text-cream/90 pt-4 border-t border-cream/15 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>৳{totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Delivery</span>
                <span className="font-semibold text-caramel">
                  {remainingForFreeShipping <= 0 ? 'Free' : `৳${settings.shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between text-xl font-serif text-cream pt-4 border-t border-cream/15">
                <span>Total</span>
                <span>৳{(totalPrice + (remainingForFreeShipping <= 0 ? 0 : settings.shippingFee)).toFixed(2)}</span>
              </div>
            </div>

            <Link href="/checkout" className="block w-full">
              <Button className="w-full h-14 rounded-2xl bg-caramel hover:bg-cream text-brown font-bold text-base group border-none transition-colors">
                Proceed to Checkout
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Mobile Sticky Summary Bar */}
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-surface-elevated/95 backdrop-blur-xl md:hidden border-t border-border z-[40] shadow-warm">
            <div className="max-w-md mx-auto flex items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-xs text-muted-foreground font-semibold">Estimated Total</span>
                <span className="text-xl font-serif text-brown font-bold leading-tight">
                  ৳{(totalPrice + (remainingForFreeShipping <= 0 ? 0 : settings.shippingFee)).toFixed(2)}
                </span>
              </div>
              <Link href="/checkout" className="flex-1">
                <Button className="w-full h-12 rounded-xl bg-sage hover:bg-brown text-cream font-semibold text-sm border-none">
                  Proceed to Checkout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
