import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { submitInquiry } from '../../services/contactService';
import { SectionHeader } from '../ui/SectionHeader';

const projectTypes = [
  'Pharmaceutical Packaging & Branding',
  'Nutraceutical Product Design',
  'Cosmetic & Beauty Packaging',
  'Social Media Creative Suite',
  'Logo & Brand Identity',
  'Brochure / Catalogue / Print Design',
  'Other Creative Project',
];

interface ContactSectionProps {
  onOpenPrivacy: (tab: 'notice' | 'preferences') => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenPrivacy }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: projectTypes[0],
    details: '',
  });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const whatsappUrl = siteConfig.contact.whatsappDigits
    ? `https://wa.me/${siteConfig.contact.whatsappDigits}?text=${encodeURIComponent(
      'Hello! I would like to discuss a graphic design project.'
    )}`
    : null;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.details.trim() || form.details.trim().length < 10) {
      next.details = 'Please share a brief overview of your project (at least 10 characters).';
    }
    if (!consent) {
      next.consent = 'Please confirm your consent so we can process your inquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setFeedback('');
    try {
      const res = await submitInquiry(form);
      if (res.ok) {
        setStatus('success');
        setFeedback(res.message);
        setForm({
          name: '',
          email: '',
          phone: '',
          company: '',
          projectType: projectTypes[0],
          details: '',
        });
        setConsent(false);
      } else {
        setStatus('error');
        setFeedback(res.message);
      }
    } catch {
      setStatus('error');
      setFeedback('Something went wrong. Please try again later.');
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden text-[#111318] pt-10 pb-14 md:pt-12 md:pb-16"
    >
      {/* Matching Desk Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img
          src="/hero-bg.jpg"
          alt="Master Creative Designer Studio Desk Background"
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#07090E]/78 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Contact"
          title="Have a Project in Mind?"
          italicAccent="Let's Create Something Amazing."
          description="Share your packaging, branding, or social media brief below to get started."
          dark
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Contact Details Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 sm:p-7 rounded-3xl glass-light space-y-5">
              <h3 className="font-display text-xl font-semibold">Direct Details</h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#EEF2F7] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#525866] block">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                      className="font-medium text-[#111318] hover:text-[#2563EB] transition-colors break-all"
                    >
                      {siteConfig.contact.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#EEF2F7] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#525866] block">
                      Phone / WhatsApp
                    </span>
                    <a
                      href={`tel:${siteConfig.contact.phonePlaceholder.replace(/\s+/g, '')}`}
                      className="font-medium text-[#111318] hover:text-[#2563EB] transition-colors"
                    >
                      {siteConfig.contact.phonePlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#EEF2F7] text-[#2563EB] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#525866] block">
                      Location
                    </span>
                    <a
                      href="https://maps.app.goo.gl/XeDN3XvpmXKJHmsb8"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#111318] hover:text-[#2563EB] transition-colors"
                    >
                      {siteConfig.contact.locationPlaceholder}
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              ) : (
                <div className="p-3.5 rounded-2xl bg-[#F7F7F5] border border-[#E2E4E9]">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#111318]">
                    <MessageCircle className="w-4 h-4 text-[#16A34A]" />
                    WhatsApp Quick Chat (Ready to Connect)
                  </div>
                  <p className="text-xs text-[#525866] mt-1">
                    Add your number to <code className="font-mono-meta">whatsappDigits</code> in{' '}
                    <code className="font-mono-meta">siteConfig.ts</code> to activate the live button.
                  </p>
                </div>
              )}
            </div>

            {/* Google Map Embed */}
            <div className="rounded-3xl glass-light p-1.5 overflow-hidden flex-1 min-h-[230px] flex">
              <iframe
                title="Master Creative Designer Location — Vadodara, Gujarat"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d548.8982945287681!2d73.20934582365105!3d22.2577988639203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6f3bfa9b35220661%3A0xd28a5029bf715add!2sMaster%20Creative%20Designer!5e0!3m2!1sen!2sin!4v1798657725502!5m2!1sen!2sin"
                className="w-full h-full min-h-[218px] rounded-[20px] border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-3xl glass-light space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#111318] mb-2">
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 rounded-xl border bg-[#F7F7F5] text-sm text-[#111318] placeholder:text-[#8B92A2] focus:bg-white transition-colors ${errors.name ? 'border-red-500' : 'border-[#E2E4E9]'
                    }`}
                />
                {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#111318] mb-2">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className={`w-full px-4 py-3 rounded-xl border bg-[#F7F7F5] text-sm text-[#111318] placeholder:text-[#8B92A2] focus:bg-white transition-colors ${errors.email ? 'border-red-500' : 'border-[#E2E4E9]'
                    }`}
                />
                {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-phone" className="block text-xs font-medium text-[#111318] mb-2">
                  Phone / WhatsApp <span className="text-[#64748B] font-normal">(Optional)</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className={`w-full px-4 py-3 rounded-xl border bg-[#F7F7F5] text-sm text-[#111318] placeholder:text-[#8B92A2] focus:bg-white transition-colors ${errors.phone ? 'border-red-500' : 'border-[#E2E4E9]'
                    }`}
                />
                {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-xs font-medium text-[#111318] mb-2">
                  Company Name
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Brand or agency name"
                  className="w-full px-4 py-3 rounded-xl border border-[#E2E4E9] bg-[#F7F7F5] text-sm text-[#111318] placeholder:text-[#8B92A2] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-type" className="block text-xs font-medium text-[#111318] mb-2">
                Project Type
              </label>
              <select
                id="contact-type"
                value={form.projectType}
                onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-[#E2E4E9] bg-[#F7F7F5] text-sm text-[#111318] focus:bg-white transition-colors"
              >
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-details" className="block text-xs font-medium text-[#111318] mb-2">
                Project Details *
              </label>
              <textarea
                id="contact-details"
                rows={5}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                placeholder="Tell me about your products, packaging dimensions, timeline, or campaign goals..."
                className={`w-full px-4 py-3 rounded-xl border bg-[#F7F7F5] text-sm text-[#111318] placeholder:text-[#8B92A2] focus:bg-white transition-colors resize-y ${errors.details ? 'border-red-500' : 'border-[#E2E4E9]'
                  }`}
              />
              {errors.details && <p className="text-xs text-red-600 mt-1">{errors.details}</p>}
            </div>

            <div>
              <label className="flex items-start gap-2.5 text-xs text-[#334155] leading-relaxed cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (errors.consent) {
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.consent;
                        return next;
                      });
                    }
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-[#CBD5E1] text-[#2563EB] accent-[#2563EB] shrink-0 cursor-pointer"
                />
                <span>
                  I consent to Master Creative Designer collecting and processing my details solely
                  to respond to this inquiry, as described in the{' '}
                  <button
                    type="button"
                    onClick={() => onOpenPrivacy('notice')}
                    className="text-[#2563EB] hover:underline font-medium cursor-pointer"
                  >
                    Privacy Notice
                  </button>{' '}
                  (DPDP Act, 2023). I may request correction or erasure anytime. *
                </span>
              </label>
              {errors.consent && <p className="text-xs text-red-600 mt-1.5">{errors.consent}</p>}
            </div>

            {status === 'success' && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" />
                <span>{feedback}</span>
              </div>
            )}

            {status === 'error' && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#111318] hover:bg-[#2563EB] disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {status === 'submitting' ? 'Sending Inquiry...' : 'Send Project Inquiry'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
