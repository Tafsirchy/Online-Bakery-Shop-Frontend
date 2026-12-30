'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useStoreSettings } from '@/lib/useStoreSettings';
import StayInTouchCard from '@/components/shared/StayInTouchCard';
import {
  CheckCircle2,
  Loader2,
  Search,
  SlidersHorizontal,
  Tag,
  RefreshCw,
  AlertCircle,
  X,
  Truck,
} from 'lucide-react';
import axios from '@/lib/axios';
import ProductCard from '@/components/product/ProductCard';
import ProductCardSkeleton from '@/components/product/ProductCardSkeleton';
import Pagination from '@/components/shared/Pagination';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AnimatePresence } from 'framer-motion';

const DEFAULT_MAX_PRICE = 5000;

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const settings = useStoreSettings();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';
  const { appliedCoupon, setAppliedCoupon, getTotalPrice } = useCartStore();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState([0, DEFAULT_MAX_PRICE]);
  const [sortBy, setSortBy] = useState('-averageRating');
  const [categories, setCategories] = useState(['all']);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const productsPerPage = 9;

  useEffect(() => {
    let active = true;
    axios
      .get('/categories')
      .then((res) => {
        if (active) {
          setCategories(['all', ...(res.data?.data || []).map((c) => c.name)]);
        }
      })
      .catch((err) => console.error('Failed to fetch categories', err));
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('appliedCoupon');
      if (stored && !useCartStore.getState().appliedCoupon) {
        setAppliedCoupon(stored);
      }
    } catch {
      // ignore storage access errors
    }
  }, [setAppliedCoupon]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({
        sort: sortBy,
        'price[gte]': String(priceRange[0]),
        'price[lte]': String(priceRange[1]),
        page: String(currentPage),
        limit: String(productsPerPage),
      });
      if (category !== 'all') params.set('category', category);
      if (search.trim()) params.set('search', search.trim());
      if (inStockOnly) params.set('stock[gt]', '0');

      const response = await axios.get(`/products?${params.toString()}`);
      setProducts(response.data?.data || []);
      const total = Number(response.data?.total || 0);
      setTotalItems(total);
      setTotalPages(Math.max(1, Number(response.data?.totalPages || Math.ceil(total / productsPerPage))));
    } catch {
      setError('Could not load products right now. Please check your connection and try again.');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [search, category, priceRange, sortBy, currentPage, inStockOnly]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 280);
    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const syncCategoryUrl = (cat) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === 'all') params.delete('category');
    else params.set('category', cat);
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : '/shop', { scroll: false });
  };

  const resetFilters = () => {
    setPriceRange([0, DEFAULT_MAX_PRICE]);
    setCategory('all');
    setSearch('');
    setInStockOnly(false);
    setCurrentPage(1);
    setIsFilterOpen(false);
    syncCategoryUrl('all');
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setCurrentPage(1);
    syncCategoryUrl(cat);
  };

  const handleSearchChange = (val) => {
    setSearch(val);
    setCurrentPage(1);
  };

  const handlePriceChange = (val) => {
    setPriceRange(val);
    setCurrentPage(1);
  };

  const handleSortChange = (val) => {
    setSortBy(val);
    setCurrentPage(1);
  };

  const activeFilterCount =
    (category !== 'all' ? 1 : 0) +
    (search.trim() ? 1 : 0) +
    (priceRange[1] < DEFAULT_MAX_PRICE ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const cartSubtotal = getTotalPrice();
  const freeThreshold = settings.freeShippingThreshold || 1500;
  const remainingForFree = Math.max(0, freeThreshold - cartSubtotal);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 space-y-8">
      <PaymentSuccessModal />

      {/* Warm Editorial Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1.5">
          <h1 className="text-3xl md:text-5xl font-serif text-brown">
            {category === 'all' ? 'Fresh Bakery Menu' : category}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground max-w-xl">
            Handcrafted daily in Dhaka. Free delivery on orders over {settings.currencySymbol}{freeThreshold}.
          </p>
        </div>

        {/* Live free-delivery prompt when shopper has items */}
        {cartSubtotal > 0 ? (
          <Link
            href="/cart"
            className="inline-flex items-center gap-2.5 bg-cream-highlight border border-border rounded-2xl px-4 py-2.5 text-sm text-brown hover:bg-surface-elevated transition-colors self-start md:self-auto"
          >
            <Truck className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
            <span>
              {remainingForFree > 0 ? (
                <>Add <strong className="text-caramel-text">৳{remainingForFree.toFixed(0)}</strong> for free delivery</>
              ) : (
                <strong className="text-success">Free delivery unlocked!</strong>
              )}
            </span>
          </Link>
        ) : (
          <Link
            href="/categories"
            className="text-sm font-semibold text-caramel-text hover:underline self-start md:self-auto"
          >
            Browse by Collection &rarr;
          </Link>
        )}
      </header>

      {/* Queued coupon notice */}
      {appliedCoupon && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-success-bg border border-success/20 text-success px-4 py-3 rounded-2xl text-sm font-medium">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              Promo code <strong>{appliedCoupon}</strong> is ready and will apply at checkout.
            </span>
          </div>
          <Link href="/checkout" className="underline font-semibold shrink-0">
            Checkout Now
          </Link>
        </div>
      )}

      {/* Wrapping collection chips (keyboard & screen-reader friendly) */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((cat) => {
          const isSelected = category === cat;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 min-h-10 rounded-full text-sm font-semibold transition-colors border focus-visible:ring-2 focus-visible:ring-sage ${
                isSelected
                  ? 'bg-sage text-cream border-sage shadow-sm'
                  : 'bg-surface-elevated text-brown border-border hover:bg-cream-highlight'
              }`}
            >
              {cat === 'all' ? 'All Items' : cat}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col md:flex-row gap-8 lg:gap-10 items-start">
        {/* Sticky Filters Sidebar */}
        <aside className={`w-full md:w-64 shrink-0 md:sticky md:top-24 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
          <div className="bg-cream-highlight p-6 rounded-3xl border border-border shadow-soft space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-serif text-brown flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-caramel-text" aria-hidden="true" />
                Refine
              </h2>
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="md:hidden text-brown text-xs font-semibold px-3 py-1.5 rounded-lg bg-surface-elevated border border-border"
              >
                Done
              </button>
            </div>

            {/* Price Range */}
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <Label className="text-xs font-semibold text-muted-foreground">Max Price</Label>
                <span className="text-sm text-brown font-bold font-serif">৳{priceRange[1]}</span>
              </div>
              <Slider
                value={priceRange}
                max={DEFAULT_MAX_PRICE}
                step={50}
                onValueChange={handlePriceChange}
                aria-label="Maximum price filter"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>৳{priceRange[0]}</span>
                <span>৳{DEFAULT_MAX_PRICE}</span>
              </div>
            </div>

            {/* In stock toggle */}
            <label className="flex items-center gap-3 cursor-pointer text-sm text-brown font-medium py-1">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => {
                  setInStockOnly(e.target.checked);
                  setCurrentPage(1);
                }}
                className="w-4 h-4 rounded accent-[#556332]"
              />
              In stock only
            </label>

            {activeFilterCount > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={resetFilters}
                className="w-full h-11 rounded-xl border-border text-brown text-sm font-medium hover:bg-surface-elevated transition-colors"
              >
                Reset Filters ({activeFilterCount})
              </Button>
            )}
          </div>
        </aside>

        {/* Product Grid Area */}
        <section className="flex-1 space-y-6 min-w-0 w-full">
          {/* Top Search & Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center bg-cream-highlight p-3 rounded-2xl border border-border shadow-soft">
            <div className="flex items-center gap-2.5 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
                <label htmlFor="shop-search" className="sr-only">Search bakery products</label>
                <Input
                  id="shop-search"
                  placeholder="Search breads, cakes, pastries..."
                  className="pl-10 pr-9 h-12 rounded-xl border-border bg-surface-elevated focus-visible:ring-sage text-sm md:text-base"
                  value={search}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
                {search && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => handleSearchChange('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full text-muted-foreground hover:text-brown hover:bg-cream-highlight"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <Button
                type="button"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                aria-label="Toggle filters"
                className="md:hidden h-12 w-12 rounded-xl bg-surface-elevated border border-border text-brown flex items-center justify-center p-0 shrink-0"
              >
                <SlidersHorizontal className="w-5 h-5 text-caramel-text" />
              </Button>
            </div>

            <div className="w-full sm:w-52 shrink-0">
              <Select value={sortBy} onValueChange={handleSortChange}>
                <SelectTrigger className="h-12 rounded-xl border-border bg-surface-elevated text-brown font-medium">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="bg-surface-elevated border-border">
                  <SelectItem value="-averageRating">Top Rated</SelectItem>
                  <SelectItem value="-createdAt">Newest Arrival</SelectItem>
                  <SelectItem value="price">Price: Low to High</SelectItem>
                  <SelectItem value="-price">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Count & Removable Active Filter Chips */}
          {!loading && !error && (
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
              <p>
                Showing <strong className="text-brown">{products.length}</strong> of{' '}
                <strong className="text-brown">{totalItems}</strong> fresh items
              </p>
              {activeFilterCount > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {category !== 'all' && (
                    <button
                      type="button"
                      onClick={() => handleCategoryChange('all')}
                      className="inline-flex items-center gap-1 bg-cream-highlight border border-border px-3 py-1 rounded-full text-xs font-medium text-brown hover:bg-surface-elevated"
                    >
                      {category}
                      <X className="w-3 h-3" aria-hidden="true" />
                      <span className="sr-only">Remove category filter</span>
                    </button>
                  )}
                  {priceRange[1] < DEFAULT_MAX_PRICE && (
                    <button
                      type="button"
                      onClick={() => handlePriceChange([0, DEFAULT_MAX_PRICE])}
                      className="inline-flex items-center gap-1 bg-cream-highlight border border-border px-3 py-1 rounded-full text-xs font-medium text-brown hover:bg-surface-elevated"
                    >
                      Up to ৳{priceRange[1]}
                      <X className="w-3 h-3" aria-hidden="true" />
                      <span className="sr-only">Remove price filter</span>
                    </button>
                  )}
                  {inStockOnly && (
                    <button
                      type="button"
                      onClick={() => setInStockOnly(false)}
                      className="inline-flex items-center gap-1 bg-cream-highlight border border-border px-3 py-1 rounded-full text-xs font-medium text-brown hover:bg-surface-elevated"
                    >
                      In stock
                      <X className="w-3 h-3" aria-hidden="true" />
                      <span className="sr-only">Remove stock filter</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
              {[...Array(6)].map((_, n) => (
                <ProductCardSkeleton key={n} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-16 px-6 bg-destructive-bg rounded-3xl border border-destructive/20 space-y-4">
              <AlertCircle className="w-10 h-10 text-destructive mx-auto" />
              <h2 className="text-xl font-serif text-brown">Something went wrong</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">{error}</p>
              <Button onClick={fetchProducts} className="bg-brown hover:bg-brown-hover text-cream rounded-xl h-11 px-6">
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </div>
          ) : products.length > 0 ? (
            <div className="space-y-10">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                <AnimatePresence mode="popLayout">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </AnimatePresence>
              </div>

              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalItems={totalItems}
                  itemsPerPage={productsPerPage}
                  onPageChange={(page) => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              )}
            </div>
          ) : (
            <div className="text-center py-16 px-6 bg-cream-highlight rounded-3xl border border-dashed border-border space-y-4">
              <h2 className="text-2xl font-serif text-brown">No treats match those filters</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                Try clearing a filter—or message our bakers if you&apos;re looking for a special custom bake.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <Button
                  className="bg-brown hover:bg-brown-hover text-cream rounded-xl h-11 px-6"
                  onClick={resetFilters}
                >
                  Clear All Filters
                </Button>
                <Link href="/#contact">
                  <Button variant="outline" className="border-border text-brown hover:bg-surface-elevated rounded-xl h-11 px-6">
                    Request Custom Order
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Bottom retention & custom order card */}
      <StayInTouchCard
        title="Looking for Something Freshly Customized?"
        description="Sold out of your favorite loaf or planning a custom celebration cake? Chat with our bakery or sign up for weekly batch alerts."
        className="mt-8"
      />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 text-sage animate-spin" />
            <p className="text-muted-foreground font-serif text-lg">Opening the bakery...</p>
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}

function PaymentSuccessModal() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { clearCart } = useCartStore();
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('Finalizing your order...');
  const [isDismissed, setIsDismissed] = useState(false);

  const isSuccess = searchParams.get('payment_success');
  const isCodSuccess = searchParams.get('cod_success');
  const orderId = searchParams.get('orderId');
  const sessionId = searchParams.get('session_id');
  const shouldShowModal = !isDismissed && (isCodSuccess === 'true' || isSuccess === 'true') && !!orderId;

  const isError =
    message.toLowerCase().includes('not authorized') ||
    message.toLowerCase().includes('pending') ||
    message.toLowerCase().includes('failed');

  useEffect(() => {
    if (!shouldShowModal) return;

    if (isCodSuccess === 'true' && orderId) {
      clearCart();
      Promise.resolve().then(() => {
        setMessage('Order placed successfully! You will pay via Cash on Delivery when it arrives.');
        setIsLoading(false);
      });
    } else if (isSuccess === 'true' && orderId && sessionId) {
      axios
        .put(`/orders/${orderId}/mark-paid`, { sessionId })
        .then(() => {
          clearCart();
          setMessage('Payment successful! Your order is confirmed and now processing.');
        })
        .catch((err) => {
          setMessage(err.response?.data?.message || 'Payment was received, but confirmation is pending.');
        })
        .finally(() => setIsLoading(false));
    }
  }, [shouldShowModal, isSuccess, isCodSuccess, orderId, sessionId, clearCart]);

  const handleClose = () => {
    setIsDismissed(true);
    router.replace('/shop', { scroll: false });
  };

  return (
    <Dialog open={shouldShowModal} onOpenChange={(open) => { if (!open) handleClose(); }}>
      <DialogContent className="max-w-lg rounded-3xl p-8 border border-border shadow-warm bg-cream">
        <DialogHeader className="text-center items-center space-y-4">
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center ${
              isError ? 'bg-warning-bg text-warning' : 'bg-success-bg text-success'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-8 h-8 animate-spin" />
            ) : (
              <CheckCircle2 className="w-9 h-9" />
            )}
          </div>
          <DialogTitle className="text-3xl font-serif text-brown">
            {isError ? 'Status Update' : isCodSuccess === 'true' ? 'Order Confirmed' : 'Payment Success'}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-base leading-relaxed">
            {isLoading ? 'Finalizing your order details...' : message}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 pt-4">
          <Link href="/customer" className="w-full">
            <Button className="w-full rounded-xl bg-sage hover:bg-brown text-cream h-12 text-base font-semibold border-none">
              View My Orders
            </Button>
          </Link>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="w-full rounded-xl border-border hover:bg-cream-highlight h-12 text-base font-medium text-brown"
          >
            Continue Shopping
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
