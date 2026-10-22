"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, GraduationCap, ShieldCheck } from 'lucide-react';

export default function LegalLayout({ title, subtitle, badge = "Legal Document", effectiveDate = "October 2026", children }) {
  const navLinks = [
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
    { label: "Refunds", href: "/refund" },
    { label: "Shipping", href: "/shipping" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 flex flex-col justify-between selection:bg-green-100 selection:text-green-800">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="size-9 rounded-xl bg-gradient-to-tr from-green-600 to-emerald-500 flex items-center justify-center text-white shadow-sm shadow-green-500/20 group-hover:scale-105 transition">
              <GraduationCap className="size-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-zinc-900">ResumeFit</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {navLinks.map((item, idx) => (
              <Link key={idx} href={item.href} className="hover:text-green-600 transition">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition"
            >
              <ArrowLeft size={15} />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/app"
              className="hidden sm:inline-flex items-center text-xs sm:text-sm font-medium bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-full shadow-sm shadow-green-600/20 transition"
            >
              Launch App
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-12 md:py-16 flex-1">
        {/* Header Banner */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-10 shadow-sm mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200/60 mb-4">
            <ShieldCheck size={14} />
            <span>{badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
              {subtitle}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400 pt-4 border-t border-slate-100">
            <span>Effective Date: <strong className="text-slate-600 font-semibold">{effectiveDate}</strong></span>
            <span>•</span>
            <span>Applies to: <strong className="text-slate-600 font-semibold">ResumeFit (resumefit.com)</strong></span>
            <span>•</span>
            <span>Jurisdiction: <strong className="text-slate-600 font-semibold">Bengaluru, Karnataka, India</strong></span>
          </div>
        </div>

        {/* Document Body */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-10 shadow-sm prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-h2:text-xl prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-3 prose-h2:mt-8 prose-p:text-slate-600 prose-p:leading-relaxed prose-li:text-slate-600">
          {children}
        </div>
      </main>

      {/* Compliance Footer */}
      <footer className="bg-white border-t border-slate-200/80 py-12 px-4 sm:px-6 mt-16 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="size-6 rounded-lg bg-green-600 flex items-center justify-center text-white">
                <GraduationCap size={14} />
              </div>
              <span className="font-bold text-slate-900 text-sm">ResumeFit Technologies</span>
            </div>
            <div className="flex flex-wrap gap-4 text-slate-600 font-medium">
              {navLinks.map((item, idx) => (
                <Link key={idx} href={item.href} className="hover:text-green-600 transition">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="max-w-xl text-slate-500 leading-relaxed">
              ResumeFit Technologies • 4th Floor, Startup Hub, Koramangala 5th Block, Bengaluru, Karnataka 560095, India. Support: support@resumefit.com • +91 98765 43210
            </p>
            <p className="text-slate-400 shrink-0">
              © {new Date().getFullYear()} ResumeFit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
