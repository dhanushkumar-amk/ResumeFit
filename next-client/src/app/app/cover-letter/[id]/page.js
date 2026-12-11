"use client";

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowLeftIcon,
  Building2,
  Copy,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  FileText,
  Layout,
  Loader2,
  Plus,
  Save,
  Share2Icon,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import api from '../../../../configs/api';
import { updateUser } from '../../../../store/authSlice';
import toast from 'react-hot-toast';
import ColorPicker from '../../../../components/ColorPicker';
import CoverLetterPreview from '../../../../components/CoverLetterPreview';
import Loader from '../../../../components/Loader';

function CoverLetterBuilderContent() {
  const params = useParams();
  const id = params?.id;
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [enhancingSection, setEnhancingSection] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [activeTab, setActiveTab] = useState('content'); // 'content' | 'sender' | 'recipient'
  const [showDownloadTip, setShowDownloadTip] = useState(false);

  const [coverLetter, setCoverLetter] = useState({
    _id: '',
    resumeId: '',
    title: 'Untitled Cover Letter',
    public: false,
    template: 'classic',
    accent_color: '#1F2937',
    tone: 'professional',
    sender_info: {
      full_name: '',
      profession: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
    },
    recipient_info: {
      hiring_manager: 'Hiring Manager',
      company_name: '',
      company_address: '',
      job_title: '',
      date: '',
    },
    job_description: '',
    salutation: 'Dear Hiring Manager,',
    opening_paragraph: '',
    body_paragraphs: ['', ''],
    closing_paragraph: '',
    sign_off: 'Sincerely,',
  });

  useEffect(() => {
    if (!token || !id) return;
    const load = async () => {
      try {
        setIsLoading(true);
        const [clRes, resRes] = await Promise.all([
          api.get(`/api/cover-letters/get/${id}`, { headers: { Authorization: token } }),
          api.get('/api/users/resumes', { headers: { Authorization: token } }),
        ]);
        if (clRes.data?.coverLetter) {
          const cl = clRes.data.coverLetter;
          setCoverLetter({
            ...cl,
            resumeId: cl.resumeId || '',
            body_paragraphs:
              Array.isArray(cl.body_paragraphs) && cl.body_paragraphs.length > 0
                ? cl.body_paragraphs
                : [''],
          });
          if (typeof document !== 'undefined') {
            document.title = cl.title || 'Cover Letter Builder';
          }
        }
        setResumes(resRes.data?.resumes || []);
      } catch (error) {
        toast.error(error?.response?.data?.message || 'Failed to load cover letter');
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [token, id]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const payload = {
        ...coverLetter,
        resumeId: coverLetter.resumeId || null,
      };
      const { data } = await api.put(`/api/cover-letters/update/${id}`, payload, {
        headers: { Authorization: token },
      });
      if (data.coverLetter) {
        setCoverLetter((prev) => ({
          ...prev,
          ...data.coverLetter,
          resumeId: data.coverLetter.resumeId || '',
        }));
      }
      toast.success('Cover letter saved!');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to save cover letter');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAiGenerate = async () => {
    if (
      !coverLetter.resumeId &&
      !coverLetter.recipient_info?.job_title &&
      !coverLetter.job_description?.trim()
    ) {
      toast.error('Select a resume or enter a target job title / job description first.');
      return;
    }

    setIsGenerating(true);
    const toastId = toast.loading('AI is crafting your tailored cover letter...');
    try {
      const { data } = await api.post(
        '/api/ai/generate-cover-letter',
        {
          resumeId: coverLetter.resumeId || undefined,
          senderInfo: coverLetter.sender_info,
          jobTitle: coverLetter.recipient_info?.job_title,
          companyName: coverLetter.recipient_info?.company_name,
          hiringManager: coverLetter.recipient_info?.hiring_manager,
          jobDescription: coverLetter.job_description,
          tone: coverLetter.tone,
        },
        { headers: { Authorization: token } }
      );

      if (data?.coverLetterContent) {
        setCoverLetter((prev) => ({
          ...prev,
          ...data.coverLetterContent,
        }));
        if (data.remainingCredits !== undefined) {
          dispatch(updateUser({ credits: data.remainingCredits }));
        }
        toast.success('Cover letter generated!', { id: toastId });
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to generate cover letter', {
        id: toastId,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEnhanceSection = async (sectionKey, currentText, bodyIndex = null) => {
    if (!currentText || !currentText.trim()) {
      toast.error('Write a few words first before enhancing with AI.');
      return;
    }
    const key = bodyIndex !== null ? `body_${bodyIndex}` : sectionKey;
    setEnhancingSection(key);
    try {
      const { data } = await api.post(
        '/api/ai/enhance-cover-letter',
        {
          text: currentText,
          section: sectionKey,
          tone: coverLetter.tone,
          jobTitle: coverLetter.recipient_info?.job_title,
          companyName: coverLetter.recipient_info?.company_name,
        },
        { headers: { Authorization: token } }
      );
      if (data?.enhancedContent) {
        if (bodyIndex !== null) {
          setCoverLetter((prev) => {
            const updated = [...prev.body_paragraphs];
            updated[bodyIndex] = data.enhancedContent;
            return { ...prev, body_paragraphs: updated };
          });
        } else {
          setCoverLetter((prev) => ({ ...prev, [sectionKey]: data.enhancedContent }));
        }
        toast.success('Enhanced with AI!');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to enhance text');
    } finally {
      setEnhancingSection(null);
    }
  };

  const handleCopyPlainText = async () => {
    const parts = [
      coverLetter.sender_info?.full_name,
      [coverLetter.sender_info?.email, coverLetter.sender_info?.phone, coverLetter.sender_info?.location]
        .filter(Boolean)
        .join(' | '),
      '',
      coverLetter.recipient_info?.date,
      coverLetter.recipient_info?.hiring_manager,
      coverLetter.recipient_info?.company_name,
      '',
      coverLetter.salutation,
      '',
      coverLetter.opening_paragraph,
      ...(coverLetter.body_paragraphs || []).filter(Boolean),
      coverLetter.closing_paragraph,
      '',
      coverLetter.sign_off,
      coverLetter.sender_info?.full_name,
    ].filter((line) => line !== undefined && line !== null);

    try {
      await navigator.clipboard.writeText(parts.join('\n\n').replace(/\n{3,}/g, '\n\n'));
      toast.success('Cover letter text copied to clipboard!');
    } catch {
      toast.error('Could not copy to clipboard.');
    }
  };

  const handleTogglePublic = async () => {
    try {
      const nextPublic = !coverLetter.public;
      await api.put(
        `/api/cover-letters/update/${id}`,
        { public: nextPublic },
        { headers: { Authorization: token } }
      );
      setCoverLetter((prev) => ({ ...prev, public: nextPublic }));
      toast.success(nextPublic ? 'Cover letter is now public' : 'Cover letter is now private');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to update visibility');
    }
  };

  const handleShareLink = async () => {
    if (typeof window === 'undefined') return;
    const url = `${window.location.origin}/view/cover-letter/${id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast.success('Public cover letter link copied!');
    } catch {
      toast.error('Could not copy link');
    }
  };

  const confirmPrint = () => {
    setShowDownloadTip(false);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  if (isLoading) return <Loader />;

  const templates = [
    { id: 'classic', name: 'Classic' },
    { id: 'modern', name: 'Modern' },
    { id: 'minimal', name: 'Minimal' },
  ];

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 py-6 print:hidden flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/app/cover-letters"
          className="inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all text-sm"
        >
          <ArrowLeftIcon className="size-4" /> Back to Cover Letters
        </Link>

        <input
          type="text"
          value={coverLetter.title}
          onChange={(e) => setCoverLetter((prev) => ({ ...prev, title: e.target.value }))}
          className="px-3 py-1.5 text-sm font-semibold text-slate-800 bg-white border border-slate-200 rounded-lg min-w-[240px]"
          placeholder="Cover Letter Title"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-10 print:p-0 print:m-0 print:max-w-none">
        <div className="grid lg:grid-cols-12 gap-8 print:block">
          {/* Left Panel - Editor */}
          <div className="lg:col-span-5 print:hidden">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 space-y-5">
              {/* Top Controls: Template & Color */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-1.5">
                  <Layout className="size-4 text-zinc-500 mr-1" />
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setCoverLetter((prev) => ({ ...prev, template: t.id }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        coverLetter.template === t.id
                          ? 'bg-[#09090B] text-white'
                          : 'bg-[#FAFAFA] border border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                      }`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
                <ColorPicker
                  selectedColor={coverLetter.accent_color}
                  onChange={(color) =>
                    setCoverLetter((prev) => ({ ...prev, accent_color: color }))
                  }
                />
              </div>

              {/* Section Tabs */}
              <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setActiveTab('content')}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-semibold transition-all ${
                    activeTab === 'content' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <FileText className="size-3.5" /> Letter & AI
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('recipient')}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-semibold transition-all ${
                    activeTab === 'recipient' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <Building2 className="size-3.5" /> Target Role
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('sender')}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-xs font-semibold transition-all ${
                    activeTab === 'sender' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <User className="size-3.5" /> Your Info
                </button>
              </div>

              {/* TAB 1: Letter Content & AI Tailor */}
              {activeTab === 'content' && (
                <div className="space-y-4">
                  {/* AI Tailor Box */}
                  <div className="bg-[#FAFAFA] border border-zinc-200 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-zinc-900 flex items-center gap-1.5">
                        <Sparkles className="size-4 text-[#15803D]" />
                        Tailor from resume and job description
                      </span>
                      <select
                        value={coverLetter.tone}
                        onChange={(e) =>
                          setCoverLetter((prev) => ({ ...prev, tone: e.target.value }))
                        }
                        className="text-xs px-2 py-1 rounded-md border border-zinc-200 bg-white text-zinc-700"
                      >
                        <option value="professional">Professional</option>
                        <option value="enthusiastic">Enthusiastic</option>
                        <option value="concise">Concise</option>
                        <option value="executive">Executive</option>
                      </select>
                    </div>

                    {resumes.length > 0 && (
                      <select
                        value={coverLetter.resumeId || ''}
                        onChange={(e) =>
                          setCoverLetter((prev) => ({ ...prev, resumeId: e.target.value }))
                        }
                        className="w-full text-xs px-2.5 py-2 rounded-lg border border-zinc-200 bg-white"
                      >
                        <option value="">-- Optional: Link a Resume --</option>
                        {resumes.map((r) => (
                          <option key={r._id} value={r._id}>
                            Use Resume: {r.title || 'Untitled Resume'}
                          </option>
                        ))}
                      </select>
                    )}

                    <textarea
                      rows={3}
                      value={coverLetter.job_description || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({ ...prev, job_description: e.target.value }))
                      }
                      placeholder="Paste target Job Description here for tailored keywords & achievements..."
                      className="w-full px-3 py-2 text-xs bg-white border-zinc-200"
                    />

                    <button
                      type="button"
                      onClick={handleAiGenerate}
                      disabled={isGenerating}
                      className="w-full flex items-center justify-center gap-2 py-2 bg-[#09090B] hover:bg-zinc-800 text-white text-xs font-medium rounded-lg transition-colors disabled:opacity-50"
                    >
                      {isGenerating ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="size-3.5" />
                      )}
                      {isGenerating ? 'Generating Draft...' : 'Generate Tailored Cover Letter'}
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                      Salutation
                    </label>
                    <input
                      type="text"
                      value={coverLetter.salutation || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({ ...prev, salutation: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-medium text-zinc-700">
                        Opening paragraph
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          handleEnhanceSection('opening_paragraph', coverLetter.opening_paragraph)
                        }
                        disabled={enhancingSection === 'opening_paragraph'}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600 hover:text-[#15803D] bg-[#FAFAFA] border border-zinc-200 px-2 py-0.5 rounded-md transition-colors"
                      >
                        {enhancingSection === 'opening_paragraph' ? (
                          <Loader2 className="size-3 animate-spin" />
                        ) : (
                          <Sparkles className="size-3" />
                        )}
                        Refine
                      </button>
                    </div>
                    <textarea
                      rows={4}
                      value={coverLetter.opening_paragraph || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({ ...prev, opening_paragraph: e.target.value }))
                      }
                      placeholder="Introduce yourself and state the role you're applying for..."
                      className="w-full px-3.5 py-2.5 text-sm leading-relaxed"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-medium text-zinc-700">
                        Body paragraphs
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setCoverLetter((prev) => ({
                            ...prev,
                            body_paragraphs: [...(prev.body_paragraphs || []), ''],
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#15803D] hover:text-[#166534]"
                      >
                        <Plus className="size-3.5" /> Add paragraph
                      </button>
                    </div>

                    {(coverLetter.body_paragraphs || []).map((para, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tabular text-[11px] text-zinc-500">Paragraph {idx + 1}</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleEnhanceSection('body paragraph', para, idx)}
                              disabled={enhancingSection === `body_${idx}`}
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600 hover:text-[#15803D] bg-[#FAFAFA] border border-zinc-200 px-2 py-0.5 rounded-md transition-colors"
                            >
                              {enhancingSection === `body_${idx}` ? (
                                <Loader2 className="size-3 animate-spin" />
                              ) : (
                                <Sparkles className="size-3" />
                              )}
                              Refine
                            </button>
                            {coverLetter.body_paragraphs.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setCoverLetter((prev) => ({
                                    ...prev,
                                    body_paragraphs: prev.body_paragraphs.filter((_, i) => i !== idx),
                                  }))
                                }
                                className="text-zinc-400 hover:text-red-600 transition-colors"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                        <textarea
                          rows={6}
                          value={para}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCoverLetter((prev) => {
                              const next = [...prev.body_paragraphs];
                              next[idx] = val;
                              return { ...prev, body_paragraphs: next };
                            });
                          }}
                          placeholder="Highlight relevant achievements, projects, and skills..."
                          className="w-full px-3.5 py-2.5 text-sm leading-relaxed"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-medium text-zinc-700">
                        Closing paragraph
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          handleEnhanceSection('closing_paragraph', coverLetter.closing_paragraph)
                        }
                        disabled={enhancingSection === 'closing_paragraph'}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600 hover:text-[#15803D] bg-[#FAFAFA] border border-zinc-200 px-2 py-0.5 rounded-md transition-colors"
                      >
                        {enhancingSection === 'closing_paragraph' ? (
                          <Loader2 className="size-3 animate-spin" />
                        ) : (
                          <Sparkles className="size-3" />
                        )}
                        Refine
                      </button>
                    </div>
                    <textarea
                      rows={3}
                      value={coverLetter.closing_paragraph || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({ ...prev, closing_paragraph: e.target.value }))
                      }
                      placeholder="Thank the hiring manager and express enthusiasm for an interview..."
                      className="w-full px-3.5 py-2.5 text-sm leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                      Sign-off
                    </label>
                    <input
                      type="text"
                      value={coverLetter.sign_off || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({ ...prev, sign_off: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: Recipient & Target Role */}
              {activeTab === 'recipient' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Date</label>
                    <input
                      type="text"
                      value={coverLetter.recipient_info?.date || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({
                          ...prev,
                          recipient_info: { ...prev.recipient_info, date: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Target Job Title
                    </label>
                    <input
                      type="text"
                      value={coverLetter.recipient_info?.job_title || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({
                          ...prev,
                          recipient_info: { ...prev.recipient_info, job_title: e.target.value },
                        }))
                      }
                      placeholder="e.g. Full Stack Engineer"
                      className="w-full px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Hiring Manager Name
                    </label>
                    <input
                      type="text"
                      value={coverLetter.recipient_info?.hiring_manager || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({
                          ...prev,
                          recipient_info: {
                            ...prev.recipient_info,
                            hiring_manager: e.target.value,
                          },
                        }))
                      }
                      placeholder="Hiring Manager"
                      className="w-full px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={coverLetter.recipient_info?.company_name || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({
                          ...prev,
                          recipient_info: {
                            ...prev.recipient_info,
                            company_name: e.target.value,
                          },
                        }))
                      }
                      placeholder="e.g. Acme Corp"
                      className="w-full px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Company Address (optional)
                    </label>
                    <textarea
                      rows={2}
                      value={coverLetter.recipient_info?.company_address || ''}
                      onChange={(e) =>
                        setCoverLetter((prev) => ({
                          ...prev,
                          recipient_info: {
                            ...prev.recipient_info,
                            company_address: e.target.value,
                          },
                        }))
                      }
                      placeholder="San Francisco, CA"
                      className="w-full px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              )}

              {/* TAB 3: Sender Info */}
              {activeTab === 'sender' && (
                <div className="space-y-3">
                  {[
                    { key: 'full_name', label: 'Full Name', placeholder: 'John Doe' },
                    { key: 'profession', label: 'Professional Title', placeholder: 'Software Engineer' },
                    { key: 'email', label: 'Email', placeholder: 'john@example.com' },
                    { key: 'phone', label: 'Phone', placeholder: '+91 98765 43210' },
                    { key: 'location', label: 'Location', placeholder: 'Bengaluru, India' },
                    { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/in/...' },
                    { key: 'website', label: 'Portfolio / Website', placeholder: 'https://...' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={coverLetter.sender_info?.[field.key] || ''}
                        onChange={(e) =>
                          setCoverLetter((prev) => ({
                            ...prev,
                            sender_info: {
                              ...prev.sender_info,
                              [field.key]: e.target.value,
                            },
                          }))
                        }
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 text-sm"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Save Button */}
              <div className="pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={isSaving}
                  className="w-full flex items-center justify-center gap-2 bg-[#15803D] hover:bg-[#166534] text-white font-medium rounded-lg py-2.5 text-sm transition-colors disabled:opacity-50"
                >
                  {isSaving ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Save className="size-4" />
                  )}
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel - Printable A4 Preview */}
          <div className="lg:col-span-7 print:m-0 print:p-0 print:w-full">
            <div className="flex flex-wrap items-center justify-end gap-2 mb-3 print:hidden">
              {coverLetter.public && (
                <button
                  type="button"
                  onClick={handleShareLink}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 rounded-lg transition-colors"
                >
                  <Share2Icon className="size-3.5 text-zinc-500" /> Share link
                </button>
              )}
              <button
                type="button"
                onClick={handleTogglePublic}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 rounded-lg transition-colors"
              >
                {coverLetter.public ? (
                  <EyeIcon className="size-3.5 text-[#15803D]" />
                ) : (
                  <EyeOffIcon className="size-3.5 text-zinc-500" />
                )}
                {coverLetter.public ? 'Public' : 'Private'}
              </button>
              <button
                type="button"
                onClick={handleCopyPlainText}
                className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 rounded-lg transition-colors"
              >
                <Copy className="size-3.5 text-zinc-500" /> Copy text
              </button>
              <button
                type="button"
                onClick={() => setShowDownloadTip(true)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#15803D] hover:bg-[#166534] text-white rounded-lg transition-colors"
              >
                <DownloadIcon className="size-3.5" /> Download PDF
              </button>
            </div>

            <CoverLetterPreview data={coverLetter} />
          </div>
        </div>
      </div>

      {/* PDF Download Helper Modal */}
      {showDownloadTip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 no-print">
          <div className="bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] max-w-md w-full p-6 border border-zinc-200">
            <h3 className="font-bold text-gray-900 text-base mb-1">
              Save Cover Letter as Printable A4 PDF
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Choose <strong>&quot;Save as PDF&quot;</strong> in the Print dialog to preserve crisp A4 formatting and clickable contact links.
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowDownloadTip(false)}
                className="px-4 py-2 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmPrint}
                className="px-5 py-2 text-xs font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <DownloadIcon className="size-3.5" /> Continue to Print
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CoverLetterBuilderPage() {
  return (
    <Suspense fallback={<Loader />}>
      <CoverLetterBuilderContent />
    </Suspense>
  );
}
