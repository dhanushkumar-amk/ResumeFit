"use client";

import React from 'react';
import Link from 'next/link';
import { Zap } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const Pricing = () => {
  const pricingPlans = [
    {
      name: "Free",
      price: "₹0",
      period: "forever",
      description: "Ideal for testing and your first job applications.",
      badge: null,
      isPopular: false,
      btnText: "Get Started Free",
      btnClass: "border-2 border-zinc-900 text-zinc-900 hover:bg-zinc-50",
      animation: "fade-up",
      delay: 100,
      features: [
        "2 tailored resumes total",
        "Job input: Paste text or link",
        "1 web search try",
        "ATS score & top 3 missing keywords",
        "Classic & Modern templates",
        "1 clean PDF download",
        "1 saved resume in dashboard",
      ],
      notIncluded: [
        "Cover letter generator",
        ".tex LaTeX source export",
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
      animation: "zoom-in",
      delay: 200,
      features: [
        "10 tailored resumes per month",
        "Job-title web search included",
        "10 company web searches per month",
        "Full ATS breakdown & all missing keywords",
        "All templates + new formats first",
        "1 matching cover letter per tailoring",
        "Unlimited PDF downloads",
        "10 saved resumes",
        ".tex source export included",
      ],
      notIncluded: []
    },
    {
      name: "Lifetime",
      price: "₹1,499",
      period: "one-time payment",
      description: "Founder offer: limited to the first 100 buyers.",
      badge: "Founder Offer",
      isPopular: false,
      btnText: "Claim Founder Offer",
      btnClass: "bg-zinc-950 hover:bg-zinc-900 text-white",
      animation: "fade-up",
      delay: 300,
      features: [
        "20 tailored resumes per month",
        "20 company web searches per month",
        "Full ATS breakdown & keyword sources",
        "All templates with priority early access",
        "Matching cover letter per tailoring",
        "Unlimited PDF downloads",
        "25 saved resumes",
        ".tex source export included",
        "No recurring subscriptions or traps",
      ],
      notIncluded: []
    }
  ];

  return (
    <section id="pricing" className="w-full bg-white py-20 px-4 flex flex-col items-center scroll-mt-12 overflow-hidden">
      <ScrollReveal animation="fade-up" className="flex flex-col items-center">
        <div className="flex items-center gap-2 text-sm text-green-600 bg-green-400/10 rounded-full px-6 py-1.5 mb-4">
          <Zap width={14} className="stroke-green-600" />
          <span>Honest Pricing • No Hidden Traps</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-semibold text-zinc-900 text-center tracking-tight">
          Simple, Transparent Pricing
        </h2>
        <p className="text-sm md:text-base text-zinc-600 mt-3 text-center max-w-xl">
          Tailor your resume in 60 seconds with zero surprise paywalls. Start free, upgrade only when you need more runs.
        </p>
      </ScrollReveal>

      {/* Cards Grid */}
      <div className="max-w-[1120px] mx-auto w-full mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {pricingPlans.map((plan, index) => (
          <ScrollReveal
            key={index}
            animation={plan.animation}
            delay={plan.delay}
            className="flex flex-col h-full"
          >
            <div
              className={`flex flex-col h-full border-[2.5px] ${
                plan.isPopular
                  ? 'border-green-600 shadow-xl shadow-green-600/10 relative scale-100 lg:-translate-y-2'
                  : 'border-slate-200 hover:border-slate-300 shadow-sm'
              } rounded-2xl p-6 md:p-7 bg-white transition-all duration-200 relative`}
            >
              <div className="flex items-center justify-between min-h-[30px]">
                <h3 className="text-xl font-bold text-zinc-900">{plan.name}</h3>
                {plan.badge && (
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      plan.isPopular
                        ? 'bg-green-100 text-green-700 border border-green-300'
                        : 'bg-zinc-100 text-zinc-700 border border-zinc-300'
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
              </div>

              <p className="text-xs text-zinc-500 mt-2 min-h-[32px]">{plan.description}</p>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold text-zinc-900 tracking-tight">{plan.price}</span>
                <span className="text-zinc-500 text-sm font-medium">/ {plan.period}</span>
              </div>

              <hr className="border-t border-zinc-200 w-full my-5" />

              <ul className="flex flex-col gap-3 grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-800 leading-snug">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="shrink-0 mt-0.5"
                    >
                      <path
                        d="M14.534 6.664a6.666 6.666 0 1 1-3.2-4.444"
                        stroke="#16a34a"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="m6 7.33 2 2 6.667-6.666"
                        stroke="#16a34a"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}

                {plan.notIncluded && plan.notIncluded.map((feature, idx) => (
                  <li key={'not-' + idx} className="flex items-start gap-2.5 text-sm text-zinc-400 line-through leading-snug">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="shrink-0 mt-0.5 opacity-50"
                    >
                      <circle cx="8" cy="8" r="6.666" stroke="#9ca3af" strokeWidth="1.4" />
                      <path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="#9ca3af" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/app"
                className={`mt-8 w-full text-center py-3 rounded-full font-medium text-sm transition-all duration-200 block cursor-pointer active:scale-95 ${plan.btnClass}`}
              >
                {plan.btnText}
              </Link>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
