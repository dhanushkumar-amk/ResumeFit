"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="How we collect, use, and protect your personal data under India's Digital Personal Data Protection Act, 2023 (DPDP Act)."
      badge="Privacy"
      effectiveDate="October 2026"
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight pt-2">1. Data Fiduciary Role</h2>
        <p>
          ResumeFit Technologies operates <code>resumefit.dhanushkumar.in</code> and acts as the <strong>Data Fiduciary</strong> for all personal information you provide. We practice strict data minimization: we only process what is needed to tailor your resume.
        </p>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">2. Information We Collect</h2>
        <ul className="list-disc pl-5 space-y-2.5">
          <li><strong>Account Data:</strong> Name, email address, and authentication state.</li>
          <li><strong>Career Data:</strong> Resume text, education, employment history, contact details, skills, certifications, and target job descriptions.</li>
          <li><strong>Payment Information:</strong> Processed securely via Razorpay. We do not store or see your card numbers, CVVs, or UPI PINs. We receive only transaction confirmations.</li>
          <li><strong>Usage Data:</strong> Anonymized performance telemetry and rate-limiting logs. Resume contents are never written to error logs.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">3. What We Never Do</h2>
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-2 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">Our Privacy Principles:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>We <strong>never sell or rent</strong> your personal data.</li>
            <li>We do <strong>not</strong> share your resume with recruiters or advertisers.</li>
            <li>We do <strong>not</strong> use your resume to train public AI models.</li>
            <li>We do <strong>not</strong> track you with third-party advertising cookies.</li>
          </ul>
        </div>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">4. Infrastructure &amp; Third-Party Partners</h2>
        <p>We share data only with infrastructure providers necessary to operate the Service:</p>
        <ul className="list-disc pl-5 space-y-2.5">
          <li><strong>AI Model Inference:</strong> Secure API calls over TLS to generate tailored resumes and cover letters.</li>
          <li><strong>Payment Gateway:</strong> Razorpay for RBI-compliant payment settlement.</li>
          <li><strong>Transactional Email:</strong> Resend to deliver OTP codes and account verification messages.</li>
          <li><strong>Database &amp; Hosting:</strong> Encrypted cloud databases (MongoDB Atlas) and cloud hosting.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">5. Data Retention &amp; Instant Deletion</h2>
        <ul className="list-disc pl-5 space-y-2.5">
          <li><strong>Free Try Sessions:</strong> Inputs processed without an account are deleted within 24 hours.</li>
          <li><strong>Saved Resumes:</strong> Retained in your private dashboard until you choose to delete them.</li>
          <li><strong>Delete My Data:</strong> You can delete any resume or completely delete your account at any time.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">6. Your Rights Under DPDP Act, 2023</h2>
        <p>You have the right to request access, correction, completion, or erasure of your personal data, as well as the right to withdraw consent and nominate a representative.</p>
      </section>

      <section className="space-y-3 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">7. Grievance Officer</h2>
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 text-sm space-y-1 text-slate-700">
          <p className="font-semibold text-slate-900">Dhanush Kumar — Grievance Officer</p>
          <p>ResumeFit Technologies</p>
          <p>Coimbatore, Tamil Nadu 641001 &amp; Bengaluru, Karnataka, India</p>
          <p>Email: <a href="mailto:grievance@resumefit.com" className="text-green-600 hover:underline">grievance@resumefit.com</a></p>
          <p className="text-xs text-slate-500 pt-2">Acknowledgment within 48 hours • Resolution within 15 to 30 days.</p>
        </div>
      </section>
    </LegalLayout>
  );
}
