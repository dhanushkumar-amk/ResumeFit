"use client";

import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Gauge,
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Target,
  RefreshCw,
  Zap,
  Briefcase,
  ChevronRight,
  LoaderCircleIcon
} from 'lucide-react';
import api from '../../configs/api';
import toast from 'react-hot-toast';

export default function AtsScorePage() {
  const { user, token } = useSelector((state) => state.auth);
  const router = useRouter();

  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [atsResult, setAtsResult] = useState(null);

  // File drop / select handler
  const handleFileChange = async (selectedFile) => {
    if (!selectedFile) return;
    if (selectedFile.type !== 'application/pdf' && !selectedFile.name.endsWith('.pdf')) {
      toast.error('Please upload a PDF resume');
      return;
    }
    setFile(selectedFile);
    try {
      const pdfToTextModule = await import('react-pdftotext');
      const pdfToText = pdfToTextModule.default || pdfToTextModule;
      const text = await pdfToText(selectedFile);
      setResumeText(text);
      toast.success('Resume parsed successfully!');
    } catch (err) {
      console.error('PDF extract error:', err);
      toast.error('Could not extract text from PDF. You can also paste text directly.');
    }
  };

  // Submit audit request
  const handleAnalyze = async (e) => {
    e.preventDefault();

    if (!resumeText.trim()) {
      toast.error('Please upload your resume PDF or provide your resume content');
      return;
    }

    const authToken = token || (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

    if (!authToken) {
      toast.error('Please login to analyze your resume');
      router.push('/app?state=login');
      return;
    }

    setIsAnalyzing(true);
    setAtsResult(null);

    try {
      const { data } = await api.post(
        '/api/ai/ats-score',
        {
          resumeText,
          jobTitle: jobTitle.trim(),
          jobDescription: jobDescription.trim()
        },
        { headers: { Authorization: authToken } }
      );

      setAtsResult(data.data);
      toast.success('ATS analysis completed!');
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Failed to analyze resume');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-24 text-slate-900">
      
      {/* Top Banner & Header matching Homepage Style */}
      <div className="bg-white border-b border-slate-200/80 pt-12 pb-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-green-500/10 text-green-700 text-xs font-semibold mb-4 border border-green-200/60">
            <Zap size={14} className="fill-green-600 text-green-600" />
            <span>Fortune 500 Screening Engine</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            ATS Score Checker & Keyword Audit
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Upload your resume to simulate enterprise ATS screening algorithms. Check keyword density, measurable impact metrics, and formatting pass rates.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        
        {/* Upload & Configuration Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 p-6 sm:p-10 mb-10">
          <form onSubmit={handleAnalyze} className="space-y-6">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Side: PDF Drag-and-Drop */}
              <div className="lg:col-span-6">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  1. Upload Resume PDF <span className="text-red-500">*</span>
                </label>

                <label
                  htmlFor="resume-upload"
                  className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                    file
                      ? 'border-green-500 bg-green-50/20'
                      : 'border-slate-300 hover:border-green-500 bg-slate-50 hover:bg-green-50/10'
                  }`}
                >
                  <div className="size-14 rounded-2xl bg-white shadow-md border border-slate-200/80 flex items-center justify-center mb-3">
                    <UploadCloud size={28} className={file ? 'text-green-600' : 'text-slate-400'} />
                  </div>

                  {file ? (
                    <div className="text-center">
                      <p className="text-sm font-bold text-slate-800">{file.name}</p>
                      <p className="text-xs text-green-600 font-semibold mt-0.5">PDF loaded • Ready to audit</p>
                    </div>
                  ) : (
                    <div className="text-center">
                      <p className="text-sm font-semibold text-slate-700">Click to upload or drag & drop</p>
                      <p className="text-xs text-slate-400 mt-1">Accepts standard PDF (A4 / US Letter)</p>
                    </div>
                  )}

                  <input
                    id="resume-upload"
                    type="file"
                    accept=".pdf"
                    className="hidden"
                    onChange={(e) => handleFileChange(e.target.files[0])}
                  />
                </label>

                {/* Direct Text Fallback if needed */}
                <div className="mt-3 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      const text = prompt('Or paste your resume raw text here:');
                      if (text) {
                        setResumeText(text);
                        setFile({ name: 'Pasted Resume Text' });
                        toast.success('Pasted content loaded');
                      }
                    }}
                    className="text-[11px] font-semibold text-slate-500 hover:text-green-600 underline cursor-pointer"
                  >
                    Paste text directly instead
                  </button>
                </div>
              </div>

              {/* Right Side: Target Job & Description */}
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    2. Target Job Title <span className="text-slate-400 font-normal">(Recommended)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Full Stack Developer, SDE 1, Data Scientist"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:border-green-600 outline-none text-slate-900 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    3. Target Job Description <span className="text-slate-400 font-normal">(Optional for Keyword Matching)</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Paste employer's requirements or JD to benchmark matching keywords..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:border-green-600 outline-none text-slate-900 resize-none transition"
                  />
                </div>
              </div>

            </div>

            {/* Action Bar */}
            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <CheckCircle2 size={16} className="text-green-600 shrink-0" />
                <span>Simulates Workday, Greenhouse, Taleo & Lever filtering algorithms</span>
              </div>

              <button
                type="submit"
                disabled={isAnalyzing}
                className="w-full sm:w-auto px-8 py-3 bg-green-600 hover:bg-green-700 active:scale-95 text-white rounded-full font-bold text-sm shadow-md shadow-green-600/25 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {isAnalyzing ? (
                  <>
                    <LoaderCircleIcon className="size-4 animate-spin text-white" />
                    <span>Analyzing ATS Algorithms...</span>
                  </>
                ) : (
                  <>
                    <Gauge size={16} />
                    <span>Calculate ATS Score</span>
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

        {/* ATS Results View */}
        {atsResult && (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Top Score Summary Banner */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
              
              <div className="flex items-center gap-6 text-left">
                {/* Score Circular Dial */}
                <div className="relative size-32 rounded-full border-8 border-slate-100 flex flex-col items-center justify-center shrink-0 shadow-inner">
                  <span className="text-4xl font-extrabold text-slate-900 tracking-tight">
                    {atsResult.overallScore}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    out of 100
                  </span>
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-700 text-xs font-bold uppercase tracking-wider mb-2">
                    <CheckCircle2 size={13} />
                    <span>{atsResult.verdict}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                    ATS Audit Completed
                  </h2>
                  <p className="text-sm text-slate-600 max-w-xl mt-1 leading-relaxed">
                    {atsResult.summary}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="shrink-0 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/app"
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-full transition shadow-sm text-center"
                >
                  Edit in Resume Studio
                </Link>
              </div>

            </div>

            {/* Score Breakdown Cards */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <TrendingUp size={18} className="text-green-600" />
                <span>Screening Breakdown by Category</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {atsResult.breakdown?.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-sm hover:shadow-md transition space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {item.category}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900">
                        {item.score}/100
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-green-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${item.score}%` }}
                      ></div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Keywords Match & Gap Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Matched Keywords */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-bold">✓</span>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                    Top Matched ATS Keywords
                  </h4>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  These keywords were parsed successfully from your experience and skills sections.
                </p>

                <div className="flex flex-wrap gap-2">
                  {atsResult.topMatchingKeywords?.map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-green-50 text-green-800 border border-green-200/70 rounded-lg text-xs font-semibold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Keywords */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold">!</span>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                    Missing Keywords to Add
                  </h4>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  Recruiters for {jobTitle || 'this role'} frequently filter candidate profiles by these missing skills.
                </p>

                <div className="flex flex-wrap gap-2">
                  {atsResult.missingKeywords?.map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200/70 rounded-lg text-xs font-semibold"
                    >
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Suggestions & Actionable Recommendations */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
              <div>
                <h4 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <Sparkles size={18} className="text-green-600" />
                  <span>Actionable Improvements to Increase Pass Rate</span>
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Implement these changes to increase your score into the 90+ top candidate percentile.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {atsResult.criticalImprovements?.map((imp, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 flex gap-3 items-start"
                  >
                    <span className="size-5 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-slate-700 font-medium leading-relaxed">
                      {imp}
                    </p>
                  </div>
                ))}
              </div>

              {/* Section-Specific Advice */}
              {atsResult.sectionRecommendations && (
                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
                  {Object.entries(atsResult.sectionRecommendations).map(([section, note], idx) => (
                    <div key={idx} className="space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {section}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {note}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
