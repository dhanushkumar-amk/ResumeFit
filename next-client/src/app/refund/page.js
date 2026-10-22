"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';

export default function RefundPage() {
  return (
    <LegalLayout
      title="Cancellation &amp; Refund Policy"
      subtitle="Clear and fair refund terms for ResumeFit digital software passes."
      badge="Refunds"
      effectiveDate="October 2026"
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight pt-2">1. Cancellation Policy</h2>
        <ul className="list-disc pl-5 space-y-2.5">
          <li><strong>Monthly Pass (₹199):</strong> A one-time 30-day access pass. It <strong>never auto-renews</strong>. There are no recurring subscriptions to cancel.</li>
          <li><strong>Lifetime Founder (₹1,499):</strong> A single one-time payment with no recurring charges.</li>
          <li><strong>Free Tier:</strong> Completely free with no card required.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">2. Refund Windows &amp; Limits</h2>
        <div className="space-y-3 text-sm">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <p className="font-semibold text-slate-900">Monthly Pass (₹199)</p>
              <p className="text-xs text-slate-500">Ask within 7 days • Used no more than 2 tailorings</p>
            </div>
            <span className="text-green-700 font-semibold text-xs bg-green-100 px-3 py-1 rounded-full w-fit">100% Refund</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <p className="font-semibold text-slate-900">Lifetime Founder (₹1,499)</p>
              <p className="text-xs text-slate-500">Ask within 7 days • Used no more than 3 tailorings</p>
            </div>
            <span className="text-green-700 font-semibold text-xs bg-green-100 px-3 py-1 rounded-full w-fit">100% Refund</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
            <div>
              <p className="font-semibold text-slate-900">Duplicate or Incorrect Charges</p>
              <p className="text-xs text-slate-500">Immediate full refund for any duplicate transaction</p>
            </div>
            <span className="text-green-700 font-semibold text-xs bg-green-100 px-3 py-1 rounded-full w-fit">100% Refund</span>
          </div>
        </div>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">3. How to Request a Refund</h2>
        <p>
          Email <a href="mailto:support@resumefit.com" className="text-green-600 font-medium hover:underline">support@resumefit.com</a> with your <strong>Razorpay Payment ID</strong> and your registered email address. We review all requests within <strong>2 business days</strong>.
        </p>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">4. Payout Timelines</h2>
        <p>
          Approved refunds are returned to your original payment method (UPI, Netbanking, or Card) through Razorpay within <strong>5 to 7 business days</strong>. UPI refunds typically reflect within 24–48 hours.
        </p>
      </section>
    </LegalLayout>
  );
}
