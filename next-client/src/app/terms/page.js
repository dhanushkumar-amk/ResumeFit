"use client";

import React from 'react';
import LegalLayout from '../../components/LegalLayout';

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms and Conditions (Terms of Service)"
      subtitle="These Terms are a binding agreement between you and ResumeFit Technologies ('ResumeFit', 'we', 'us'). By accessing or using ResumeFit, you agree to these Terms."
      badge="Terms of Service"
      effectiveDate="October 2026"
    >
      <h2>1.1 What the Service Does</h2>
      <p>
        ResumeFit is an online self-serve tool that helps you adapt and tailor your resume to any job. You can enter or upload your resume and supply a job description, job link, or job title. The Service can analyse the job requirements, suggest relevant keywords, rewrite bullet points with impact metrics, estimate an ATS match score, draft a matching cover letter, and allow you to download the result as a PDF or academic-grade LaTeX (<code>.tex</code>) source code. Parts of the Service use artificial intelligence models and web search technologies.
      </p>

      <h2>1.2 Eligibility and Accounts</h2>
      <ul>
        <li>You must be at least 18 years old and capable of entering into a legally binding contract under Indian law.</li>
        <li>Certain demo features may work without an account. Saving resumes, accessing your dashboard, viewing plan limits, and purchasing paid plans require an active account.</li>
        <li>You agree to provide true, accurate account information, keep your login credentials secure, and notify us immediately of any unauthorised use. You are solely responsible for all activity conducted through your account.</li>
      </ul>

      <h2>1.3 Plans, Limits and Payments</h2>
      <ul>
        <li>
          The Service provides a <strong>Free plan</strong>, a <strong>Monthly plan</strong>, and a <strong>Lifetime Founder plan</strong>. Current prices, features, and quotas are displayed on our <a href="/pricing" className="text-green-600 font-medium hover:underline">Pricing page</a>, which forms an integral part of these Terms.
        </li>
        <li><strong>Free:</strong> 2 tailored resumes in total, ATS match score with top 3 missing keywords, 1 job-title web search, Classic and Modern templates, and 1 clean PDF export.</li>
        <li><strong>Monthly Plan:</strong> ₹199 for 30 days of access with 10 tailored resumes and 10 company/title web searches. It does not renew automatically; unused limits do not roll over.</li>
        <li><strong>Lifetime Founder Offer:</strong> A one-time payment of ₹1,499 limited to the first 100 buyers. Lifetime access means continuous access for as long as we operate the Service, with 20 tailored resumes and 20 web searches per month. Lifetime passes are non-transferable and do not guarantee perpetual operation. In the unlikely event of Service closure, we will provide at least 60 days' advance notice.</li>
        <li><strong>Definition of One Tailoring:</strong> One tailored resume represents one resume adapted to one specific job description. Re-downloading, switching templates, and minor text editing do not consume extra tailorings. Re-generating the same tailoring within 24 hours does not count again, up to 3 times.</li>
        <li><strong>Currency and Taxes:</strong> All prices are in Indian Rupees (₹ INR) and include applicable taxes unless explicitly stated otherwise.</li>
        <li><strong>Payment Processing:</strong> Payments are processed securely via Razorpay or another approved payment gateway partner. We never store or view your credit card, debit card, UPI PIN, or bank credentials.</li>
        <li><strong>Access Activation:</strong> Access is provisioned immediately upon payment confirmation. If payment is deducted but access is not granted, contact us immediately and we will resolve it within 24 hours or issue a full refund.</li>
      </ul>

      <h2>1.4 Your Content and Honesty Guarantee</h2>
      <ul>
        <li>You retain full ownership of all resume text, work experience, job inputs, and personal information you provide ("Your Content").</li>
        <li>You grant us a limited, worldwide licence to process Your Content strictly for operating and providing the Service to you, including communicating with the infrastructure providers detailed in our Privacy Policy.</li>
        <li><strong>No Fake Credentials:</strong> You must not include fabricated skills, false degrees, invented employers, or untrue achievements. Our tool prompts user confirmation before adding keywords. Providing fraudulent information to employers is solely your legal responsibility.</li>
        <li>You are responsible for reviewing and proofreading every generated document before submitting it to any employer or recruiter.</li>
      </ul>

      <h2>1.5 AI, Scores, and Web Search: Disclaimers</h2>
      <ul>
        <li><strong>ATS Match Score:</strong> The ATS match score is an algorithmic estimate based on keyword frequency, structural hierarchy, and formatting compliance. Different hiring management systems (Workday, Greenhouse, Lever, etc.) apply proprietary criteria that we cannot foresee.</li>
        <li><strong>No Guarantee of Employment:</strong> We do not guarantee job interviews, placement offers, recruitment callbacks, or specific ATS rankings.</li>
        <li><strong>AI Output Limitations:</strong> Artificial intelligence outputs may occasionally contain inaccuracies. You must verify and validate all generated content.</li>
        <li><strong>Web Search Content:</strong> Search results originate from third-party public web indexes. We do not control and are not liable for third-party web content.</li>
      </ul>

      <h2>1.6 Acceptable Use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Use the Service for any unlawful, deceptive, or malicious activity;</li>
        <li>Upload another individual's personal data without their verifiable consent;</li>
        <li>Attempt to scrape, reverse engineer, overload, disrupt, or bypass rate limits or system security;</li>
        <li>Resell, sublicense, or share your paid account access with third parties;</li>
        <li>Inject prompt-injection exploits designed to force the underlying AI models to leak system instructions.</li>
      </ul>

      <h2>1.7 Intellectual Property</h2>
      <p>
        The Service, website design, UI components, LaTeX formatting templates, proprietary prompts, algorithms, and brand logos belong exclusively to ResumeFit Technologies and its licensors. You receive a personal, non-exclusive right to use the generated resumes and cover letters for your personal job search. You may not extract or resell our LaTeX templates or software architecture.
      </p>

      <h2>1.8 Third-Party Providers</h2>
      <p>
        The Service relies on third-party cloud infrastructure, AI model providers, web search engines, payment gateways (Razorpay), and transactional email delivery (Resend). Their roles, locations, and data practices are outlined in our <a href="/privacy" className="text-green-600 hover:underline">Privacy Policy</a>.
      </p>

      <h2>1.9 Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by Indian law, ResumeFit Technologies and its directors, employees, or partners shall not be liable for any indirect, incidental, punitive, or consequential damages, including loss of job prospects, loss of profit, or loss of data. Our cumulative aggregate liability for all claims arising from the Service is strictly capped at the total amount you paid us in the twelve (12) months preceding the claim.
      </p>

      <h2>1.10 Governing Law and Dispute Resolution</h2>
      <p>
        These Terms shall be governed by and construed in accordance with the laws of the Republic of India. The courts situated in <strong>Coimbatore, Tamil Nadu, India</strong> shall have exclusive jurisdiction over any disputes arising under or in connection with these Terms.
      </p>

      <h2>1.11 Contact Information</h2>
      <p>
        For inquiries regarding these Terms:<br />
        <strong>ResumeFit Technologies</strong><br />
        Coimbatore, Tamil Nadu 641001 & Bengaluru, Karnataka, India • resumefit.dhanushkumar.in<br />
        Email: <a href="mailto:support@resumefit.com" className="text-green-600 hover:underline">support@resumefit.com</a> | Phone: +91 98765 43210
      </p>
    </LegalLayout>
  );
}
