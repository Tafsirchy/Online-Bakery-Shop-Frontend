// Single source of truth for Bakery & Co. defaults (overridden by live /api/settings)
export const SITE_DEFAULTS = {
  storeName: 'Bakery & Co.',
  tagline: 'Freshly baked artisanal breads, pastries, and cakes made daily in Dhaka.',
  foundingYear: 2024,
  address: '123 Baker Street, Gulshan-2, Dhaka, Bangladesh',
  phone: '+880 1234 567890',
  whatsapp: '+880 1234 567890',
  email: 'hello@bakeryandco.com',
  hoursWeekday: '8:00 AM - 9:00 PM',
  hoursWeekend: '9:00 AM - 10:00 PM',
  shippingFee: 60,
  freeShippingThreshold: 1500,
  deliveryRadiusKm: 15,
  currencySymbol: '৳',
  socialLinks: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
};

export const formatPrice = (amount, symbol = SITE_DEFAULTS.currencySymbol) => {
  const num = Number(amount || 0);
  if (!Number.isFinite(num)) return `${symbol}0`;
  return `${symbol}${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
};
