"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';

export default function ShippingPage() {
  return (
    <LegalLayout
      title="Shipping &amp; Delivery Policy"
      subtitle="How electronic software access is delivered upon purchase."
      badge="Delivery"
      effectiveDate="October 2026"
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight pt-2">1. 100% Digital Delivery</h2>
        <p>
          ResumeFit is a cloud-based digital web application. <strong>We do not ship physical packages.</strong> There are no shipping fees, courier tracking, or physical delivery addresses needed.
        </p>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">2. Instant Delivery Timeline</h2>
        <ul className="list-disc pl-5 space-y-2.5">
          <li><strong>Plan Access:</strong> Your account is automatically upgraded within <strong>5 to 60 seconds</strong> after payment confirmation from Razorpay.</li>
          <li><strong>File Downloads:</strong> Generated PDF and LaTeX (<code>.tex</code>) resumes are compiled in real-time and available for instant viewing and downloading in your browser.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">3. Need Help?</h2>
        <p>
          If your account is not upgraded within 15 minutes of payment, email us at <a href="mailto:support@resumefit.com" className="text-green-600 font-medium hover:underline">support@resumefit.com</a> with your Payment ID and we will resolve it immediately.
        </p>
      </section>
    </LegalLayout>
  );
}
