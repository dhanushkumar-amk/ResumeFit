"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';
import Link from 'next/link';

export default function ShippingPage() {
  return (
    <LegalLayout
      title="Shipping and Delivery Policy"
      subtitle="ResumeFit is a 100% digital web software service (SaaS). This policy explains our electronic delivery process."
      badge="Digital Software Delivery"
      effectiveDate="October 2026"
    >
      <h2>4.1 Digital Delivery Nature</h2>
      <p>
        ResumeFit is an online self-serve digital software application. <strong>We do not sell or ship physical goods.</strong> Accordingly, there are no postal deliveries, shipping fees, courier handling, or physical delivery addresses associated with our Service.
      </p>

      <h2>4.2 Delivery Method and Timelines</h2>
      <ul>
        <li><strong>Instant Account Upgrade:</strong> Immediately upon successful payment verification via Razorpay, your paid plan limits (Monthly Pass or Lifetime Founder) are electronically credited to your account within <strong>5 to 60 seconds</strong>.</li>
        <li><strong>On-Demand Document Compilation:</strong> When you tailor a resume or generate a cover letter, the compiled ATS-friendly PDF and LaTeX (<code>.tex</code>) files are delivered directly inside your browser window for instant viewing and one-click downloading.</li>
      </ul>

      <h2>4.3 What to Do If Access Is Delayed</h2>
      <p>
        On rare occasions, network delays between banking gateways and webhooks can delay automatic plan provisioning. If your paid plan does not activate within <strong>15 minutes</strong> of payment completion:
      </p>
      <ol>
        <li>Refresh your dashboard page or log out and log back in.</li>
        <li>If still inactive, email us at <a href="mailto:support@resumefit.com" className="text-green-600 font-medium hover:underline">support@resumefit.com</a> with your Razorpay Payment ID.</li>
        <li>Our engineering team will manually verify the payment and credit your access within <strong>24 hours</strong>, or issue a full refund if preferred.</li>
      </ol>

      <h2>4.4 Geographic Delivery Coverage</h2>
      <p>
        Electronic access is delivered globally to any candidate with an active internet connection, subject to applicable Indian regulations and supported payment methods under Razorpay.
      </p>
    </LegalLayout>
  );
}
