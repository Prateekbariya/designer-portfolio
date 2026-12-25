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
  ExternalLink,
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

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    projectType: projectTypes[0],
    details: '',
  });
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
    if (!form.details.trim() || form.details.trim().length < 10) {
      next.details = 'Please share a brief overview of your project (at least 10 characters).';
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
          company: '',
          projectType: projectTypes[0],
          details: '',
        });
      } else {
        setStatus('error');
        setFeedback(res.message);
      }
    } catch {
      setStatus('error');
      setFeedback('Something went wrong. Please try again later.');
    }
  };

  const socialProfiles = [
    { label: 'Facebook', url: siteConfig.contact.socialLinks.facebook, handle: 'pratik.baria.71' },
    { label: 'Instagram', url: siteConfig.contact.socialLinks.instagram, handle: 'prateek_baria' },
    { label: 'Behance', url: siteConfig.contact.socialLinks.behance, handle: 'Pratik Bariya' },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden text-[#111318] pt-10 pb-14 md:pt-12 md:pb-16"
    >
      {/* Matching Desk Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img
          src="/hero-bg.jpg"
          alt=""
          loading="lazy"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#07090E]/78 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <SectionHeader
          index="08"
          eyebrow="Contact"
          title="Have a Project in Mind?"
          italicAccent="Let's Create Something Amazing."
          description="Share your packaging, branding, or social media brief below to get started."
          dark
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Details Panel */}
          <div className="lg:col-span-5 space-y-6">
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
                    <span className="font-medium text-[#111318]">
                      {siteConfig.contact.locationPlaceholder}
                    </span>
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

            {/* Social Links */}
            <div className="p-6 rounded-3xl glass-light">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[#525866] block mb-4">
                Portfolio &amp; Social Profiles
              </span>
              <div className="space-y-2.5">
                {socialProfiles.map((profile) =>
                  profile.url ? (
                    <a
                      key={profile.label}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl border border-[#E2E4E9] hover:border-[#2563EB] text-sm font-medium text-[#111318] transition-colors"
                    >
                      <span>{profile.label}</span>
                      <span className="inline-flex items-center gap-2 font-mono-meta text-[11px] text-[#525866]">
                        {profile.handle}
                        <ExternalLink className="w-3.5 h-3.5 text-[#2563EB]" />
                      </span>
                    </a>
                  ) : (
                    <div
                      key={profile.label}
                      className="flex items-center justify-between p-3 rounded-xl border border-dashed border-[#D1D5DB] text-sm text-[#525866]"
                    >
                      <span className="font-medium text-[#111318]">{profile.label}</span>
                      <span className="font-mono-meta text-[11px]">{profile.handle}</span>
                    </div>
                  )
                )}
              </div>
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
