"use client";

import React from 'react';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import Title from './Title';

const Pricing = () => {
  const pricingPlans = [
    {
      name: 'Free',
      price: '₹0',
      period: 'forever',
      description: 'For testing the editor and your first applications.',
      badge: null,
      isPopular: false,
      btnText: 'Get started free',
      btnClass: 'border border-stone-300 text-stone-900 hover:bg-stone-100',
      features: [
        '2 tailored resumes total',
        'Paste job text or link',
        '1 web search try',
        'ATS score & top 3 missing keywords',
        'All 4 resume templates',
        'Clean A4 PDF download',
        '1 saved resume in dashboard',
      ],
      notIncluded: ['Cover letter generator', '.tex LaTeX source export'],
    },
    {
      name: 'Monthly Pass',
      price: '₹199',
      period: '30 days',
      description: 'For active job searches and fresh graduates.',
      badge: 'Recommended',
      isPopular: true,
      btnText: 'Get 30-day pass',
      btnClass: 'bg-[#15803D] hover:bg-[#166534] text-white',
      features: [
        '10 tailored resumes per month',
        'Job-title web search included',
        '10 company web searches per month',
        'Full ATS breakdown & all missing keywords',
        'All templates + early format access',
        'Matching cover letter per tailoring',
        'Unlimited A4 PDF downloads',
        '10 saved resumes',
        '.tex LaTeX source export included',
      ],
      notIncluded: [],
    },
    {
      name: 'Lifetime',
      price: '₹1,499',
      period: 'one-time',
      description: 'Limited to the first 100 buyers.',
      badge: 'Founder offer',
      isPopular: false,
      btnText: 'Claim founder offer',
      btnClass: 'bg-[#171614] hover:bg-stone-800 text-white',
      features: [
        '20 tailored resumes per month',
        '20 company web searches per month',
        'Full ATS breakdown & keyword sources',
        'All templates with priority access',
        'Matching cover letter per tailoring',
        'Unlimited A4 PDF downloads',
        '25 saved resumes',
        '.tex LaTeX source export included',
        'No recurring subscriptions',
      ],
      notIncluded: [],
    },
  ];

  return (
    <section
      id="pricing"
      className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 border-t border-stone-200/80 scroll-mt-12"
    >
      <ScrollReveal>
        <Title
          title="Simple, transparent pricing"
          description="Start free and upgrade only when you need more tailored runs, cover letters, or LaTeX source export."
        />
      </ScrollReveal>

      <div className="max-w-5xl mx-auto w-full mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {pricingPlans.map((plan, index) => (
          <ScrollReveal key={plan.name} delay={index * 60} className="flex flex-col h-full">
            <div
              className={`flex flex-col h-full rounded-xl p-6 bg-white border ${
                plan.isPopular ? 'border-[#15803D]' : 'border-stone-200/90'
              }`}
            >
              <div className="flex items-center justify-between min-h-[28px]">
                <h3 className="text-lg font-medium text-[#171614]">{plan.name}</h3>
                {plan.badge && (
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-md ${
                      plan.isPopular
                        ? 'bg-emerald-50 text-[#15803D] border border-emerald-200/80'
                        : 'bg-stone-100 text-stone-700 border border-stone-200'
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
              </div>

              <p className="text-xs text-stone-500 mt-2 min-h-[32px]">{plan.description}</p>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="font-mono-tabular text-3xl font-medium text-[#171614] tracking-tight">
                  {plan.price}
                </span>
                <span className="text-stone-500 text-xs">/ {plan.period}</span>
              </div>

              <hr className="border-t border-stone-200/80 w-full my-5" />

              <ul className="flex flex-col gap-2.5 grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-stone-700 leading-snug">
                    <Check size={16} strokeWidth={1.5} className="text-[#15803D] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}

                {plan.notIncluded.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-stone-400 leading-snug">
                    <X size={16} strokeWidth={1.5} className="text-stone-400 shrink-0 mt-0.5" />
                    <span className="line-through">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/app"
                className={`mt-8 w-full text-center py-2.5 rounded-lg font-medium text-sm transition-colors block ${plan.btnClass}`}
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
