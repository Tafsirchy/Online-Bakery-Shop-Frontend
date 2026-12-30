'use client';

import Link from 'next/link';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import {
  ShoppingBag,
  User,
  Home,
  LogOut,
  BarChart3,
  Package,
  Users,
  Ticket,
  Sparkles,
  Settings,
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import { toast } from 'react-toastify';

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentTab = searchParams.get('tab') || 'orders';
  const { user, logout } = useAuthStore();
  const { clearWishlist } = useWishlistStore();
  const { clearAppliedCoupon } = useCartStore();

  const managementLinks = [
    { name: 'Analytics', path: '/management', icon: BarChart3 },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Categories', path: '/admin/categories', icon: Sparkles },
    { name: 'Orders', path: '/admin/orders', icon: ShoppingBag },
    ...(user?.role === 'admin' ? [{ name: 'Users', path: '/admin/users', icon: Users }] : []),
    { name: 'Coupons', path: '/admin/coupons', icon: Ticket },
    { name: 'Store Settings', path: '/admin/settings', icon: Settings },
    { name: 'My Orders', path: '/customer?tab=orders', icon: ShoppingBag, tab: 'orders' },
    { name: 'Profile', path: '/customer?tab=profile', icon: User, tab: 'profile' },
  ];

  const customerLinks = [
    { name: 'My Orders', path: '/customer?tab=orders', icon: ShoppingBag, tab: 'orders' },
    { name: 'Profile', path: '/customer?tab=profile', icon: User, tab: 'profile' },
  ];

  const isStaff = user?.role === 'admin' || user?.role === 'manager';
  const links = isStaff ? managementLinks : customerLinks;

  const handleLogout = () => {
    logout();
    clearWishlist();
    clearAppliedCoupon();
    toast.info('Logged out. See you soon!');
    router.push('/');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 bg-brown/40 backdrop-blur-sm z-[50] transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <aside
        className={`
          fixed inset-y-0 left-0 w-64 md:w-72 bg-cream-highlight border-r border-border flex flex-col shrink-0 h-full z-[60] transition-transform duration-300 ease-in-out
          md:relative md:translate-x-0
          ${isOpen ? 'translate-x-0 shadow-warm' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="p-6 pb-4">
          <Link
            href="/"
            onClick={onClose}
            className="text-2xl font-serif text-brown font-bold tracking-tight block mb-4 whitespace-nowrap"
          >
            Bakery &amp; <span className="text-caramel-text">Co.</span>
          </Link>
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-1 h-5 bg-sage rounded-full" aria-hidden="true" />
            <h2 className="text-lg font-sans font-bold text-brown tracking-tight">Dashboard</h2>
          </div>
          <p className="text-xs font-medium text-muted-foreground ml-3 capitalize">
            {user?.role || 'Customer'} Portal
          </p>
        </div>

        <nav aria-label="Dashboard navigation" className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {links.map((link) => {
            const isActive = isStaff
              ? link.tab
                ? pathname === '/customer' && currentTab === link.tab
                : pathname === link.path
              : pathname === '/customer' && currentTab === link.tab;

            return (
              <Link
                key={link.path}
                href={link.path}
                onClick={onClose}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-semibold text-sm ${
                  isActive
                    ? 'bg-sage text-cream shadow-sm'
                    : 'text-brown hover:bg-surface-elevated'
                }`}
              >
                <link.icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mt-auto border-t border-border bg-cream-highlight space-y-2">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-brown hover:bg-surface-elevated font-semibold text-sm transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Store</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-destructive hover:bg-destructive-bg transition-colors w-full text-left font-semibold text-sm"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Logout</span>
          </button>

          <p className="pt-1 text-xs text-muted-foreground text-center">
            Bakery &amp; Co. &copy; {new Date().getFullYear()}
          </p>
        </div>
      </aside>
    </>
  );
}
