'use client';

import { useState, useEffect } from 'react';
import axios from '@/lib/axios';
import { invalidateStoreSettingsCache } from '@/lib/useStoreSettings';
import { SITE_DEFAULTS } from '@/lib/siteConfig';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Save, Store, Truck, Clock, Globe } from 'lucide-react';
import { toast } from 'react-toastify';

export default function AdminSettingsPage() {
  const [form, setForm] = useState(SITE_DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    axios
      .get('/settings')
      .then((res) => {
        if (res.data?.data) {
          setForm({
            ...SITE_DEFAULTS,
            ...res.data.data,
            socialLinks: {
              ...SITE_DEFAULTS.socialLinks,
              ...(res.data.data.socialLinks || {}),
            },
          });
        }
      })
      .catch(() => toast.error('Failed to load store settings.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Number(form.shippingFee) < 0 || Number(form.freeShippingThreshold) < 0) {
      toast.error('Shipping fees cannot be negative.');
      return;
    }

    setSaving(true);
    try {
      await axios.put('/settings', {
        storeName: form.storeName,
        tagline: form.tagline,
        foundingYear: Number(form.foundingYear) || 2024,
        address: form.address,
        phone: form.phone,
        whatsapp: form.whatsapp,
        email: form.email,
        hoursWeekday: form.hoursWeekday,
        hoursWeekend: form.hoursWeekend,
        shippingFee: Number(form.shippingFee) || 0,
        freeShippingThreshold: Number(form.freeShippingThreshold) || 0,
        deliveryRadiusKm: Number(form.deliveryRadiusKm) || 15,
        showOfferSlider: Boolean(form.showOfferSlider),
        socialLinks: form.socialLinks,
      });
      invalidateStoreSettingsCache();
      toast.success('Store settings saved!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-sage animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 md:p-8 overflow-y-auto">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-serif text-brown font-bold">Store Settings</h1>
            <p className="text-sm text-muted-foreground">
              Single source of truth for your storefront, checkout fees, invoices, and contact info.
            </p>
          </div>
          <Button
            type="submit"
            disabled={saving}
            className="bg-sage hover:bg-brown text-cream rounded-xl h-11 px-6 font-semibold"
          >
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save Changes
          </Button>
        </header>

        <Card className="rounded-3xl border border-border bg-surface-elevated shadow-soft">
          <CardHeader>
            <CardTitle className="font-serif text-xl text-brown flex items-center gap-2">
              <Store className="w-5 h-5 text-caramel-text" />
              Brand &amp; Contact
            </CardTitle>
            <CardDescription className="text-muted-foreground">Displayed in the Footer, Contact section, Story page, and PDF invoices.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="set-storeName">Store Name</Label>
              <Input id="set-storeName" value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} className="h-11 rounded-xl bg-cream" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="set-founding">Founding Year</Label>
              <Input id="set-founding" type="number" value={form.foundingYear} onChange={(e) => setForm({ ...form, foundingYear: e.target.value })} className="h-11 rounded-xl bg-cream" />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <Label htmlFor="set-tagline">Tagline</Label>
              <Textarea id="set-tagline" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className="rounded-xl bg-cream min-h-[76px]" />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <Label htmlFor="set-address">Address</Label>
              <Input id="set-address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="h-11 rounded-xl bg-cream" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="set-phone">Phone</Label>
              <Input id="set-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="h-11 rounded-xl bg-cream" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="set-whatsapp">WhatsApp</Label>
              <Input id="set-whatsapp" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} className="h-11 rounded-xl bg-cream" />
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <Label htmlFor="set-email">Public Email</Label>
              <Input id="set-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="h-11 rounded-xl bg-cream" />
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="rounded-3xl border border-border bg-surface-elevated shadow-soft">
            <CardHeader>
              <CardTitle className="font-serif text-xl text-brown flex items-center gap-2">
                <Clock className="w-5 h-5 text-caramel-text" />
                Opening Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="set-weekday">Monday - Friday</Label>
                <Input id="set-weekday" value={form.hoursWeekday} onChange={(e) => setForm({ ...form, hoursWeekday: e.target.value })} className="h-11 rounded-xl bg-cream" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="set-weekend">Saturday - Sunday</Label>
                <Input id="set-weekend" value={form.hoursWeekend} onChange={(e) => setForm({ ...form, hoursWeekend: e.target.value })} className="h-11 rounded-xl bg-cream" />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border border-border bg-surface-elevated shadow-soft">
            <CardHeader>
              <CardTitle className="font-serif text-xl text-brown flex items-center gap-2">
                <Truck className="w-5 h-5 text-caramel-text" />
                Delivery Rules
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="set-fee">Flat Delivery Fee (৳)</Label>
                <Input id="set-fee" type="number" min="0" value={form.shippingFee} onChange={(e) => setForm({ ...form, shippingFee: e.target.value })} className="h-11 rounded-xl bg-cream" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="set-free">Free Delivery Threshold (৳)</Label>
                <Input id="set-free" type="number" min="0" value={form.freeShippingThreshold} onChange={(e) => setForm({ ...form, freeShippingThreshold: e.target.value })} className="h-11 rounded-xl bg-cream" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="set-radius">Delivery Radius (km)</Label>
                <Input id="set-radius" type="number" min="1" value={form.deliveryRadiusKm} onChange={(e) => setForm({ ...form, deliveryRadiusKm: e.target.value })} className="h-11 rounded-xl bg-cream" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-3xl border border-border bg-surface-elevated shadow-soft">
          <CardHeader>
            <CardTitle className="font-serif text-xl text-brown flex items-center gap-2">
              <Globe className="w-5 h-5 text-caramel-text" />
              Social Channels &amp; Promotions
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="set-fb">Facebook URL</Label>
              <Input id="set-fb" value={form.socialLinks?.facebook || ''} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, facebook: e.target.value } })} className="h-11 rounded-xl bg-cream" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="set-ig">Instagram URL</Label>
              <Input id="set-ig" value={form.socialLinks?.instagram || ''} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, instagram: e.target.value } })} className="h-11 rounded-xl bg-cream" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="set-yt">YouTube URL</Label>
              <Input id="set-yt" value={form.socialLinks?.youtube || ''} onChange={(e) => setForm({ ...form, socialLinks: { ...form.socialLinks, youtube: e.target.value } })} className="h-11 rounded-xl bg-cream" />
            </div>
            <label className="md:col-span-3 flex items-center gap-3 pt-2 cursor-pointer text-sm font-medium text-brown">
              <input
                type="checkbox"
                checked={Boolean(form.showOfferSlider)}
                onChange={(e) => setForm({ ...form, showOfferSlider: e.target.checked })}
                className="w-4 h-4 rounded accent-[#556332]"
              />
              Show promotional offer slider on homepage
            </label>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
