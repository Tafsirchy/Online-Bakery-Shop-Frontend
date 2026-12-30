'use client';

import { useState, useEffect, useCallback } from 'react';
import axios from '@/lib/axios';
import { useAuthStore } from '@/store/useAuthStore';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  Banknote,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  Package,
} from 'lucide-react';

const CHART_COLORS = ['#556332', '#D4A373', '#4A3728', '#8A9A5B', '#8A5A2B', '#E0D5C1'];

export default function ManagementDashboard() {
  const { user } = useAuthStore();
  const [days, setDays] = useState(7);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
    avgOrderValue: 0,
    lowStockCount: 0,
  });
  const [analytics, setAnalytics] = useState({
    salesSeries: [],
    categoryData: [],
    growthPercent: 0,
    lowStockProducts: [],
  });
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    const canView = user?.role === 'admin' || user?.role === 'manager';
    if (!canView) return;

    setLoading(true);
    try {
      const [statsRes, analyticsRes, productsRes] = await Promise.all([
        axios.get('/orders/stats'),
        axios.get(`/orders/analytics?days=${days}`),
        axios.get('/products?limit=5&sort=-createdAt'),
      ]);
      setStats(statsRes.data?.data || {});
      setAnalytics(analyticsRes.data?.data || { salesSeries: [], categoryData: [], growthPercent: 0, lowStockProducts: [] });
      setRecentProducts(productsRes.data?.data || []);
    } catch (err) {
      console.error('Failed to fetch dashboard data', err);
    } finally {
      setLoading(false);
    }
  }, [user, days]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const growthPositive = (analytics.growthPercent || 0) >= 0;

  return (
    <div className="flex-1 p-4 md:p-8 overflow-y-auto space-y-6 md:space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-3xl font-serif text-brown font-bold">Management Overview</h1>
          <p className="text-muted-foreground text-sm">Live revenue, category performance, and inventory health.</p>
        </div>

        <div className="flex items-center gap-2 bg-cream-highlight p-1 rounded-xl border border-border self-start">
          {[7, 30, 90].map((range) => (
            <Button
              key={range}
              type="button"
              variant="ghost"
              onClick={() => setDays(range)}
              className={`h-9 px-3 rounded-lg text-xs font-semibold ${
                days === range
                  ? 'bg-sage text-cream hover:bg-sage hover:text-cream'
                  : 'text-brown hover:bg-surface-elevated'
              }`}
            >
              {range}d
            </Button>
          ))}
        </div>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
        {loading
          ? [1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 md:h-28 bg-cream-highlight rounded-2xl shimmer border border-border" />
            ))
          : [
              { label: 'Paid Revenue', value: `৳${(stats.totalRevenue || 0).toLocaleString()}`, icon: Banknote, tint: 'bg-success-bg text-success' },
              { label: 'Orders', value: (stats.totalOrders || 0).toLocaleString(), icon: ShoppingBag, tint: 'bg-warning-bg text-warning' },
              { label: 'Members', value: (stats.totalUsers || 0).toLocaleString(), icon: Users, tint: 'bg-cream-highlight text-brown' },
              { label: 'Avg Order', value: `৳${stats.avgOrderValue || 0}`, icon: TrendingUp, tint: 'bg-info-bg text-info' },
            ].map((item) => (
              <Card key={item.label} className="rounded-2xl border border-border shadow-soft bg-surface-elevated">
                <CardContent className="p-4 md:p-5 flex items-center gap-3 md:gap-4">
                  <div className={`w-11 h-11 md:w-12 md:h-12 rounded-xl flex items-center justify-center shrink-0 ${item.tint}`}>
                    <item.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground font-semibold">{item.label}</p>
                    <p className="text-xl md:text-2xl font-serif text-brown font-bold truncate">{item.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="rounded-3xl border border-border shadow-soft p-5 md:p-6 bg-surface-elevated">
          <CardHeader className="p-0 mb-5">
            <CardTitle className="text-xl font-serif text-brown flex items-center justify-between gap-2">
              <span>Revenue ({days} Days)</span>
              <span
                className={`text-xs font-sans font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                  growthPositive ? 'text-success bg-success-bg' : 'text-destructive bg-destructive-bg'
                }`}
              >
                {growthPositive ? '+' : ''}
                {analytics.growthPercent || 0}%
                {growthPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
              </span>
            </CardTitle>
          </CardHeader>
          <div className="h-[260px] w-full">
            {analytics.salesSeries.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.salesSeries}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E0D5C1" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#63554A', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#63554A', fontSize: 12 }} />
                  <Tooltip
                    formatter={(val) => [`৳${val}`, 'Revenue']}
                    contentStyle={{ backgroundColor: '#FFFBF2', borderRadius: '12px', border: '1px solid #E0D5C1', fontSize: '12px' }}
                  />
                  <Bar dataKey="sales" fill="#556332" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
                No completed orders recorded in this period yet.
              </div>
            )}
          </div>
        </Card>

        <Card className="rounded-3xl border border-border shadow-soft p-5 md:p-6 bg-surface-elevated">
          <CardHeader className="p-0 mb-5">
            <CardTitle className="text-xl font-serif text-brown">Revenue by Category</CardTitle>
          </CardHeader>
          {analytics.categoryData.length > 0 ? (
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.categoryData}
                      innerRadius={52}
                      outerRadius={84}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {analytics.categoryData.map((entry, index) => (
                        <Cell key={entry.name} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val) => [`৳${val}`, 'Revenue']}
                      contentStyle={{ backgroundColor: '#FFFBF2', borderRadius: '12px', border: '1px solid #E0D5C1', fontSize: '12px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 sm:flex sm:flex-col gap-2.5 w-full sm:w-44 shrink-0">
                {analytics.categoryData.map((cat, i) => (
                  <div key={cat.name} className="flex items-center gap-2 text-xs">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }} />
                    <span className="text-brown font-medium truncate">
                      {cat.name} (৳{cat.value})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[240px] flex items-center justify-center text-muted-foreground text-sm">
              Category breakdown will populate once orders are placed.
            </div>
          )}
        </Card>
      </div>

      {/* Low Stock Alerts */}
      {analytics.lowStockProducts?.length > 0 && (
        <Card className="rounded-3xl border border-warning/30 bg-warning-bg/50 shadow-soft p-6">
          <CardHeader className="p-0 mb-4 flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-serif text-brown flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" aria-hidden="true" />
              Low Stock Alerts ({analytics.lowStockProducts.length})
            </CardTitle>
            <Link href="/admin/products" className="text-xs font-semibold text-caramel-text hover:underline">
              Restock Items
            </Link>
          </CardHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {analytics.lowStockProducts.map((item) => (
              <div key={item._id} className="bg-surface-elevated border border-border rounded-xl p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-brown truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.category}</p>
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full shrink-0 ${item.stock <= 0 ? 'bg-destructive-bg text-destructive' : 'bg-warning-bg text-warning'}`}>
                  {item.stock <= 0 ? 'Out' : `${item.stock} left`}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recent Products Gallery */}
      <Card className="rounded-3xl border border-border shadow-soft p-6 bg-surface-elevated">
        <CardHeader className="p-0 mb-5 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl font-serif text-brown">Recent Creations</CardTitle>
            <p className="text-xs text-muted-foreground">Latest additions to your catalog</p>
          </div>
          <Link href="/admin/products" className="text-sage font-semibold text-sm hover:underline">
            View All
          </Link>
        </CardHeader>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {recentProducts.map((product) => (
            <Link
              key={product._id}
              href="/admin/products"
              className="group rounded-2xl overflow-hidden border border-border bg-cream-highlight hover:shadow-soft transition-shadow flex flex-col"
            >
              <div className="aspect-square relative bg-cream-highlight overflow-hidden flex items-center justify-center">
                {product.images?.[0] ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Package className="w-8 h-8 text-muted-foreground" aria-hidden="true" />
                )}
              </div>
              <div className="p-3 space-y-0.5 bg-surface-elevated">
                <p className="text-xs font-semibold text-brown truncate">{product.name}</p>
                <p className="text-xs font-bold text-caramel-text">৳{product.price}</p>
              </div>
            </Link>
          ))}
          {recentProducts.length === 0 && (
            <div className="col-span-full h-32 flex items-center justify-center border border-dashed border-border rounded-2xl">
              <p className="text-muted-foreground text-sm">No recent creations found.</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
