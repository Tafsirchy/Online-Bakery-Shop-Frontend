'use client';

import { useEffect, useState, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useStoreSettings } from '@/lib/useStoreSettings';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ShoppingBasket,
  LogOut,
  Menu,
  Heart,
  LayoutDashboard,
  Search,
  X,
  Wheat,
  Phone,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';

const emptySubscribe = () => () => {};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const settings = useStoreSettings();
  const { user, logout, hasHydrated, checkAuth } = useAuthStore();
  const { getTotalItems, clearAppliedCoupon } = useCartStore();
  const { wishlist, fetchWishlist, clearWishlist } = useWishlistStore();
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const searchInputRef = useRef(null);
  const lastScrollYRef = useRef(0);

  const safeCartCount = isMounted ? getTotalItems() : 0;
  const safeWishlistCount = isMounted ? wishlist?.length || 0 : 0;

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 12);

      // Keep navbar visible near top, or while search / mobile drawer is open
      if (currentY < 80 || searchOpen || isOpen) {
        setNavHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (delta > 10) {
        setNavHidden(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -10) {
        setNavHidden(false);
        lastScrollYRef.current = currentY;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [searchOpen, isOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const t = setTimeout(() => searchInputRef.current?.focus(), 60);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [searchOpen]);

  useEffect(() => {
    if (!hasHydrated) return;
    const bootstrapAuthData = async () => {
      const currentUser = await checkAuth();
      if (currentUser) {
        await fetchWishlist();
      }
    };
    bootstrapAuthData();
  }, [hasHydrated, checkAuth, fetchWishlist]);

  const getDashboardPath = (role) => {
    if (role === 'admin') return '/admin/products';
    if (role === 'manager') return '/management';
    return '/customer';
  };

  const handleLogout = () => {
    logout();
    clearWishlist();
    clearAppliedCoupon();
    setIsOpen(false);
    toast.info('Logged out. See you soon!');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setSearchQuery('');
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/categories' },
    { name: 'Our Story', path: '/story' },
  ];

  const isDashboard =
    pathname.startsWith('/customer') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/management');

  const userInitial = user?.name?.trim()?.[0]?.toUpperCase() || 'U';

  return (
    <header
      className={`sticky top-0 z-[50] border-b transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform focus-within:translate-y-0 ${
        navHidden ? '-translate-y-full' : 'translate-y-0'
      } ${
        scrolled
          ? 'bg-background/95 backdrop-blur-md border-border shadow-soft'
          : 'bg-background border-border/70'
      }`}
    >
      {/* Keyboard skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[90] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-brown focus:text-cream focus:font-semibold"
      >
        Skip to content
      </a>

      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex justify-between items-center gap-4">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl md:text-2xl font-serif text-brown font-bold tracking-tight whitespace-nowrap shrink-0 group"
        >
          <span className="w-9 h-9 rounded-xl bg-brown text-cream flex items-center justify-center shadow-sm transition-colors group-hover:bg-sage">
            <Wheat className="w-5 h-5 text-caramel" aria-hidden="true" />
          </span>
          <span>
            Bakery &amp; <span className="text-caramel-text">Co.</span>
          </span>
        </Link>

        {/* Desktop Nav Links with crisp bottom indicator */}
        {!isDashboard && (
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors ${
                    isActive
                      ? 'text-brown font-semibold'
                      : 'text-muted-foreground hover:text-brown hover:bg-cream-highlight/70'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-3 right-3 -bottom-0.5 h-[2.5px] rounded-full bg-caramel-text"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Right Action Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label={searchOpen ? 'Close search' : 'Search menu'}
            aria-expanded={searchOpen}
            className="w-11 h-11 flex items-center justify-center rounded-xl text-brown hover:text-caramel-text hover:bg-cream-highlight transition-colors"
          >
            {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>

          <Link
            href="/wishlist"
            aria-label={`Wishlist (${safeWishlistCount} items)`}
            className="relative w-11 h-11 flex items-center justify-center rounded-xl text-brown hover:text-caramel-text hover:bg-cream-highlight transition-colors"
          >
            <Heart className="w-5 h-5" aria-hidden="true" />
            {safeWishlistCount > 0 && (
              <span className="absolute top-1 right-1 bg-brown text-cream text-[11px] font-bold min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full border-2 border-background leading-none">
                {safeWishlistCount}
              </span>
            )}
          </Link>

          <motion.div
            key={safeCartCount}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 0.22 }}
          >
            <Link
              href="/cart"
              aria-label={`Shopping basket (${safeCartCount} items)`}
              className="relative w-11 h-11 flex items-center justify-center rounded-xl text-brown hover:text-caramel-text hover:bg-cream-highlight transition-colors"
            >
              <ShoppingBasket className="w-5 h-5" aria-hidden="true" />
              {safeCartCount > 0 && (
                <span className="absolute top-1 right-1 bg-sage text-cream text-[11px] font-bold min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full border-2 border-background leading-none">
                  {safeCartCount}
                </span>
              )}
            </Link>
          </motion.div>

          {/* Account Menu */}
          {isMounted ? (
            user ? (
              <DropdownMenu>
                <DropdownMenuTrigger
                  type="button"
                  aria-label="Open account menu"
                  className="ml-1 w-10 h-10 flex items-center justify-center rounded-full bg-cream-highlight border border-border text-brown font-serif font-bold text-sm hover:bg-brown hover:text-cream transition-colors focus-visible:ring-2 focus-visible:ring-sage"
                >
                  {userInitial}
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  sideOffset={10}
                  className="w-64 rounded-2xl border border-border bg-surface-elevated p-2 shadow-warm z-[80]"
                >
                  <div className="px-3.5 py-3 border-b border-border/70 mb-1">
                    <p className="text-xs font-medium text-muted-foreground">{user.name}</p>
                    <p className="text-sm font-semibold text-brown truncate">{user.email}</p>
                  </div>
                  <DropdownMenuItem
                    onClick={() => router.push(getDashboardPath(user.role))}
                    className="cursor-pointer rounded-xl py-2.5 px-3.5 flex items-center gap-3 text-brown hover:bg-cream-highlight transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-sage" aria-hidden="true" />
                    <span className="font-medium text-sm">Dashboard</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer rounded-xl py-2.5 px-3.5 flex items-center gap-3 text-destructive focus:text-destructive focus:bg-destructive-bg transition-colors mt-1"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    <span className="font-semibold text-sm">Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login" className="ml-1 hidden sm:inline-flex">
                <Button className="bg-brown hover:bg-brown-hover text-cream rounded-full px-6 h-10 text-sm font-semibold shadow-soft transition-colors border-none">
                  Sign In
                </Button>
              </Link>
            )
          ) : (
            <div className="ml-1 w-20 h-10 bg-cream-highlight animate-pulse rounded-full hidden sm:block" />
          )}

          {/* Mobile Menu Drawer */}
          <div className="md:hidden shrink-0 ml-0.5">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  aria-label="Open navigation menu"
                  className="p-0 hover:bg-cream-highlight rounded-xl border border-border h-11 w-11 flex items-center justify-center"
                >
                  <Menu className="w-5 h-5 text-brown" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[340px] bg-background border-l border-border p-0">
                <div className="flex flex-col h-full">
                  <div className="p-5 border-b border-border flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-brown text-cream flex items-center justify-center">
                      <Wheat className="w-4 h-4 text-caramel" aria-hidden="true" />
                    </span>
                    <Link
                      href="/"
                      onClick={() => setIsOpen(false)}
                      className="text-xl font-serif text-brown font-bold tracking-tight"
                    >
                      Bakery &amp; <span className="text-caramel-text">Co.</span>
                    </Link>
                  </div>

                  <nav aria-label="Mobile navigation" className="flex-grow py-6 px-4 space-y-1">
                    {navLinks.map((link) => {
                      const isActive = pathname === link.path;
                      return (
                        <Link
                          key={link.path}
                          href={link.path}
                          onClick={() => setIsOpen(false)}
                          aria-current={isActive ? 'page' : undefined}
                          className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-xl font-serif transition-colors ${
                            isActive
                              ? 'bg-cream-highlight text-brown font-bold'
                              : 'text-muted-foreground hover:text-brown hover:bg-cream-highlight/50'
                          }`}
                        >
                          <span>{link.name}</span>
                          {isActive && <span className="w-2 h-2 rounded-full bg-caramel-text" aria-hidden="true" />}
                        </Link>
                      );
                    })}

                    <div className="pt-4 mt-4 border-t border-border space-y-1 px-2">
                      <Link
                        href="/faq"
                        onClick={() => setIsOpen(false)}
                        className="block py-2.5 px-2 text-sm font-medium text-muted-foreground hover:text-brown"
                      >
                        FAQ &amp; Delivery Info
                      </Link>
                      <a
                        href={`tel:${settings.phone}`}
                        className="flex items-center gap-2 py-2.5 px-2 text-sm font-medium text-caramel-text"
                      >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        {settings.phone}
                      </a>
                    </div>
                  </nav>

                  <div className="p-5 bg-cream-highlight border-t border-border space-y-3">
                    {user ? (
                      <>
                        <div className="flex items-center gap-3 pb-2">
                          <div className="w-10 h-10 rounded-full bg-brown text-cream font-serif font-bold flex items-center justify-center shrink-0">
                            {userInitial}
                          </div>
                          <div className="overflow-hidden">
                            <p className="text-sm font-bold text-brown truncate">{user.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                          </div>
                        </div>
                        <Button
                          onClick={() => {
                            setIsOpen(false);
                            router.push(getDashboardPath(user.role));
                          }}
                          className="w-full h-11 rounded-xl bg-brown hover:bg-brown-hover text-cream font-semibold"
                        >
                          Go to Dashboard
                        </Button>
                        <Button
                          variant="outline"
                          onClick={handleLogout}
                          className="w-full h-11 rounded-xl border-destructive/30 text-destructive hover:bg-destructive-bg font-semibold"
                        >
                          Logout
                        </Button>
                      </>
                    ) : (
                      <Link href="/login" onClick={() => setIsOpen(false)} className="block">
                        <Button className="w-full h-12 rounded-xl bg-brown hover:bg-brown-hover text-cream font-semibold">
                          Sign In / Create Account
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Expandable Quick Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-border bg-cream-highlight/95 backdrop-blur-md"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto px-4 md:px-6 py-3 flex items-center gap-2.5"
              role="search"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <label htmlFor="navbar-search-input" className="sr-only">
                  Search breads, cakes, and pastries
                </label>
                <Input
                  ref={searchInputRef}
                  id="navbar-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sourdough, croissants, chocolate cake..."
                  className="h-11 pl-10 rounded-xl bg-surface-elevated border-border text-brown"
                />
              </div>
              <Button
                type="submit"
                className="h-11 px-5 rounded-xl bg-brown hover:bg-brown-hover text-cream font-semibold shrink-0"
              >
                Search
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
