"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';
import Link from 'next/link';

export default function RefundPage() {
  return (
    <LegalLayout
      title="Cancellation and Refund Policy"
      subtitle="ResumeFit provides digital software access. This policy details explicit, transparent terms for cancellations and refunds to ensure fair, prompt resolutions."
      badge="Refund Policy"
      effectiveDate="October 2026"
    >
      <h2>3.1 Cancellation Policy</h2>
      <ul>
        <li><strong>Monthly Pass (₹199):</strong> The Monthly Plan is a prepaid, one-time 30-day access pass. It <strong>never auto-renews</strong>. There are no recurring subscriptions or hidden recurring charges; hence there is nothing you need to cancel.</li>
        <li><strong>Lifetime Founder Offer (₹1,499):</strong> A single one-time payment providing continuous account access with no recurring charges.</li>
        <li><strong>Free Tier:</strong> 100% free with no payment method required.</li>
      </ul>

      <h2>3.2 Refund Eligibility Criteria</h2>
      <p>We believe in honest, transparent pricing. You are eligible for a refund under the following conditions:</p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-left border border-slate-200 rounded-xl text-sm">
          <thead className="bg-slate-50 text-slate-900 border-b border-slate-200">
            <tr>
              <th className="p-3.5 font-semibold">Plan</th>
              <th className="p-3.5 font-semibold">Refund Window</th>
              <th className="p-3.5 font-semibold">Usage Limit for Refund</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            <tr>
              <td className="p-3.5 font-medium">Monthly Pass (₹199)</td>
              <td className="p-3.5">Within 7 days of purchase</td>
              <td className="p-3.5">Used no more than 2 tailored resumes</td>
            </tr>
            <tr>
              <td className="p-3.5 font-medium">Lifetime Founder (₹1,499)</td>
              <td className="p-3.5">Within 7 days of purchase</td>
              <td className="p-3.5">Used no more than 3 tailored resumes</td>
            </tr>
            <tr>
              <td className="p-3.5 font-medium">Duplicate / Incorrect Charge</td>
              <td className="p-3.5">Immediate full refund</td>
              <td className="p-3.5">Any duplicate transaction is refunded 100%</td>
            </tr>
            <tr>
              <td className="p-3.5 font-medium">Technical Outage / Non-Delivery</td>
              <td className="p-3.5">Within 7 days</td>
              <td className="p-3.5">If system fails to grant access within 24 hours</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>3.3 Non-Refundable Circumstances</h2>
      <p>
        Because computational AI processing, search engine APIs, and LaTeX cloud rendering incur direct non-recoverable costs at the moment of execution, refunds cannot be granted once plan usage exceeds the thresholds specified above.
      </p>

      <h2>3.4 How to Request a Refund</h2>
      <p>Requesting a refund is simple and hassle-free:</p>
      <ol>
        <li>Send an email to <a href="mailto:support@resumefit.com" className="text-green-600 font-medium hover:underline">support@resumefit.com</a> from your registered account email.</li>
        <li>Include your <strong>Razorpay Payment ID</strong> (e.g., <code>pay_XXXXXXXX</code>) or order receipt.</li>
        <li>Provide a brief reason for your request so we can improve our service.</li>
      </ol>

      <h2>3.5 Refund Processing Timelines</h2>
      <ul>
        <li><strong>Review & Approval:</strong> Requests are reviewed within <strong>2 business days</strong>.</li>
        <li><strong>Payout via Razorpay:</strong> Once approved, the refund is initiated directly to your original source of payment (UPI, Netbanking, Debit/Credit Card) through Razorpay.</li>
        <li><strong>Bank Settlement:</strong> Depending on your banking institution, funds typically reflect in your account within <strong>5 to 7 business days</strong>. UPI refunds often settle within 24 to 48 hours.</li>
      </ul>
    </LegalLayout>
  );
}
