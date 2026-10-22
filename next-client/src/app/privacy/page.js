"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      subtitle="This Privacy Policy describes how ResumeFit Technologies collects, processes, stores, and protects your personal data in compliance with India's Digital Personal Data Protection Act, 2023 (DPDP Act)."
      badge="Privacy & DPDP Compliance"
      effectiveDate="October 2026"
    >
      <h2>2.1 Role and Data Fiduciary</h2>
      <p>
        ResumeFit Technologies operates <code>resumefit.dhanushkumar.in</code> and acts as the <strong>Data Fiduciary</strong> for all personal data you submit when building or tailoring your resume. We are committed to transparency, minimal collection, and total data protection.
      </p>

      <h2>2.2 Data We Collect</h2>
      <ul>
        <li><strong>Account Information:</strong> Your name, email address, and authentication tokens.</li>
        <li><strong>Resume & Career Data:</strong> Work history, educational qualifications, personal contact details, portfolio URLs, skills, certifications, and job descriptions you upload or enter.</li>
        <li><strong>Payment Information:</strong> When you purchase a plan, our PCI-DSS compliant payment partner (<strong>Razorpay</strong>) securely collects your payment information. We receive only transaction IDs, amounts, order timestamps, and payment statuses. We never receive, process, or store your credit/debit card numbers, CVVs, UPI PINs, or net banking passwords.</li>
        <li><strong>Technical Logs:</strong> Anonymized IP addresses (for rate limiting and DDoS prevention), browser user-agents, and performance metrics. Resume text is strictly excluded from diagnostic error logs.</li>
        <li><strong>Cookies:</strong> Essential session cookies used exclusively to keep you securely signed in and preserve state. We do not use third-party tracking or advertising cookies.</li>
      </ul>

      <h2>2.3 What We Strictly Do NOT Do</h2>
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-4 space-y-2">
        <p className="font-semibold text-slate-800">Our Core Privacy Promises:</p>
        <ul className="space-y-1.5 !mb-0 text-slate-700">
          <li>❌ We <strong>never</strong> sell or rent your personal data to data brokers, recruiters, or advertisers.</li>
          <li>❌ We do <strong>not</strong> share your resumes with third-party employers without your direct action.</li>
          <li>❌ We do <strong>not</strong> use your private resume text to train public AI foundation models.</li>
          <li>❌ We do <strong>not</strong> scrape external databases to construct unsolicited marketing profiles.</li>
        </ul>
      </div>

      <h2>2.4 Data Sharing with Trusted Service Providers</h2>
      <p>We share minimal necessary data strictly with certified infrastructure partners essential to provide the Service:</p>
      <ul>
        <li><strong>AI Model Inference Providers:</strong> Receive resume text and job descriptions over encrypted TLS connections solely to generate tailored output.</li>
        <li><strong>Payment Processor (Razorpay):</strong> Manages payment transactions and refunds in compliance with RBI guidelines.</li>
        <li><strong>Transactional Email (Resend):</strong> Delivers your 6-digit verification OTP codes, receipts, and security alerts.</li>
        <li><strong>Cloud Hosting & Storage:</strong> Encrypted databases (MongoDB Atlas) and cloud infrastructure hosting the web application.</li>
      </ul>

      <h2>2.5 Data Retention and "Delete My Data"</h2>
      <ul>
        <li><strong>Free Unsaved Sessions:</strong> Text processed during free try-outs without an account is discarded within 24 hours.</li>
        <li><strong>Saved Resumes:</strong> Retained securely in your account until you delete them.</li>
        <li><strong>Instant Deletion:</strong> You can delete any individual resume or erase your entire account and all associated data at any time via the <em>"Delete My Data"</em> button in your account or by emailing us.</li>
        <li><strong>Statutory Records:</strong> Financial invoices and transaction IDs are retained for the statutory period mandated by Indian tax and accounting laws.</li>
      </ul>

      <h2>2.6 Your Rights under the DPDP Act, 2023</h2>
      <p>Under the Digital Personal Data Protection Act, you possess the legal right to:</p>
      <ul>
        <li>Access a summary of personal data held by us and processing activities performed;</li>
        <li>Request correction, completion, or updating of your personal data;</li>
        <li>Request erasure of your personal data and withdraw your consent;</li>
        <li>Nominate another individual to exercise your rights in case of demise or incapacity;</li>
        <li>Lodge a grievance with our Grievance Officer and obtain resolution within statutory timelines.</li>
      </ul>

      <h2>2.7 Grievance Officer Details</h2>
      <p>
        In accordance with the DPDP Act 2023 and the Information Technology Rules, the name and contact details of our Grievance Officer are:
      </p>
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 my-4 text-slate-800">
        <p className="font-semibold text-slate-900 mb-1">Grievance Officer: Dhanush Kumar</p>
        <p className="text-sm text-slate-600 mb-1">ResumeFit Technologies</p>
        <p className="text-sm text-slate-600 mb-1">Coimbatore, Tamil Nadu 641001 & Bengaluru, Karnataka, India • resumefit.dhanushkumar.in</p>
        <p className="text-sm text-slate-600 mb-1">Grievance Email: <a href="mailto:grievance@resumefit.com" className="text-green-600 font-medium hover:underline">grievance@resumefit.com</a></p>
        <p className="text-xs text-slate-500 mt-2">
          Acknowledgment Timeline: Within 48 hours | Resolution Timeline: Within 15 to 30 days.
        </p>
      </div>
    </LegalLayout>
  );
}
