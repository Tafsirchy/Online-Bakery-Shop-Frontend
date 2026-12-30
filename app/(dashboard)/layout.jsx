'use client';

import Sidebar from '@/components/dashboard/Sidebar';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { toast } from 'react-toastify';

export default function DashboardLayout({ children }) {
  const { user, isLoading, hasHydrated, checkAuth } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (hasHydrated) {
      checkAuth();
    }
  }, [hasHydrated, checkAuth]);

  const isStaffRoute = pathname.startsWith('/management') || pathname.startsWith('/admin');
  const isAdminOnlyRoute = pathname.startsWith('/admin/users');
  const role = user?.role;
  const isAuthorized =
    !isStaffRoute ||
    (isAdminOnlyRoute ? role === 'admin' : role === 'admin' || role === 'manager');

  useEffect(() => {
    if (!hasHydrated || isLoading) return;
    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    if (!isAuthorized) {
      toast.error('You do not have permission to access that section.');
      router.replace(role === 'manager' ? '/management' : '/customer');
    }
  }, [user, isLoading, hasHydrated, router, pathname, isAuthorized, role]);

  if (!hasHydrated || isLoading || !user || !isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 border-4 border-sage border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden relative">
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-surface-elevated border-b border-border flex items-center justify-between px-4 z-[40]">
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          aria-label="Open dashboard menu"
          className="w-11 h-11 flex items-center justify-center text-brown hover:bg-cream-highlight rounded-xl transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-serif text-brown font-bold text-base">Dashboard</span>
        <div className="w-9 h-9 rounded-full bg-sage/10 flex items-center justify-center text-sage font-bold text-xs border border-sage/20">
          {user.name?.[0]?.toUpperCase() || 'U'}
        </div>
      </div>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="flex-1 overflow-y-auto custom-scrollbar pt-14 md:pt-0">
        {children}
      </main>
    </div>
  );
}
