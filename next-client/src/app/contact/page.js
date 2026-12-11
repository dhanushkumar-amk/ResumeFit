"use client";

import React, { useState } from 'react';
import LegalLayout from '../../components/LegalLayout';
import { Mail, Phone, MapPin, Clock, ShieldCheck, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../configs/api';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { data } = await api.post('/api/contact', form);
      toast.success(data?.message || 'Your message has been sent. Our support team will respond within 24 hours.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LegalLayout
      title="Contact Us"
      subtitle="We are here to assist you with technical support, billing inquiries, feedback, and grievance resolution."
      badge="Support & Help Desk"
      effectiveDate="October 2026"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 not-prose mb-10">
        {/* Contact Information Card */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-6 sm:p-7 space-y-5">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-200/80 pb-3">
            Company Contact Information
          </h2>

          <div className="flex items-start gap-3.5">
            <div className="size-9 rounded-xl bg-green-100 flex items-center justify-center text-green-700 shrink-0 mt-0.5">
              <MapPin size={18} />
            </div>
            <div>
              <p className="text-xs font-medium text-zinc-500">Registered &amp; operating address</p>
              <p className="text-sm font-medium text-slate-800 leading-snug mt-0.5">
                ResumeFit Technologies<br />
                Coimbatore, Tamil Nadu 641001, India<br />
                Web: resumefit.dhanushkumar.in
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="size-9 rounded-xl bg-green-100 flex items-center justify-center text-green-700 shrink-0 mt-0.5">
              <Mail size={18} />
            </div>
            <div>
              <p className="text-xs font-medium text-zinc-500">Email support</p>
              <a href="mailto:support@resumefit.com" className="text-sm font-medium text-green-600 hover:underline">
                support@resumefit.com
              </a>
              <p className="text-xs text-slate-500 mt-0.5">General queries & payment assistance</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="size-9 rounded-xl bg-green-100 flex items-center justify-center text-green-700 shrink-0 mt-0.5">
              <Phone size={18} />
            </div>
            <div>
              <p className="text-xs font-medium text-zinc-500">Direct phone support</p>
              <p className="text-sm font-medium text-slate-800 mt-0.5">+91 98765 43210</p>
              <p className="text-xs text-slate-500">Available Monday – Saturday, 10:00 AM – 6:00 PM IST</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="size-9 rounded-xl bg-green-100 flex items-center justify-center text-green-700 shrink-0 mt-0.5">
              <Clock size={18} />
            </div>
            <div>
              <p className="text-xs font-medium text-zinc-500">Typical response window</p>
              <p className="text-sm font-medium text-slate-800 mt-0.5">Within 1 to 2 business days</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <div className="flex items-start gap-3.5">
              <div className="size-9 rounded-xl bg-slate-200 flex items-center justify-center text-slate-700 shrink-0">
                <ShieldCheck size={18} />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500">Grievance officer (DPDP Act)</p>
                <p className="text-sm font-semibold text-slate-900 mt-0.5">Dhanush Kumar</p>
                <a href="mailto:grievance@resumefit.com" className="text-xs text-green-600 hover:underline">
                  grievance@resumefit.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-7 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-1">Send Us a Message</h2>
          <p className="text-xs text-slate-500 mb-5">Have a question or need payment assistance? Fill out the form below.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Rahul Sharma"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="e.g. rahul@example.com"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="e.g. Billing assistance / Technical question"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we assist you today? (Please include your Payment ID if inquiring about a transaction)"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium text-sm transition shadow-md shadow-green-600/20 flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
            >
              <Send size={15} />
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </LegalLayout>
  );
}
