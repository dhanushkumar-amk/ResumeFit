"use client";

import React, { useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Target,
  RefreshCw,
  Zap,
  Globe,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  X,
  Loader2
} from 'lucide-react';
import api from '../../configs/api';
import toast from 'react-hot-toast';

export default function AtsScorePage() {
  const { user, token } = useSelector((state) => state.auth);
  const router = useRouter();

  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [showJdInput, setShowJdInput] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [atsResult, setAtsResult] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // File upload handler
  const handleFile = async (selectedFile) => {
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
      toast.success('Resume parsed successfully');
    } catch (err) {
      console.error('PDF extract error:', err);
      toast.error('Could not extract text from PDF. You can also paste text directly.');
    }
  };

  const removeFile = () => {
    setFile(null);
    setResumeText('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  // Submit ATS audit request
  const handleAnalyze = async (e) => {
    e.preventDefault();

    if (!resumeText.trim()) {
      toast.error('Please upload your resume PDF');
      return;
    }

    const authToken = token || (typeof window !== 'undefined' ? localStorage.getItem('token') : null);

    if (!authToken) {
      toast.error('Please login to check your ATS score');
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
      toast.success('Analysis completed');
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Failed to analyze resume');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const scoreColor = (score) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-rose-600';
  };

  const scoreBgColor = (score) => {
    if (score >= 80) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (score >= 60) return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-rose-50 text-rose-700 border-rose-200';
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 pb-24 font-sans">
      
      {/* Header - Minimal & Airy */}
      <div className="max-w-3xl mx-auto pt-12 pb-6 px-4 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-medium mb-3 shadow-2xs">
          <Zap size={12} className="text-green-600 fill-green-600" />
          <span>Real-time ATS & Market Scanner</span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
          Check your resume's ATS score
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          Upload your resume to benchmark keyword density, metrics, and formatting against real enterprise hiring filters.
        </p>
      </div>

      <div className="max-w-3xl mx-auto px-4 space-y-6">
        
        {/* Main Input Form Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 transition">
          <form onSubmit={handleAnalyze} className="space-y-4">
            
            {/* 1. Upload Zone */}
            {!file ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-150 flex flex-col items-center justify-center gap-2 ${
                  isDragging
                    ? 'border-green-500 bg-green-50/50'
                    : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50/50 bg-slate-50/20'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <div className="size-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 shadow-2xs">
                  <UploadCloud size={17} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-800">
                    Click to upload or drag &amp; drop your resume PDF
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Standard PDF formats accepted (up to 10MB)
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between p-3.5 px-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3 truncate">
                  <div className="size-8 rounded-lg bg-green-100 text-green-700 flex items-center justify-center shrink-0">
                    <FileText size={16} />
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-semibold text-slate-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-[11px] text-emerald-600 flex items-center gap-1 font-medium">
                      <CheckCircle2 size={11} /> Parsed &amp; ready for scoring
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeFile}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition cursor-pointer"
                  title="Remove file"
                >
                  <X size={15} />
                </button>
              </div>
            )}

            {/* 2. Target Role Input */}
            <div className="pt-1">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Target Role / Job Title
              </label>
              <input
                type="text"
                placeholder="e.g. AI Engineer, Full Stack Developer, Product Manager"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none text-slate-900 transition"
              />
            </div>

            {/* 3. Optional Job Description Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setShowJdInput(!showJdInput)}
                className="text-[11px] font-medium text-slate-500 hover:text-green-700 transition flex items-center gap-1 cursor-pointer py-1"
              >
                <span>{showJdInput ? 'Hide' : '+ Add'} Target Job Description (Optional)</span>
                {showJdInput ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>

              {showJdInput && (
                <div className="mt-2 animate-in fade-in duration-150">
                  <textarea
                    rows={3}
                    placeholder="Paste job posting requirements to compare exact keyword overlap..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-normal focus:border-green-600 focus:ring-1 focus:ring-green-600 outline-none text-slate-900 resize-none transition"
                  />
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Globe size={12} className="text-slate-400 shrink-0" />
                <span>Web market search powered by Tavily</span>
              </div>

              <button
                type="submit"
                disabled={isAnalyzing || !file}
                className="px-6 py-2.5 bg-green-600 hover:bg-green-700 active:scale-95 text-white rounded-full font-semibold text-xs transition shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 size={13} className="animate-spin text-white" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <span>Calculate ATS Score</span>
                    <ArrowRight size={13} />
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

        {/* Results View */}
        {atsResult && (
          <div className="space-y-5 animate-in fade-in duration-200">
            
            {/* Top Score Summary Banner */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              
              <div className="flex items-center gap-5">
                {/* Score Number Display */}
                <div className="flex flex-col items-center justify-center size-20 rounded-2xl bg-slate-50 border border-slate-200 shrink-0">
                  <span className={`text-3xl font-extrabold tracking-tight ${scoreColor(atsResult.overallScore)}`}>
                    {atsResult.overallScore}
                  </span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                    Score / 100
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${scoreBgColor(atsResult.overallScore)}`}>
                      {atsResult.verdict}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      ATS Audit Summary
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 max-w-md leading-relaxed">
                    {atsResult.summary}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="shrink-0 flex items-center gap-2 w-full sm:w-auto">
                <Link
                  href="/app"
                  className="w-full sm:w-auto text-center px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-full transition shadow-2xs"
                >
                  Edit in Studio
                </Link>
              </div>

            </div>

            {/* Tavily Web Market Card */}
            {atsResult.tavily && (
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Globe size={13} className="text-green-600" />
                    <span className="text-xs font-bold text-slate-800">
                      Live Market Recruiting Benchmark
                    </span>
                    <span className="px-1.5 py-0.5 text-[9px] font-semibold bg-green-50 text-green-700 rounded-md border border-green-200">
                      Tavily API
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 truncate max-w-sm">
                    &ldquo;{atsResult.tavily.query}&rdquo;
                  </span>
                </div>

                {atsResult.tavily.summary && (
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/60 p-3 rounded-xl border border-slate-100">
                    {atsResult.tavily.summary}
                  </p>
                )}

                {atsResult.tavily.sources?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
                    <span className="font-medium text-slate-500">Live Sources:</span>
                    {atsResult.tavily.sources.slice(0, 3).map((src, idx) => (
                      <a
                        key={idx}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:underline flex items-center gap-0.5 truncate max-w-[200px]"
                      >
                        <span className="truncate">{src.title || 'Market Source'}</span>
                        <ExternalLink size={9} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Category Breakdown (Clean 2-Column Minimal Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {atsResult.breakdown?.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">
                      {item.category}
                    </span>
                    <span className="font-bold text-slate-900">
                      {item.score}%
                    </span>
                  </div>

                  {/* Sleek Minimal Progress Bar */}
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        item.score >= 80 ? 'bg-emerald-500' : item.score >= 60 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Keywords Match & Gap (Clean Pill Tags) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Matched Keywords */}
              <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-xs">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <span className="size-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold">✓</span>
                    Matched Keywords ({atsResult.topMatchingKeywords?.length || 0})
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {atsResult.topMatchingKeywords?.map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200/60 rounded-md text-[11px] font-medium"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Keywords */}
              <div className="bg-white rounded-xl border border-slate-200/90 p-4 shadow-xs">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <span className="size-4 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-[10px] font-bold">!</span>
                    Missing Keywords ({atsResult.missingKeywords?.length || 0})
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {atsResult.missingKeywords?.map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-md text-[11px] font-medium"
                    >
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Suggestions & Actionable Recommendations */}
            <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                <Sparkles size={15} className="text-green-600" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Recommended Improvements
                </h4>
              </div>

              <div className="space-y-2">
                {atsResult.criticalImprovements?.map((imp, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-slate-50/70 border border-slate-100 flex gap-2.5 items-start text-xs text-slate-700"
                  >
                    <span className="size-4 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="leading-relaxed">
                      {imp}
                    </p>
                  </div>
                ))}
              </div>

              {/* Section-Specific Advice */}
              {atsResult.sectionRecommendations && (
                <div className="pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  {Object.entries(atsResult.sectionRecommendations).map(([section, note], idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-slate-50/40 border border-slate-100 space-y-0.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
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
