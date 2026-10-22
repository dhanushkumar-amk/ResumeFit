"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';
import Link from 'next/link';
import { Check } from 'lucide-react';

export default function PricingDetailsPage() {
  const plans = [
    {
      name: "Free Tier",
      price: "₹0",
      period: "forever",
      description: "Ideal for testing and your initial applications.",
      badge: null,
      isPopular: false,
      btnText: "Start Free",
      btnClass: "border-2 border-slate-800 text-slate-900 hover:bg-slate-50",
      features: [
        "2 tailored resumes total",
        "Paste job description or link",
        "1 job-title web search",
        "ATS score & top 3 missing keywords",
        "Classic & Modern templates",
        "1 clean PDF download",
        "1 saved resume in dashboard",
      ],
      notIncluded: [
        "Matching cover letter generator",
        ".tex LaTeX source code export",
      ]
    },
    {
      name: "Monthly Pass",
      price: "₹199",
      period: "for 30 days",
      description: "Best for active job hunters & fresh graduates.",
      badge: "Most Popular",
      isPopular: true,
      btnText: "Get 30-Day Pass",
      btnClass: "bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/25",
      features: [
        "10 tailored resumes per month",
        "Job-title web search included",
        "10 company web searches per month",
        "Full ATS breakdown & all missing keywords",
        "All templates + new formats first",
        "1 matching cover letter per tailoring",
        "Unlimited PDF downloads",
        "10 saved resumes",
        ".tex LaTeX source export included",
        "One-time 30-day pass, no auto-renewal",
      ],
      notIncluded: []
    },
    {
      name: "Lifetime Founder",
      price: "₹1,499",
      period: "one-time payment",
      description: "Founder offer: limited to the first 100 buyers.",
      badge: "Founder Offer",
      isPopular: false,
      btnText: "Claim Founder Offer",
      btnClass: "bg-zinc-950 hover:bg-zinc-900 text-white",
      features: [
        "20 tailored resumes per month",
        "20 company web searches per month",
        "Full ATS breakdown & keyword sources",
        "All templates with priority early access",
        "Matching cover letter per tailoring",
        "Unlimited PDF downloads",
        "25 saved resumes",
        ".tex LaTeX source export included",
        "Continuous access for the life of the service",
        "No recurring subscriptions or traps",
      ],
      notIncluded: []
    }
  ];

  return (
    <LegalLayout
      title="Pricing Details & Plan Limits"
      subtitle="Transparent, upfront pricing in Indian Rupees (₹). No hidden surprise paywalls, and absolutely no sneaky auto-renewing subscriptions."
      badge="Honest Pricing Policy"
      effectiveDate="October 2026"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose my-6 items-stretch">
        {plans.map((p, idx) => (
          <div
            key={idx}
            className={`rounded-2xl border-[2.5px] p-6 flex flex-col justify-between bg-white ${
              p.isPopular ? 'border-green-600 shadow-xl shadow-green-600/10' : 'border-slate-200'
            }`}
          >
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-lg text-slate-900">{p.name}</h3>
                {p.badge && (
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-green-100 text-green-700">
                    {p.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mb-4">{p.description}</p>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-extrabold text-slate-900">{p.price}</span>
                <span className="text-xs text-slate-500">/ {p.period}</span>
              </div>
              <hr className="border-slate-100 my-4" />
              <ul className="space-y-2.5 text-xs text-slate-700">
                {p.features.map((feat, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2">
                    <Check size={14} className="text-green-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
                {p.notIncluded.map((feat, fIdx) => (
                  <li key={'not-' + fIdx} className="flex items-start gap-2 text-slate-400 line-through">
                    <span className="shrink-0">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/app"
              className={`mt-6 w-full text-center py-2.5 rounded-xl font-medium text-xs block transition active:scale-95 ${p.btnClass}`}
            >
              {p.btnText}
            </Link>
          </div>
        ))}
      </div>

      <h2>What Counts as One Tailored Resume?</h2>
      <p>
        One tailoring equals <strong>one resume adapted to one specific job description</strong>. Editing details, switching between different LaTeX templates, proofreading, and re-downloading do <strong>not</strong> consume additional tailorings.
      </p>

      <h2>Payment Method & Tax Information</h2>
      <ul>
        <li>Payments are processed securely via <strong>Razorpay</strong>, supporting UPI (Google Pay, PhonePe, Paytm), Net Banking, Credit Cards, and Debit Cards.</li>
        <li>Prices are displayed in Indian Rupees (₹) and include all applicable taxes.</li>
        <li>Refunds are governed by our <a href="/refund" className="text-green-600 font-medium hover:underline">Cancellation and Refund Policy</a>.</li>
      </ul>
    </LegalLayout>
  );
}
