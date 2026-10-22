"use client";

import React from 'react';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-slate-400 text-xs border-t border-slate-800 pt-16 pb-12 mt-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="size-8 rounded-lg bg-green-500 flex items-center justify-center text-white">
                <GraduationCap className="size-5 text-white" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">ResumeFit</span>
            </Link>
            <p className="text-slate-400 leading-relaxed text-xs">
              Tailor your resume to any job in 60 seconds. Instant ATS score, missing keyword insights, and LaTeX-built PDFs with honest pricing.
            </p>
            <p className="text-slate-500 text-[11px]">
              ResumeFit Technologies • Bengaluru, Karnataka, India
            </p>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-white tracking-wide">Product</p>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-green-400 transition">Home</Link></li>
              <li><Link href="/pricing" className="hover:text-green-400 transition">Pricing & Plans</Link></li>
              <li><Link href="/app" className="hover:text-green-400 transition">Dashboard & Builder</Link></li>
              <li><Link href="/#features" className="hover:text-green-400 transition">ATS Match Score</Link></li>
              <li><Link href="/#testimonials" className="hover:text-green-400 transition">Testimonials</Link></li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-white tracking-wide">Company & Support</p>
            <ul className="space-y-2">
              <li><Link href="/about" className="hover:text-green-400 transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-green-400 transition">Contact Us</Link></li>
              <li><a href="mailto:support@resumefit.com" className="hover:text-green-400 transition">Email Support</a></li>
              <li><span className="text-slate-500">+91 98765 43210</span></li>
              <li><span className="text-slate-500">Mon-Sat, 10am-6pm IST</span></li>
            </ul>
          </div>

          {/* Razorpay Compliance Legal Links */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-white tracking-wide">Policies & Compliance</p>
            <ul className="space-y-2">
              <li><Link href="/terms" className="hover:text-green-400 transition">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-green-400 transition">Privacy Policy (DPDP Act)</Link></li>
              <li><Link href="/refund" className="hover:text-green-400 transition">Cancellation & Refund Policy</Link></li>
              <li><Link href="/shipping" className="hover:text-green-400 transition">Shipping & Delivery Policy</Link></li>
              <li><a href="mailto:grievance@resumefit.com" className="hover:text-green-400 transition">Grievance Redressal</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 pt-2">
          <p className="text-center md:text-left">
            ResumeFit Technologies, 4th Floor, Startup Hub, Koramangala 5th Block, Bengaluru, Karnataka 560095, India | support@resumefit.com | +91 98765 43210
          </p>
          <p className="shrink-0 text-center">
            © {new Date().getFullYear()} ResumeFit. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
