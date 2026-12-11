"use client";

import React from 'react';
import ScrollReveal from './ScrollReveal';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import Navbar from '../Navbar';

const Hero = () => {
  return (
    <>
      <Navbar />

      <section className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal>
              <p className="font-mono-tabular text-xs text-zinc-500 tracking-wide">
                Resume builder · ATS audit · Cover letters · LaTeX export
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-semibold text-[#09090B] leading-[1.06] tracking-[-0.02em] mt-4">
                Tailor your resume to any role in 60 seconds
              </h1>
              <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl mt-5">
                Compare your resume against any job description, surface missing keywords, generate a matching cover letter, and export a printable A4 PDF or LaTeX source.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-8">
                <Link
                  href="/app"
                  className="inline-flex items-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white rounded-lg px-6 h-11 text-sm font-medium transition-colors"
                >
                  <span>Tailor your resume</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </Link>
                <Link
                  href="/ats-score"
                  className="inline-flex items-center gap-2 bg-white hover:bg-zinc-100 border border-zinc-300/90 text-zinc-800 rounded-lg px-5 h-11 text-sm font-medium transition-colors"
                >
                  <span>Check ATS score</span>
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Real Product Moment (A4 Resume + ATS Score Preview) */}
          <div className="lg:col-span-6">
            <ScrollReveal delay={120}>
              <div className="bg-white border border-zinc-200/90 rounded-2xl p-6 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                {/* Top Meta Bar */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-200/80">
                  <div>
                    <p className="text-xs text-zinc-500">Target role</p>
                    <p className="text-sm font-medium text-zinc-900">Backend Engineer · Stripe</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-zinc-500">ATS match</p>
                    <p className="font-mono-tabular text-2xl font-medium text-[#15803D] leading-none mt-0.5">
                      88%
                    </p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-zinc-100 rounded-full overflow-hidden mt-4">
                  <div className="h-full bg-[#15803D] rounded-full" style={{ width: '88%' }} />
                </div>

                {/* Mini A4 Resume Sheet Preview */}
                <div className="mt-5 bg-[#FAFAFA] border border-zinc-200/80 rounded-xl p-5 space-y-4">
                  <div className="flex items-start justify-between border-b border-zinc-200 pb-3">
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">Ananya Iyer</p>
                      <p className="text-xs text-zinc-600 mt-0.5">
                        Backend Engineer · Bengaluru · ananya@iyer.dev
                      </p>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-zinc-500 bg-white border border-zinc-200 px-2 py-0.5 rounded">
                      A4 · 1 page
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-zinc-800">Experience</p>
                    <div className="text-xs text-zinc-600 leading-relaxed space-y-1">
                      <p className="font-medium text-zinc-800">
                        Software Engineer, Razorpay{' '}
                        <span className="font-mono-tabular text-zinc-500 font-normal">
                          2023 – Present
                        </span>
                      </p>
                      <p>
                        Reduced webhook processing latency by 42% using Go workers, Redis streams, and idempotent PostgreSQL transactions.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-200/80 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {['PostgreSQL', 'Distributed Systems', 'Go', 'REST APIs'].map((kw) => (
                        <span
                          key={kw}
                          className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-white border border-zinc-200 text-zinc-700"
                        >
                          <Check size={11} strokeWidth={1.75} className="text-[#15803D]" />
                          {kw}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono-tabular text-[11px] text-zinc-500">
                      +cover_letter.pdf
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
