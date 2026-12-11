"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import {
  ArrowLeft,
  Building2,
  Calendar,
  FileText,
  Loader2,
  MailCheck,
  PlusIcon,
  Sparkles,
  TrashIcon,
  XIcon,
} from 'lucide-react';
import api from '../../../configs/api';
import toast from 'react-hot-toast';

export default function CoverLettersPage() {
  const { token } = useSelector((state) => state.auth);
  const router = useRouter();

  const [coverLetters, setCoverLetters] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState('');
  const [selectedResumeId, setSelectedResumeId] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [tone, setTone] = useState('professional');
  const [generateWithAi, setGenerateWithAi] = useState(true);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [clRes, resRes] = await Promise.all([
        api.get('/api/cover-letters/user', { headers: { Authorization: token } }),
        api.get('/api/users/resumes', { headers: { Authorization: token } }),
      ]);
      setCoverLetters(clRes.data.coverLetters || []);
      const userResumes = resRes.data.resumes || [];
      setResumes(userResumes);
      if (userResumes.length > 0 && !selectedResumeId) {
        setSelectedResumeId(userResumes[0]._id);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to load cover letters');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadData();
    }
  }, [token]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    try {
      const { data } = await api.post(
        '/api/cover-letters/create',
        {
          title: title.trim() || undefined,
          resumeId: selectedResumeId || undefined,
          jobTitle: jobTitle.trim(),
          companyName: companyName.trim(),
        },
        { headers: { Authorization: token } }
      );

      const newCl = data.coverLetter;

      if (generateWithAi && (jobTitle.trim() || jobDescription.trim() || selectedResumeId)) {
        const aiRes = await api.post(
          '/api/ai/generate-cover-letter',
          {
            resumeId: selectedResumeId || undefined,
            jobTitle: jobTitle.trim(),
            companyName: companyName.trim(),
            jobDescription: jobDescription.trim(),
            tone,
          },
          { headers: { Authorization: token } }
        );

        if (aiRes.data?.coverLetterContent) {
          await api.put(
            `/api/cover-letters/update/${newCl._id}`,
            {
              ...aiRes.data.coverLetterContent,
              tone,
              job_description: jobDescription.trim(),
            },
            { headers: { Authorization: token } }
          );
        }
      }

      toast.success('Cover letter created!');
      setShowCreateModal(false);
      router.push(`/app/cover-letter/${newCl._id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message || 'Failed to create cover letter');
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this cover letter?')) return;
    try {
      await api.delete(`/api/cover-letters/delete/${id}`, {
        headers: { Authorization: token },
      });
      setCoverLetters((prev) => prev.filter((item) => item._id !== id));
      toast.success('Cover letter deleted');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to delete cover letter');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <Link
            href="/app"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 mb-2 transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back to Dashboard
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Cover Letters</h1>
          <p className="text-sm text-slate-500 mt-1">
            Generate AI-tailored, printable A4 cover letters matched to your resumes and target roles.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-all"
        >
          <PlusIcon className="size-4" />
          New Cover Letter
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20 text-slate-500 gap-2">
          <Loader2 className="size-5 animate-spin text-green-600" />
          <span>Loading cover letters...</span>
        </div>
      ) : coverLetters.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
          <div className="size-14 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-4">
            <MailCheck className="size-7" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900">No cover letters yet</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto mt-1 mb-6">
            Create a tailored cover letter from any of your saved resumes and a job description in seconds.
          </p>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-all"
          >
            <Sparkles className="size-4" />
            Generate Your First Cover Letter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {coverLetters.map((cl) => (
            <div
              key={cl._id}
              onClick={() => router.push(`/app/cover-letter/${cl._id}`)}
              className="group bg-white border border-slate-200 hover:border-green-400 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div
                    className="size-10 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: cl.accent_color || '#1F2937' }}
                  >
                    <FileText className="size-5" />
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleDelete(cl._id, e)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete cover letter"
                  >
                    <TrashIcon className="size-4" />
                  </button>
                </div>

                <h3 className="font-semibold text-slate-900 group-hover:text-green-700 transition-colors line-clamp-1">
                  {cl.title || 'Untitled Cover Letter'}
                </h3>

                {cl.recipient_info?.company_name && (
                  <p className="text-xs text-slate-600 flex items-center gap-1.5 mt-1.5">
                    <Building2 className="size-3.5 text-slate-400" />
                    <span>{cl.recipient_info.company_name}</span>
                    {cl.recipient_info?.job_title && <span>• {cl.recipient_info.job_title}</span>}
                  </p>
                )}

                <p className="text-xs text-slate-500 mt-3 line-clamp-3 leading-relaxed">
                  {cl.opening_paragraph || 'Click to open editor and tailor this cover letter.'}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="size-3" />
                  {new Date(cl.updatedAt).toLocaleDateString()}
                </span>
                <span className="uppercase font-semibold text-slate-500">
                  {cl.template || 'classic'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Cover Letter Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] max-w-lg w-full p-6 border border-stone-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Create Cover Letter</h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <XIcon className="size-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cover Letter Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Frontend Engineer - Google"
                  className="w-full px-3 py-2 text-sm"
                />
              </div>

              {resumes.length > 0 && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Link Resume (auto-fills your contact info & context)
                  </label>
                  <select
                    value={selectedResumeId}
                    onChange={(e) => setSelectedResumeId(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                  >
                    <option value="">None (Start blank)</option>
                    {resumes.map((r) => (
                      <option key={r._id} value={r._id}>
                        {r.title || 'Untitled Resume'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Target Job Title
                  </label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Senior React Developer"
                    className="w-full px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Stripe"
                    className="w-full px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white"
                >
                  <option value="professional">Professional & Confident</option>
                  <option value="enthusiastic">Enthusiastic & Modern</option>
                  <option value="concise">Concise & Direct</option>
                  <option value="executive">Executive & Strategic</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Job Description (optional, for AI tailoring)
                </label>
                <textarea
                  rows={4}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description here so AI can match your resume skills and achievements..."
                  className="w-full px-3 py-2 text-sm"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={generateWithAi}
                  onChange={(e) => setGenerateWithAi(e.target.checked)}
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span>Generate tailored draft automatically with AI</span>
              </label>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg disabled:opacity-50"
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="size-3.5 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="size-3.5" />
                      Create Cover Letter
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
