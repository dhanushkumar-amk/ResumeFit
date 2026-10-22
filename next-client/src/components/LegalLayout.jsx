"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, GraduationCap } from 'lucide-react';

export default function LegalLayout({
  title,
  subtitle,
  badge = "Policy Document",
  effectiveDate = "October 2026",
  children
}) {
  const links = [
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
    { label: "Refunds", href: "/refund" },
    { label: "Shipping", href: "/shipping" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col justify-between selection:bg-green-100 selection:text-green-900">
      {/* Sleek Minimal Header */}
      <header className="border-b border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="size-8 rounded-lg bg-green-600 flex items-center justify-center text-white shadow-sm shadow-green-600/20">
              <GraduationCap className="size-4.5 text-white" />
            </div>
            <span className="font-bold text-lg text-slate-900 tracking-tight">ResumeFit</span>
          </Link>

          {/* Minimal Quick Links */}
          <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-500">
            {links.map((item, idx) => (
              <Link key={idx} href={item.href} className="hover:text-slate-900 transition">
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 px-3.5 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 transition"
          >
            <ArrowLeft size={13} />
            <span>Home</span>
          </Link>
        </div>
      </header>

      {/* Spacious, Clean Document Body (Notion / Apple style) */}
      <main className="max-w-3xl mx-auto w-full px-6 py-14 sm:py-20 flex-1">
        {/* Title & Metadata with Generous Whitespace */}
        <div className="mb-14 pb-8 border-b border-slate-100">
          <span className="text-xs font-semibold uppercase tracking-wider text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-200/50">
            {badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-4 mb-3">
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

        {/* Minimalist Document Content */}
        <div className="space-y-10 text-[15px] leading-relaxed text-slate-600 font-normal">
          {children}
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-100 py-10 px-6 mt-20 text-center text-xs text-slate-400">
        <div className="max-w-3xl mx-auto space-y-2">
          <p className="text-slate-500">
            ResumeFit Technologies • Coimbatore, Tamil Nadu 641001, India • resumefit.dhanushkumar.in
          </p>
          <p>
            Support: <a href="mailto:support@resumefit.com" className="text-green-600 hover:underline">support@resumefit.com</a> • © 2026 ResumeFit. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
