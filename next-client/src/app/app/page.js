"use client";

import {
  FileText,
  Plus,
  UploadCloud,
  Pencil,
  Trash2,
  Eye,
  CheckCircle2,
  Zap,
  LoaderCircle,
  X,
  Search,
} from 'lucide-react';
import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import Link from 'next/link';
import api from '../../configs/api';
import toast from 'react-hot-toast';
import pdfToText from 'react-pdftotext';

export default function Dashboard() {
  const { user, token } = useSelector((state) => state.auth);

  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState('');
  const [resume, setResume] = useState(null);
  const [editResumeId, setEditResumeId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const router = useRouter();

  // Load all resumes
  const loadAllResumes = async () => {
    try {
      const { data } = await api.get('/api/users/resumes', {
        headers: { Authorization: token },
      });
      setAllResumes(data.resumes || []);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  // Create new resume
  const createResume = async (event) => {
    event.preventDefault();
    if (!title.trim()) {
      toast.error('Please enter a resume title');
      return;
    }
    setIsLoading(true);
    try {
      const { data } = await api.post(
        '/api/resumes/create',
        { title: title.trim() },
        { headers: { Authorization: token } }
      );
      setAllResumes((prev) => [...prev, data.resume]);
      setTitle('');
      setShowCreateResume(false);
      toast.success('Resume created successfully!');
      router.push(`/app/builder/${data.resume._id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Upload existing PDF resume
  const uploadResume = async (event) => {
    event.preventDefault();
    if (!resume) {
      toast.error('Please select a PDF resume file');
      return;
    }
    setIsLoading(true);
    try {
      const resumeText = await pdfToText(resume);
      const { data } = await api.post(
        '/api/ai/upload-resume',
        { title: title.trim() || resume.name.replace(/\.pdf$/i, ''), resumeText },
        { headers: { Authorization: token } }
      );
      setTitle('');
      setResume(null);
      setShowUploadResume(false);
      toast.success('Resume imported successfully with AI extraction!');
      router.push(`/app/builder/${data.resumeId}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Edit resume title
  const editTitle = async (event) => {
    event.preventDefault();
    if (!title.trim()) return;
    setIsLoading(true);
    try {
      const { data } = await api.put(
        `/api/resumes/update`,
        { resumeId: editResumeId, resumeData: { title: title.trim() } },
        { headers: { Authorization: token } }
      );
      setAllResumes(
        allResumes.map((r) => (r._id === editResumeId ? { ...r, title: title.trim() } : r))
      );
      setTitle('');
      setEditResumeId('');
      toast.success(data.message || 'Resume title updated!');
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete resume
  const deleteResume = async (resumeId, e) => {
    if (e) e.stopPropagation();
    const confirmed = window.confirm('Are you sure you want to delete this resume?');
    if (!confirmed) return;

    try {
      const { data } = await api.delete(`/api/resumes/delete/${resumeId}`, {
        headers: { Authorization: token },
      });
      setAllResumes(allResumes.filter((r) => r._id !== resumeId));
      toast.success(data.message || 'Resume deleted');
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (token) {
      loadAllResumes();
    }
  }, [token]);

  // Client-side search filter
  const filteredResumes = useMemo(() => {
    if (!searchQuery.trim()) return allResumes;
    return allResumes.filter((r) =>
      r.title?.toLowerCase().includes(searchQuery.toLowerCase().trim())
    );
  }, [allResumes, searchQuery]);

  return (
    <div className="min-h-screen bg-white text-slate-800 pb-28">
      <div className="max-w-6xl mx-auto px-6 space-y-10">

        {/* Minimal Header Section Matching Home Page */}
        <div className="pt-12 pb-6 border-b border-slate-100 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-green-600 bg-green-500/10 rounded-full px-3.5 py-1 w-fit">
              <Zap size={13} className="stroke-green-600" />
              <span>ResumeFit Dashboard</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Welcome, {user?.name || 'Candidate'}
            </h1>
            <p className="text-sm text-slate-500 max-w-xl leading-relaxed">
              Tailor resumes to any job in 60 seconds, check ATS match scores, and export clean LaTeX PDFs.
            </p>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                setTitle('');
                setResume(null);
                setShowUploadResume(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 active:scale-95 transition cursor-pointer"
            >
              <UploadCloud size={15} />
              <span>Upload PDF</span>
            </button>
            <button
              onClick={() => {
                setTitle('');
                setShowCreateResume(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-green-600 hover:bg-green-700 text-white shadow-sm shadow-green-600/20 active:scale-95 transition cursor-pointer"
            >
              <Plus size={15} />
              <span>New Resume</span>
            </button>
          </div>
        </div>

        {/* Minimal Plan & Usage Ribbon (Matching Home Styling) */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-3.5 px-6 bg-slate-50/80 border border-slate-100 rounded-2xl text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-6">
            <div>
              <span className="text-slate-400">Plan:</span>{' '}
              <strong className="text-slate-900 font-semibold">Free Tier</strong>
            </div>
            <span className="text-slate-300 hidden sm:inline">•</span>
            <div>
              <span className="text-slate-400">Usage:</span>{' '}
              <strong className="text-slate-900 font-semibold">{allResumes.length} / 2 Tailored Resumes</strong>
            </div>
            <span className="text-slate-300 hidden md:inline">•</span>
            <div className="hidden md:flex items-center gap-1.5 text-emerald-700 font-medium">
              <CheckCircle2 size={13} />
              <span>ATS Match Engine Active</span>
            </div>
          </div>

          <Link
            href="/pricing"
            className="text-xs font-semibold text-green-600 hover:text-green-700 hover:underline"
          >
            Upgrade Plan &rarr;
          </Link>
        </div>

        {/* Resumes Section */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Your Resumes ({allResumes.length})</h2>
              <p className="text-xs text-slate-400">Click any resume to edit, customize, or export to LaTeX.</p>
            </div>

            {/* Clean Search Input */}
            {allResumes.length > 0 && (
              <div className="relative w-full sm:w-56">
                <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter resumes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-1.5 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-800 placeholder-slate-400 focus:border-green-600 focus:bg-white outline-none transition"
                />
              </div>
            )}
          </div>

          {/* Resumes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 1. Starter "Create New Resume" Card */}
            <button
              onClick={() => {
                setTitle('');
                setShowCreateResume(true);
              }}
              className="h-60 rounded-2xl border-2 border-dashed border-slate-200 hover:border-green-500 bg-white hover:bg-green-50/20 flex flex-col items-center justify-center gap-3 transition-all duration-200 cursor-pointer group"
            >
              <div className="size-11 rounded-full bg-slate-100 group-hover:bg-green-100 text-slate-500 group-hover:text-green-600 flex items-center justify-center transition">
                <Plus size={20} />
              </div>
              <div className="text-center">
                <span className="text-sm font-semibold text-slate-800 group-hover:text-green-700 block">
                  Create New Resume
                </span>
                <span className="text-xs text-slate-400">
                  LaTeX &amp; ATS Optimized
                </span>
              </div>
            </button>

            {/* 2. Resume Cards */}
            {filteredResumes.map((item, index) => {
              const updatedAtFormatted = new Date(item.updatedAt || Date.now()).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });

              return (
                <div
                  key={item._id || index}
                  onClick={() => router.push(`/app/builder/${item._id}`)}
                  className="h-60 rounded-2xl bg-white border border-slate-200/90 hover:border-green-500 hover:shadow-lg transition-all duration-200 p-5 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    {/* Card Top: ATS Badge & Actions */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-200/50">
                        ATS: 88% Match
                      </span>

                      <div className="flex items-center gap-1 text-slate-400" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => {
                            setEditResumeId(item._id);
                            setTitle(item.title);
                          }}
                          className="p-1 hover:text-slate-800 hover:bg-slate-100 rounded transition"
                          title="Rename"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => router.push(`/view/${item._id}`)}
                          className="p-1 hover:text-green-600 hover:bg-slate-100 rounded transition"
                          title="Preview"
                        >
                          <Eye size={13} />
                        </button>
                        <button
                          onClick={(e) => deleteResume(item._id, e)}
                          className="p-1 hover:text-red-600 hover:bg-red-50 rounded transition"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    <div className="size-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 group-hover:text-green-600 group-hover:bg-green-50 transition mb-3">
                      <FileText size={20} />
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-green-600 transition truncate">
                      {item.title || 'Untitled Resume'}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Updated {updatedAtFormatted}
                    </p>
                  </div>

                  {/* Card Bottom: LaTeX format badge & Open */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-400">LaTeX PDF</span>
                    <span className="text-green-600 font-semibold group-hover:translate-x-0.5 transition-transform">
                      Open Builder &rarr;
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===================== MODAL: CREATE RESUME ===================== */}
        {showCreateResume && (
          <div
            onClick={() => setShowCreateResume(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          >
            <form
              onSubmit={createResume}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-7 max-w-sm w-full shadow-xl border border-slate-200 relative"
            >
              <button
                type="button"
                onClick={() => setShowCreateResume(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition"
              >
                <X size={16} />
              </button>

              <h3 className="text-lg font-bold text-slate-900 mb-1">Create New Resume</h3>
              <p className="text-xs text-slate-500 mb-5">Give your resume a name to get started.</p>

              <input
                type="text"
                required
                autoFocus
                placeholder="e.g. Frontend Engineer 2026"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition mb-4"
              />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-semibold transition shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading && <LoaderCircle size={14} className="animate-spin" />}
                <span>{isLoading ? 'Creating...' : 'Open in Builder'}</span>
              </button>
            </form>
          </div>
        )}

        {/* ===================== MODAL: UPLOAD RESUME ===================== */}
        {showUploadResume && (
          <div
            onClick={() => setShowUploadResume(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          >
            <form
              onSubmit={uploadResume}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-7 max-w-sm w-full shadow-xl border border-slate-200 relative"
            >
              <button
                type="button"
                onClick={() => setShowUploadResume(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition"
              >
                <X size={16} />
              </button>

              <h3 className="text-lg font-bold text-slate-900 mb-1">Upload PDF Resume</h3>
              <p className="text-xs text-slate-500 mb-5">AI will extract sections into your builder.</p>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Resume Title (Optional)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition"
                />

                <label
                  htmlFor="resume-input"
                  className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-200 hover:border-green-500 hover:bg-green-50/20 rounded-2xl p-6 cursor-pointer transition text-center"
                >
                  {resume ? (
                    <div className="flex items-center gap-2 text-green-700 font-medium text-xs">
                      <CheckCircle2 size={16} />
                      <span className="truncate max-w-[200px]">{resume.name}</span>
                    </div>
                  ) : (
                    <>
                      <UploadCloud size={28} className="text-slate-400 stroke-1" />
                      <span className="text-xs font-medium text-slate-700">Choose PDF resume</span>
                    </>
                  )}
                </label>
                <input
                  type="file"
                  id="resume-input"
                  accept=".pdf"
                  hidden
                  onChange={(e) => setResume(e.target.files[0])}
                />

                <button
                  type="submit"
                  disabled={isLoading || !resume}
                  className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-semibold transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isLoading && <LoaderCircle size={14} className="animate-spin" />}
                  <span>{isLoading ? 'Extracting...' : 'Import Resume'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ===================== MODAL: RENAME TITLE ===================== */}
        {editResumeId && (
          <div
            onClick={() => setEditResumeId('')}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          >
            <form
              onSubmit={editTitle}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-7 max-w-sm w-full shadow-xl border border-slate-200 relative"
            >
              <button
                type="button"
                onClick={() => setEditResumeId('')}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition"
              >
                <X size={16} />
              </button>

              <h3 className="text-lg font-bold text-slate-900 mb-1">Rename Resume</h3>
              <p className="text-xs text-slate-500 mb-4">Enter a new title for this resume</p>

              <input
                type="text"
                required
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:border-green-600 focus:ring-2 focus:ring-green-500/20 outline-none transition mb-4"
              />

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-xs font-semibold transition shadow-sm cursor-pointer"
              >
                {isLoading ? 'Saving...' : 'Save Title'}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
