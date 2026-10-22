"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <LegalLayout
      title="About ResumeFit"
      subtitle="ResumeFit was built with a single mission: to help job seekers tailor resumes to any job description without hidden fees, trap subscriptions, or exaggerated claims."
      badge="About Our Company"
      effectiveDate="October 2026"
    >
      <h2>Our Mission</h2>
      <p>
        ResumeFit helps candidates adapt their resumes to job openings in under 60 seconds. You paste your resume and a job description, inspect an estimated ATS match score with missing keywords, and download an interview-ready, academic-grade LaTeX PDF.
      </p>

      <h2>Why We Built ResumeFit</h2>
      <p>
        Most online resume builders lure candidates with "free builders," only to demand surprise credit card subscriptions at the very final download screen. Even worse, many lock you into recurring monthly traps that are difficult to cancel.
      </p>
      <p>
        We built ResumeFit on four foundational principles:
      </p>
      <ul>
        <li><strong>Honest, Upfront Pricing:</strong> The price is visible from day one. You can try it free, and our paid plans never auto-renew.</li>
        <li><strong>No Fake Claims or Hallucinations:</strong> The tool never invents fictitious skills or fake experience. We ask candidates to confirm every keyword before insertion.</li>
        <li><strong>Academic-Grade LaTeX Quality:</strong> Resumes compile directly into crisp, professional LaTeX-based PDFs with clean typographic hierarchy.</li>
        <li><strong>Respect for Candidate Privacy:</strong> We never sell your resume to recruiters or third-party advertisers, and you can delete your data at any time with one click.</li>
      </ul>

      <h2>Company Overview</h2>
      <p>
        ResumeFit is operated by <strong>ResumeFit Technologies</strong>, an Indian digital software venture based out of Coimbatore, Tamil Nadu & Bengaluru, India (resumefit.dhanushkumar.in).
      </p>
      <ul>
        <li><strong>Entity Name:</strong> ResumeFit Technologies</li>
        <li><strong>Headquarters:</strong> Coimbatore, Tamil Nadu 641001 & Bengaluru, Karnataka, India • resumefit.dhanushkumar.in</li>
        <li><strong>Contact:</strong> <a href="mailto:support@resumefit.com" className="text-green-600 font-medium hover:underline">support@resumefit.com</a> | +91 98765 43210</li>
      </ul>

      <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-4 items-center not-prose">
        <Link
          href="/app"
          className="bg-green-600 hover:bg-green-700 text-white font-medium text-sm px-6 py-2.5 rounded-full transition shadow-md shadow-green-600/20"
        >
          Try ResumeFit Free
        </Link>
        <Link
          href="/contact"
          className="border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium text-sm px-6 py-2.5 rounded-full transition"
        >
          Contact Our Team
        </Link>
      </div>
    </LegalLayout>
  );
}
