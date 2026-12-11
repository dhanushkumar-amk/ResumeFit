import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const CallToAction = () => {
  return (
    <ScrollReveal className="w-full px-6 md:px-12 lg:px-20 max-w-7xl mx-auto mt-24">
      <div
        id="cta"
        className="border border-stone-200/90 rounded-2xl bg-white px-8 py-12 sm:px-12 sm:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
      >
        <div className="max-w-lg">
          <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#171614] leading-tight">
            Build an ATS-ready resume and matching cover letter today
          </h2>
          <p className="text-sm text-stone-600 mt-2">
            Start with two free tailored runs. Export clean A4 PDFs or LaTeX source anytime.
          </p>
        </div>

        <Link
          href="/app"
          className="inline-flex items-center gap-2 rounded-lg py-3 px-6 bg-[#15803D] hover:bg-[#166534] transition-colors text-white text-sm font-medium shrink-0"
        >
          <span>Start building free</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </Link>
      </div>
    </ScrollReveal>
  );
};

export default CallToAction;
