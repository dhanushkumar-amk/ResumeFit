"use client";

import React, { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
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
import { updateUser } from '../../store/authSlice';
import toast from 'react-hot-toast';
import Navbar from '../../components/Navbar';

export default function AtsScorePage() {
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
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
      if (data.remainingCredits !== undefined) {
        dispatch(updateUser({ credits: data.remainingCredits }));
      }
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
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B] pb-24">
      <Navbar />

      {/* Header */}
      <div className="max-w-5xl mx-auto pt-10 pb-6 px-6 border-b border-zinc-200/80 mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#09090B]">
          ATS score checker
        </h1>
        <p className="mt-1.5 text-sm text-zinc-600 max-w-xl leading-relaxed">
          Upload your resume PDF to audit keyword coverage, formatting, and role alignment against live hiring benchmarks.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6 space-y-6">
        
        {/* Main Input Form Card */}
        <div className="bg-white rounded-xl border border-zinc-200 p-6">
          <form onSubmit={handleAnalyze} className="space-y-5">
            
            {/* 1. Upload Zone */}
            {!file ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border border-dashed rounded-lg p-7 text-center cursor-pointer transition-colors flex flex-col items-center justify-center gap-2.5 ${
                  isDragging
                    ? 'border-[#15803D] bg-emerald-50/40'
                    : 'border-zinc-300 hover:border-zinc-400 bg-[#FAFAFA] hover:bg-zinc-100/60'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <div className="size-10 rounded-lg bg-white border border-zinc-200 flex items-center justify-center text-zinc-600">
                  <UploadCloud size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-900">
                    Click to upload or drag and drop your resume PDF
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    PDF format accepted (up to 10 MB)
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between p-3.5 px-4 rounded-lg bg-[#FAFAFA] border border-zinc-200">
                <div className="flex items-center gap-3 truncate">
                  <div className="size-9 rounded-lg bg-emerald-50 border border-emerald-200/80 text-[#15803D] flex items-center justify-center shrink-0">
                    <FileText size={16} strokeWidth={1.5} />
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-medium text-zinc-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-[11px] text-[#15803D] flex items-center gap-1 font-medium mt-0.5">
                      <CheckCircle2 size={11} /> Parsed and ready for scoring
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeFile}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/60 transition-colors"
                  title="Remove file"
                >
                  <X size={15} />
                </button>
              </div>
            )}

            {/* 2. Target Role Input */}
            <div>
              <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                Target role or job title
              </label>
              <input
                type="text"
                placeholder="e.g. AI Engineer, Full Stack Developer, Product Manager"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            {/* 3. Optional Job Description */}
            <div>
              <button
                type="button"
                onClick={() => setShowJdInput(!showJdInput)}
                className="text-xs font-medium text-zinc-600 hover:text-[#15803D] transition-colors flex items-center gap-1 py-1"
              >
                <span>{showJdInput ? 'Hide' : '+ Add'} target job description (optional)</span>
                {showJdInput ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>

              {showJdInput && (
                <div className="mt-2">
                  <textarea
                    rows={4}
                    placeholder="Paste job posting requirements to compare exact keyword overlap..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm leading-relaxed"
                  />
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                <Globe size={14} strokeWidth={1.5} className="text-zinc-400 shrink-0" />
                <span>Live market benchmark via Tavily</span>
              </div>

              <button
                type="submit"
                disabled={isAnalyzing || !file}
                className="px-5 py-2.5 bg-[#15803D] hover:bg-[#166534] text-white rounded-lg font-medium text-xs transition-colors flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 size={14} className="animate-spin text-white" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <span>Calculate ATS score</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

        {/* Results View */}
        {atsResult && (
          <div className="space-y-5">
            
            {/* Top Score Summary Banner */}
            <div className="bg-white rounded-xl border border-zinc-200 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              
              <div className="flex items-center gap-5">
                {/* Score Number Display */}
                <div className="flex flex-col items-center justify-center size-20 rounded-xl bg-[#FAFAFA] border border-zinc-200 shrink-0">
                  <span className={`font-mono-tabular text-3xl font-medium tracking-tight ${scoreColor(atsResult.overallScore)}`}>
                    {atsResult.overallScore}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-zinc-500">
                    / 100
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${scoreBgColor(atsResult.overallScore)}`}>
                      {atsResult.verdict}
                    </span>
                    <span className="text-xs font-medium text-zinc-900">
                      ATS audit summary
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 max-w-md leading-relaxed">
                    {atsResult.summary}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="shrink-0 flex items-center gap-2 w-full sm:w-auto">
                <Link
                  href="/app"
                  className="w-full sm:w-auto text-center px-4 py-2 bg-[#09090B] hover:bg-zinc-800 text-white font-medium text-xs rounded-lg transition-colors"
                >
                  Open workspace
                </Link>
              </div>

            </div>

            {/* 2-Column Audit Report */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

              {/* Left Column: Breakdown + Improvements */}
              <div className="lg:col-span-7 space-y-6">
                {/* Category Breakdown (Single unified table-like card, no orphan 5th card) */}
                <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-zinc-200/80 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-zinc-900">Category breakdown</h3>
                    <span className="font-mono-tabular text-xs text-zinc-500">
                      {atsResult.breakdown?.length || 0} criteria
                    </span>
                  </div>
                  <div className="divide-y divide-zinc-100">
                    {atsResult.breakdown?.map((item, idx) => (
                      <div key={idx} className="p-5 space-y-2">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-xs font-medium text-zinc-900">
                            {item.category}
                          </span>
                          <span className="font-mono-tabular text-xs font-medium text-zinc-900">
                            {item.score}%
                          </span>
                        </div>
                        <div className="w-full bg-zinc-100 rounded-full h-1.5 overflow-hidden">
                          <div
                            className={`h-1.5 rounded-full ${
                              item.score >= 80 ? 'bg-[#15803D]' : item.score >= 60 ? 'bg-amber-600' : 'bg-rose-600'
                            }`}
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                        <p className="text-xs text-zinc-600 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Improvements & Section Advice */}
                <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-zinc-200/80">
                    <h3 className="text-sm font-medium text-zinc-900">
                      Recommended improvements
                    </h3>
                  </div>

                  <div className="p-5 space-y-4">
                    <ol className="space-y-3">
                      {atsResult.criticalImprovements?.map((imp, idx) => (
                        <li
                          key={idx}
                          className="flex gap-3 items-start text-xs text-zinc-700 leading-relaxed"
                        >
                          <span className="font-mono-tabular text-[11px] font-medium text-zinc-500 pt-0.5 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ol>

                    {atsResult.sectionRecommendations && (
                      <div className="pt-4 border-t border-zinc-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {Object.entries(atsResult.sectionRecommendations).map(([section, note], idx) => (
                          <div key={idx} className="space-y-1">
                            <p className="text-xs font-medium text-zinc-900 capitalize">
                              {section}
                            </p>
                            <p className="text-xs text-zinc-600 leading-relaxed">
                              {note}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Keywords & Market Benchmark */}
              <div className="lg:col-span-5 space-y-6">
                {/* Keyword Match & Gap */}
                <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-zinc-200/80">
                    <h3 className="text-sm font-medium text-zinc-900">Keyword audit</h3>
                  </div>

                  <div className="p-5 space-y-5">
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-xs font-medium text-zinc-700">Matched</span>
                        <span className="font-mono-tabular text-xs text-zinc-500">
                          {atsResult.topMatchingKeywords?.length || 0}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {atsResult.topMatchingKeywords?.map((kw, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-[#FAFAFA] text-zinc-800 border border-zinc-200 rounded-md text-xs"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-100">
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-xs font-medium text-zinc-700">Missing</span>
                        <span className="font-mono-tabular text-xs text-zinc-500">
                          {atsResult.missingKeywords?.length || 0}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {atsResult.missingKeywords?.map((kw, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-zinc-100 text-zinc-700 border border-zinc-200 rounded-md text-xs"
                          >
                            + {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tavily Web Market Card */}
                {atsResult.tavily && (
                  <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
                    <div className="px-5 py-3.5 border-b border-zinc-200/80 flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-zinc-900">
                        Market benchmark
                      </span>
                      <span className="font-mono-tabular text-[11px] text-zinc-500">
                        Tavily
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      {atsResult.tavily.summary && (
                        <p className="text-xs text-zinc-600 leading-relaxed">
                          {atsResult.tavily.summary}
                        </p>
                      )}

                      {atsResult.tavily.sources?.length > 0 && (
                        <div className="pt-3 border-t border-zinc-100 space-y-1.5">
                          <p className="text-[11px] font-medium text-zinc-500">Sources</p>
                          <div className="flex flex-col gap-1">
                            {atsResult.tavily.sources.slice(0, 3).map((src, idx) => (
                              <a
                                key={idx}
                                href={src.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#15803D] hover:underline inline-flex items-center gap-1 truncate"
                              >
                                <span className="truncate">{src.title || 'Market source'}</span>
                                <ExternalLink size={11} className="shrink-0" />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}
