import { Clock, ChefHat, Truck, CheckCircle2, XCircle } from 'lucide-react';

// Unified warm-harmonized status metadata for Customer & Admin views
export const ORDER_STATUS_META = {
  Pending: {
    label: 'Pending',
    badgeClass: 'bg-warning-bg text-warning border border-warning/20',
    icon: Clock,
  },
  Processing: {
    label: 'Processing',
    badgeClass: 'bg-info-bg text-info border border-info/20',
    icon: ChefHat,
  },
  Shipped: {
    label: 'Shipped',
    badgeClass: 'bg-caramel/20 text-brown border border-caramel/40',
    icon: Truck,
  },
  Delivered: {
    label: 'Delivered',
    badgeClass: 'bg-success-bg text-success border border-success/20',
    icon: CheckCircle2,
  },
  Cancelled: {
    label: 'Cancelled',
    badgeClass: 'bg-destructive-bg text-destructive border border-destructive/20',
    icon: XCircle,
  },
};

export const getOrderStatusMeta = (status) =>
  ORDER_STATUS_META[status] || {
    label: status || 'Unknown',
    badgeClass: 'bg-cream-highlight text-muted-foreground border border-border',
    icon: Clock,
  };
