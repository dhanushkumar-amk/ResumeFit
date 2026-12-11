"use client";

import React from 'react';
import Link from 'next/link';
import Navbar from './Navbar';
import Footer from './home/Footer';

export default function LegalLayout({
  title,
  subtitle,
  badge = "Policy Document",
  effectiveDate = "October 2026",
  children
}) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-zinc-800 flex flex-col justify-between selection:bg-emerald-100 selection:text-emerald-900">
      {/* Universal Global Navbar */}
      <Navbar />

      {/* Spacious, Clean Document Body */}
      <main className="max-w-3xl mx-auto w-full px-6 py-14 sm:py-20 flex-1">
        {/* Title & Metadata */}
        <div className="mb-12 pb-8 border-b border-zinc-200/80">
          <span className="text-xs font-medium text-[#15803D] bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/80">
            {badge}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#09090B] tracking-tight mt-4 mb-3">
            {title}
          </h1>
          {subtitle && (
            <p className="text-slate-500 text-base leading-relaxed max-w-2xl mt-3">
              {subtitle}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mt-6 pt-6 border-t border-slate-50">
            <span>Effective: <strong className="text-slate-600 font-medium">{effectiveDate}</strong></span>
            <span>•</span>
            <span>resumefit.dhanushkumar.in</span>
            <span>•</span>
            <span>Coimbatore, Tamil Nadu, India</span>
          </div>
        </div>

        {/* Document Content */}
        <div className="space-y-10 text-[15px] leading-relaxed text-slate-600 font-normal">
          {children}
        </div>
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
