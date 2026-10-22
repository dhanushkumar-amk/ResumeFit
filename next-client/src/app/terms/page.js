"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      subtitle="These Terms govern your use of ResumeFit. By using the Service, you agree to these terms."
      badge="Legal"
      effectiveDate="October 2026"
    >
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight pt-2">1. What the Service Does</h2>
        <p>
          ResumeFit is an online self-serve tool that helps you adapt a resume to any job. You can enter or upload your resume and supply a job description, job link, or job title. The Service can analyse job requirements, suggest relevant keywords, rewrite bullet points with impact metrics, estimate an ATS match score, draft a matching cover letter, and allow you to download the result as a PDF or academic-grade LaTeX (<code>.tex</code>) source code.
        </p>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">2. Eligibility and Accounts</h2>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>You must be at least 18 years old and capable of entering into a legally binding contract under Indian law.</li>
          <li>Some preview features work without an account. Saving resumes, accessing your dashboard, and buying paid plans require an account.</li>
          <li>You must provide accurate account information, keep your login secure, and notify us of any unauthorised use. You are responsible for all activity on your account.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">3. Plans, Limits and Payments</h2>
        <ul className="list-disc pl-5 space-y-2.5">
          <li><strong>Free:</strong> 2 tailored resumes in total, ATS match score with top 3 missing keywords, 1 job-title web search, Classic &amp; Modern templates, and 1 clean PDF export.</li>
          <li><strong>Monthly Pass:</strong> ₹199 for 30 days of access with 10 tailored resumes and 10 company/title web searches. It does not renew automatically; unused limits do not roll over.</li>
          <li><strong>Lifetime Founder:</strong> A one-time payment of ₹1,499 limited to the first 100 buyers. Continuous access for as long as we operate the Service, with 20 tailored resumes and 20 web searches per month. Lifetime passes are non-transferable. If the Service ever closes, we will give at least 60 days' notice.</li>
          <li><strong>What Counts as One Resume:</strong> One tailored resume represents one resume adapted to one specific job description. Re-downloading, switching templates, and minor text editing do not consume extra tailorings. Re-generating the same tailoring within 24 hours does not count again, up to 3 times.</li>
          <li><strong>Payment Processing:</strong> Payments are processed securely via Razorpay. We do not see or store your card, UPI PIN, or bank credentials.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">4. Your Content &amp; Honesty Guarantee</h2>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>You retain full ownership of your resume, work experience, job inputs, and personal data ("Your Content").</li>
          <li>You grant us a limited licence to process Your Content solely to run the Service for you.</li>
          <li><strong>No Fake Skills:</strong> You must not add fabricated skills, false degrees, or untrue employers. Our tool asks for your confirmation before adding skills. Submitting false data to employers is solely your responsibility.</li>
          <li>You are responsible for proofreading every generated document before sending it to an employer.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">5. AI &amp; Score Disclaimers</h2>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>The ATS match score is an algorithmic estimate based on keyword coverage and formatting checks. Real hiring systems differ.</li>
          <li>We do not guarantee job interviews, placement offers, recruitment callbacks, or specific ATS rankings.</li>
          <li>AI output can occasionally contain inaccuracies. You must verify and validate all generated details.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">6. Acceptable Use</h2>
        <p>You agree not to:</p>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>Use the Service for any unlawful or deceptive purpose;</li>
          <li>Upload another person's personal data without their consent;</li>
          <li>Scrape, reverse engineer, overload, disrupt, or bypass rate limits or security;</li>
          <li>Resell or share your paid account access with third parties.</li>
        </ul>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">7. Intellectual Property</h2>
        <p>
          The Service, website design, UI, LaTeX formatting templates, and branding belong exclusively to ResumeFit Technologies. You receive a personal, non-exclusive right to use the generated resumes and cover letters for your personal job search.
        </p>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">8. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by Indian law, our total aggregate liability for any claim relating to the Service is limited to the amount you paid us in the twelve (12) months preceding the claim.
        </p>
      </section>

      <section className="space-y-4 pt-6 border-t border-slate-100">
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">9. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms are governed by the laws of India. Courts in Coimbatore, Tamil Nadu, India have exclusive jurisdiction over any disputes.
        </p>
      </section>

      <section className="space-y-2 pt-6 border-t border-slate-100 text-sm text-slate-500">
        <p className="font-semibold text-slate-800">ResumeFit Technologies</p>
        <p>Coimbatore, Tamil Nadu 641001 &amp; Bengaluru, Karnataka, India • resumefit.dhanushkumar.in</p>
        <p>Email: <a href="mailto:support@resumefit.com" className="text-green-600 hover:underline">support@resumefit.com</a> | Phone: +91 98765 43210</p>
      </section>
    </LegalLayout>
  );
}
