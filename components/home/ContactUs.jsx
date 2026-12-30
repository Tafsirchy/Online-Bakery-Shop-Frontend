'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare, CheckCircle2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'react-toastify';
import axios from '@/lib/axios';
import { useStoreSettings } from '@/lib/useStoreSettings';

export default function ContactUs() {
  const settings = useStoreSettings();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    { icon: Phone, title: 'Phone', detail: settings.phone },
    { icon: MessageSquare, title: 'WhatsApp', detail: settings.whatsapp },
    { icon: Mail, title: 'Email', detail: settings.email },
    { icon: MapPin, title: 'Our Shop', detail: settings.address },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill in your name, email, and message.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post('/contact', form);
      toast.success(res.data?.message || 'Message sent successfully!');
      setForm({ name: '', email: '', subject: '', message: '' });
      setSubmitted(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not send message right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Contact info cards */}
          <div className="space-y-8">
            <div className="space-y-3 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-serif text-brown leading-tight">Get In Touch</h2>
              <p className="text-muted-foreground text-base leading-relaxed max-w-lg mx-auto lg:mx-0">
                Have a question or want to place a custom celebration cake order? Drop us a message and our bakers will reply soon.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-surface-elevated p-6 rounded-2xl border border-border flex flex-col items-start space-y-3 shadow-soft"
                >
                  <div className="w-11 h-11 bg-cream-highlight text-caramel-text rounded-xl flex items-center justify-center">
                    <info.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-sans font-semibold text-brown text-sm">{info.title}</h3>
                    <p className="text-sm text-muted-foreground break-words mt-0.5">{info.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-elevated border border-border rounded-3xl p-6 md:p-10 shadow-soft"
          >
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-success-bg text-success flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-serif text-brown">Message Received</h3>
                <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                  Thank you for writing to us. We&apos;ll get back to you as soon as our next batch leaves the oven.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  className="rounded-xl border-border text-brown hover:bg-cream-highlight min-h-11"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="text-sm font-semibold text-brown">Name</Label>
                    <Input
                      id="contact-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="h-12 rounded-xl border-border bg-cream focus-visible:ring-sage"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email" className="text-sm font-semibold text-brown">Email</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="email@example.com"
                      className="h-12 rounded-xl border-border bg-cream focus-visible:ring-sage"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-subject" className="text-sm font-semibold text-brown">Subject</Label>
                  <Input
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="What is this about?"
                    className="h-12 rounded-xl border-border bg-cream focus-visible:ring-sage"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="text-sm font-semibold text-brown">Message</Label>
                  <Textarea
                    id="contact-message"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help you?"
                    className="min-h-[130px] rounded-xl border-border bg-cream focus-visible:ring-sage"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 rounded-xl bg-brown hover:bg-brown-hover text-cream text-base font-semibold shadow-soft transition-colors border-none"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
