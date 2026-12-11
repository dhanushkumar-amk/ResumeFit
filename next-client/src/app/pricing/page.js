"use client";

import React from 'react';
import Link from 'next/link';
import { 
  HelpCircle, 
  ShieldCheck, 
  CreditCard, 
  RefreshCw, 
  ArrowRight
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Pricing from '../../components/home/Pricing';
import Footer from '../../components/home/Footer';

export default function PricingPage() {
  const faqs = [
    {
      q: "What counts as one tailored resume?",
      a: "One tailoring equals adapting your resume to one specific job description or role. Switching between templates, editing your details, proofreading, and re-downloading PDFs do not consume any extra tailorings."
    },
    {
      q: "Are there any sneaky recurring subscriptions?",
      a: "Never. We strongly believe job hunters shouldn't be trapped in zombie subscriptions. All paid plans are strictly one-time payments with zero automatic renewals."
    },
    {
      q: "Which payment methods are accepted?",
      a: "We support 100% secure checkouts via Razorpay, including UPI (Google Pay, PhonePe, Paytm, CRED), Net Banking across 50+ Indian banks, and all major Credit and Debit cards."
    },
    {
      q: "Are taxes included in the prices?",
      a: "Yes. The prices you see (₹0, ₹199, ₹1,499) are completely transparent and all-inclusive. You will never encounter unexpected fees or taxes added at checkout."
    },
    {
      q: "Can I export the raw LaTeX source code?",
      a: "Yes! Both the Monthly Pass and Lifetime Founder plans include full .tex LaTeX source export, allowing you to edit offline in Overleaf or TeXstudio whenever you need."
    },
    {
      q: "What if I need help or have questions?",
      a: "Our team is based in Coimbatore, Tamil Nadu. Reach out anytime at support@resumefit.com and we will assist you promptly within 24 hours."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 flex flex-col justify-between selection:bg-emerald-100 selection:text-emerald-900">
      {/* Universal Global Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="grow">
        {/* Exact Home Pricing Section Component */}
        <Pricing />

        {/* Transparent Guarantee Badges */}
        <section className="max-w-5xl mx-auto px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-xl bg-white border border-stone-200/90">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#F2F0EB] border border-stone-200/80 text-stone-700 shrink-0">
                <RefreshCw size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-stone-900">No auto-renewals</h4>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  Pay once for 30 days or Lifetime. We will never silently rebill your card or UPI handle.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-lg bg-[#F2F0EB] border border-stone-200/80 text-stone-700 shrink-0">
                <CreditCard size={18} strokeWidth={1.5} />
              </div>
              <div>
                <h4 className="text-sm font-medium text-stone-900">Transparent pricing</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  All prices in Indian Rupees (₹) with all taxes included. Zero convenience or gateway surcharges.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-green-100 text-green-700 shrink-0">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">ATS Optimization</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Industry standard LaTeX typesetting engineered to score 85%+ on modern recruiting algorithms.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Frequently Asked Questions */}
        <section className="max-w-[1120px] mx-auto px-6 py-16">
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-100/70 px-3.5 py-1 rounded-full mb-3">
              <HelpCircle size={13} />
              <span>Got Questions?</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-2">
              Everything you need to know about our plans, payments, and tailoring limits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="p-5 rounded-xl border border-slate-200/90 bg-white hover:border-slate-300 transition-colors"
              >
                <h4 className="text-sm font-bold text-slate-900 mb-2">{faq.q}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          {/* Quick Support Callout */}
          <div className="mt-12 text-center text-xs text-slate-500">
            <span>Have a specific billing question? </span>
            <Link href="/contact" className="text-green-600 font-semibold hover:underline inline-flex items-center gap-0.5">
              <span>Contact our team in Coimbatore</span>
              <ArrowRight size={11} />
            </Link>
          </div>
        </section>
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
