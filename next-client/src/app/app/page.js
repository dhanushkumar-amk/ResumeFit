"use client";

import Link from 'next/link';
import {
  FilePenLineIcon,
  ArrowRight,
  Zap,
  CheckCircle2,
  Clock,
  Sparkles,
  LoaderCircleIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloud,
  UploadCloudIcon,
  XIcon,
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Code2,
  Award,
  Globe,
  User,
  Target,
  ChevronRight,
  FileText,
} from 'lucide-react';
import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import api from '../../configs/api';
import { updateUser } from '../../store/authSlice';
import toast from 'react-hot-toast';
import pdfToText from 'react-pdftotext';
import Pricing from '../../components/home/Pricing';
import ResumeCardPreview from '../../components/ResumeCardPreview';

function DashboardContent() {
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const router = useRouter();

  const isPricingInline = searchParams?.get('pricing') === 'true';
  const paymentStatus = searchParams?.get('payment');

  useEffect(() => {
    if (paymentStatus === 'success' && token) {
      api
        .get('/api/users/data', { headers: { Authorization: token } })
        .then(({ data }) => {
          if (data?.user) {
            dispatch(updateUser(data.user));
          }
          toast.success('Payment successful! Your credits have been updated.');
          router.replace('/app');
        })
        .catch(() => {});
    }
  }, [paymentStatus, token, dispatch, router]);

  const [allResumes, setAllResumes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [templateFilter, setTemplateFilter] = useState('all');
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState('');
  const [resume, setResume] = useState(null);
  const [editResumeId, setEditResumeId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [activeAiTab, setActiveAiTab] = useState(0);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  
  // Comprehensive AI Generator Form Fields
  const [aiFullName, setAiFullName] = useState('');
  const [aiEmail, setAiEmail] = useState('');
  const [aiPhone, setAiPhone] = useState('');
  const [aiLocation, setAiLocation] = useState('');
  const [aiLinkedin, setAiLinkedin] = useState('');
  const [aiGithub, setAiGithub] = useState('');
  const [aiPortfolio, setAiPortfolio] = useState('');
  const [aiRole, setAiRole] = useState('');
  const [aiLevel, setAiLevel] = useState('Experienced');
  const [aiProfessionalSummary, setAiProfessionalSummary] = useState('');
  const [aiEducation, setAiEducation] = useState('');
  const [aiTechnicalSkills, setAiTechnicalSkills] = useState('');
  const [aiWorkExperience, setAiWorkExperience] = useState('');
  const [aiProjects, setAiProjects] = useState('');
  const [aiCertifications, setAiCertifications] = useState('');
  const [aiAchievements, setAiAchievements] = useState('');
  const [aiInternships, setAiInternships] = useState('');
  const [aiLanguages, setAiLanguages] = useState('');
  const [aiJobDescription, setAiJobDescription] = useState('');
  const [aiTitle, setAiTitle] = useState('');

  // Prepopulate user info when modal opens
  useEffect(() => {
    if (user && !aiFullName) {
      if (user.name) setAiFullName(user.name);
      if (user.email) setAiEmail(user.email);
    }
  }, [user, showAiModal]);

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

  const createResume = async (event) => {
    try {
      event.preventDefault();
      const { data } = await api.post(
        '/api/resumes/create',
        { title },
        { headers: { Authorization: token } }
      );
      setAllResumes([...allResumes, data.resume]);
      setTitle('');
      setShowCreateResume(false);
      router.push(`/app/builder/${data.resume._id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const uploadResume = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const resumeText = await pdfToText(resume);
      const { data } = await api.post(
        '/api/ai/upload-resume',
        { title, resumeText },
        { headers: { Authorization: token } }
      );
      setTitle('');
      setResume(null);
      setShowUploadResume(false);
      router.push(`/app/builder/${data.resumeId}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const generateWithAi = async (event) => {
    event.preventDefault();
    if (!aiRole.trim()) {
      toast.error('Please enter your target job title');
      return;
    }
    setIsAiGenerating(true);
    try {
      const { data } = await api.post(
        '/api/ai/generate-resume',
        {
          fullName: aiFullName.trim(),
          email: aiEmail.trim(),
          phone: aiPhone.trim(),
          location: aiLocation.trim(),
          linkedin: aiLinkedin.trim(),
          github: aiGithub.trim(),
          portfolio: aiPortfolio.trim(),
          role: aiRole.trim(),
          experienceLevel: aiLevel,
          professionalSummary: aiProfessionalSummary.trim(),
          education: aiEducation.trim(),
          technicalSkills: aiTechnicalSkills.trim(),
          workExperience: aiWorkExperience.trim(),
          projects: aiProjects.trim(),
          certifications: aiCertifications.trim(),
          achievements: aiAchievements.trim(),
          internships: aiInternships.trim(),
          languages: aiLanguages.trim(),
          jobDescription: aiJobDescription.trim(),
          title: aiTitle.trim() ? aiTitle.trim() : (aiRole.trim() + ' Resume'),
        },
        { headers: { Authorization: token } }
      );
      toast.success(data.message || 'Resume generated successfully with AI!');
      setShowAiModal(false);
      if (data.resume) {
        setAllResumes([data.resume, ...allResumes]);
      }
      router.push(`/app/builder/${data.resumeId}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message || 'Failed to generate resume with AI');
    } finally {
      setIsAiGenerating(false);
    }
  };

  const editTitle = async (event) => {
    try {
      event.preventDefault();
      const { data } = await api.put(
        `/api/resumes/update/${editResumeId}`,
        { title },
        { headers: { Authorization: token } }
      );
      setAllResumes(
        allResumes.map((r) => (r._id === editResumeId ? { ...r, title } : r))
      );
      setTitle('');
      setEditResumeId('');
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const deleteResume = async (resumeId) => {
    try {
      const confirm = window.confirm('Are you sure you want to delete this resume?');
      if (confirm) {
        const { data } = await api.delete(`/api/resumes/delete/${resumeId}`, {
          headers: { Authorization: token },
        });
        setAllResumes(allResumes.filter((r) => r._id !== resumeId));
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (token) {
      loadAllResumes();
    }
  }, [token]);

  // If user clicked "Go to Premium", show Pricing inline inside dashboard
  if (isPricingInline) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between pb-6 mb-4 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Upgrade Plan</h2>
            <p className="text-xs text-slate-500 mt-1">
              Select a plan to unlock unlimited tailoring, full ATS breakdown, and LaTeX source export.
            </p>
          </div>
          <button
            onClick={() => router.push('/app')}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition cursor-pointer active:scale-95"
          >
            <ArrowLeft size={13} />
            <span>Back to My Resumes</span>
          </button>
        </div>

        <div className="-mt-8">
          <Pricing />
        </div>
      </div>
    );
  }

  // =========================================================================
  // LARGE, PRETTY DASHBOARD GRID
  // Spacious, human-crafted cards with authentic document previews
  // =========================================================================
  return (
    <div className="min-h-[calc(100vh-80px)] pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-10">
        
        {/* Compact Workspace Header & Action Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 mb-8 border-b border-zinc-200/80">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#09090B] tracking-tight">
              Workspace
            </h1>
            <p className="text-sm text-zinc-600 mt-1">
              Manage your A4 resumes, export LaTeX source, or tailor a new draft for a role.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowCreateResume(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-zinc-200 hover:bg-zinc-50 text-xs font-medium text-zinc-800 transition-colors"
            >
              <PlusIcon size={15} strokeWidth={1.5} className="text-zinc-500" />
              <span>Blank resume</span>
            </button>
            <button
              type="button"
              onClick={() => setShowUploadResume(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-zinc-200 hover:bg-zinc-50 text-xs font-medium text-zinc-800 transition-colors"
            >
              <UploadCloudIcon size={15} strokeWidth={1.5} className="text-zinc-500" />
              <span>Import PDF</span>
            </button>
            <Link
              href="/app/cover-letters"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-zinc-200 hover:bg-zinc-50 text-xs font-medium text-zinc-800 transition-colors"
            >
              <FileText size={15} strokeWidth={1.5} className="text-zinc-500" />
              <span>Cover letters</span>
            </Link>
            <button
              type="button"
              onClick={() => setShowAiModal(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-xs font-medium text-white transition-colors"
            >
              <Sparkles size={15} strokeWidth={1.5} />
              <span>Tailor for a role</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-medium text-[#09090B]">
              Resumes
            </h2>
            <span className="font-mono-tabular text-xs text-zinc-500">
              {allResumes.length} {allResumes.length === 1 ? 'file' : 'files'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="px-3 py-1.5 text-xs w-48"
            />
            <div className="flex items-center gap-1 bg-[#F4F4F5] p-1 rounded-lg border border-zinc-200/80">
              {[
                { id: 'all', label: 'All' },
                { id: 'classic', label: 'Classic' },
                { id: 'modern', label: 'Modern' },
                { id: 'minimal', label: 'Minimal' },
                { id: 'minimal-image', label: 'Photo' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTemplateFilter(t.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    templateFilter === t.id
                      ? 'bg-white text-zinc-900 shadow-[0_1px_2px_rgba(0,0,0,0.05)]'
                      : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Resumes Grid */}
        {(() => {
          const filteredResumes = allResumes.filter((item) => {
            const matchesSearch = (item.title || '')
              .toLowerCase()
              .includes(searchQuery.trim().toLowerCase());
            const matchesTemplate =
              templateFilter === 'all' || (item.template || 'classic') === templateFilter;
            return matchesSearch && matchesTemplate;
          });

          if (filteredResumes.length === 0) {
            return (
              <div className="text-center py-20 px-4 bg-white rounded-xl border border-dashed border-zinc-300">
                <div className="size-11 rounded-lg bg-[#F4F4F5] border border-zinc-200 text-zinc-500 mx-auto flex items-center justify-center mb-3">
                  <FilePenLineIcon size={20} strokeWidth={1.5} />
                </div>
                <p className="text-zinc-800 text-sm font-medium">
                  {allResumes.length === 0 ? 'No resumes yet' : 'No matching resumes'}
                </p>
                <p className="text-zinc-500 text-xs mt-1 max-w-sm mx-auto">
                  {allResumes.length === 0
                    ? 'Create a blank resume, import an existing PDF, or tailor a draft for a role.'
                    : 'Try clearing your search or switching the template filter.'}
                </p>
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 items-stretch">
              {filteredResumes.map((item, index) => {
                const templateLabel =
                  item.template === 'minimal-image'
                    ? 'Photo'
                    : (item.template || 'classic').charAt(0).toUpperCase() +
                      (item.template || 'classic').slice(1);
                return (
                  <div
                    key={item._id || index}
                    onClick={() => router.push(`/app/builder/${item._id}`)}
                    className="group relative rounded-xl border border-zinc-200/90 hover:border-zinc-400 bg-white p-3 flex flex-col justify-between transition-colors cursor-pointer"
                  >
                    {/* Scaled Real Document Preview */}
                    <div className="w-full h-[260px] overflow-hidden rounded-lg bg-[#FAFAFA] border border-zinc-200/80 relative">
                      <ResumeCardPreview resume={item} />

                      <div className="absolute inset-0 bg-zinc-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-3.5 py-1.5 bg-[#09090B] text-white text-xs font-medium rounded-lg flex items-center gap-1.5">
                          <FilePenLineIcon size={13} />
                          <span>Open builder</span>
                        </span>
                      </div>
                    </div>

                    {/* Card Footer: Title & Actions */}
                    <div className="flex items-start justify-between gap-2 px-1 pt-3 pb-0.5">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-medium text-zinc-900 text-sm group-hover:text-[#15803D] transition-colors truncate">
                          {item.title}
                        </h3>
                        <p className="font-mono-tabular text-[11px] text-zinc-500 mt-0.5">
                          {templateLabel} · {new Date(item.updatedAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-0.5 shrink-0"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setEditResumeId(item._id);
                            setTitle(item.title);
                          }}
                          className="p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-400 hover:text-zinc-800 transition-colors"
                          title="Rename resume"
                        >
                          <PencilIcon size={14} strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteResume(item._id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-zinc-400 hover:text-red-600 transition-colors"
                          title="Delete resume"
                        >
                          <TrashIcon size={14} strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>

      {/* Modal: Generate with AI */}
      {showAiModal && (
        <form
          onSubmit={generateWithAi}
          onClick={() => !isAiGenerating && setShowAiModal(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-zinc-200 shadow-[0_8px_24px_rgba(0,0,0,0.08)] rounded-xl w-full max-w-lg p-6 my-8 text-zinc-800"
          >
            {/* Header */}
            <div className="flex items-center gap-3 mb-1">
              <div className="size-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                <Sparkles size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Generate Resume with AI</h2>
                <p className="text-xs text-slate-500">Provide your target role and key details to generate an ATS resume.</p>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-3.5 my-5 text-left">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Job Title / Role <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. SDE 1, Full Stack Developer, Data Scientist"
                  value={aiRole}
                  onChange={(e) => setAiRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs focus:border-green-600 outline-none text-slate-900"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Experience Level
                  </label>
                  <select
                    value={aiLevel}
                    onChange={(e) => setAiLevel(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-xs focus:border-green-600 outline-none text-slate-900 bg-white"
                  >
                    <option value="Fresher / Entry-Level (0-2 years)">Fresher / Entry-Level (0-2 years)</option>
                    <option value="Experienced (3-6 years)">Experienced (3-6 years)</option>
                    <option value="Senior / Lead (7+ years)">Senior / Lead (7+ years)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Resume Document Title <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. SDE Resume 2026"
                    value={aiTitle}
                    onChange={(e) => setAiTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs focus:border-green-600 outline-none text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Dhanush Kumar"
                    value={aiFullName}
                    onChange={(e) => setAiFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs focus:border-green-600 outline-none text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / Email <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. +91 9876543210"
                    value={aiPhone}
                    onChange={(e) => setAiPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs focus:border-green-600 outline-none text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Technical Skills <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. React, Next.js, Node.js, Express, MongoDB, PostgreSQL, Python, Git"
                  value={aiTechnicalSkills}
                  onChange={(e) => setAiTechnicalSkills(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs focus:border-green-600 outline-none text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Projects / Work Experience <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Spotify Clone (React, Node.js, Redis, Docker), Web Development Intern at Digital Solutions"
                  value={aiProjects}
                  onChange={(e) => setAiProjects(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-xs focus:border-green-600 outline-none text-slate-900 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Target Job Description <span className="text-slate-400 font-normal">(Optional - for ATS optimization)</span>
                </label>
                <textarea
                  rows={2}
                  placeholder="Paste job description or requirements to match ATS keywords..."
                  value={aiJobDescription}
                  onChange={(e) => setAiJobDescription(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-xs focus:border-green-600 outline-none text-slate-900 resize-none"
                />
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                disabled={isAiGenerating}
                onClick={() => setShowAiModal(false)}
                className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isAiGenerating}
                className="px-5 py-2.5 bg-[#15803D] hover:bg-[#166534] text-white rounded-lg transition-colors text-xs font-medium flex items-center gap-2 disabled:opacity-60"
              >
                {isAiGenerating ? (
                  <>
                    <LoaderCircleIcon className="animate-spin size-4 text-white" />
                    <span>Generating with AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={14} />
                    <span>Generate Resume</span>
                  </>
                )}
              </button>
            </div>

            {!isAiGenerating && (
              <XIcon
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
                onClick={() => setShowAiModal(false)}
              />
            )}
          </div>
        </form>
      )}

      {/* Modal: Create Resume */}
      {showCreateResume && (
        <form
          onSubmit={createResume}
          onClick={() => setShowCreateResume(false)}
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-zinc-200 shadow-[0_8px_24px_rgba(0,0,0,0.08)] rounded-xl w-full max-w-sm p-6"
          >
            <h2 className="text-base font-semibold text-zinc-900 mb-1">Create a resume</h2>
            <p className="text-xs text-zinc-500 mb-4">Enter a title to begin crafting your resume.</p>
            <input
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              type="text"
              placeholder="e.g. Software Engineer Resume"
              className="w-full px-3.5 py-2.5 mb-4 text-sm"
              required
              autoFocus
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowCreateResume(false);
                  setTitle('');
                }}
                className="px-4 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white rounded-lg transition-colors text-xs font-medium"
              >
                Create resume
              </button>
            </div>
            <XIcon
              className="size-4 absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 cursor-pointer transition-colors"
              onClick={() => {
                setShowCreateResume(false);
                setTitle('');
              }}
            />
          </div>
        </form>
      )}

      {/* Modal: Upload Existing */}
      {showUploadResume && (
        <form
          onSubmit={uploadResume}
          onClick={() => setShowUploadResume(false)}
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-zinc-200 shadow-[0_8px_24px_rgba(0,0,0,0.08)] rounded-xl w-full max-w-sm p-6"
          >
            <h2 className="text-base font-semibold text-zinc-900 mb-1">Upload resume</h2>
            <p className="text-xs text-zinc-500 mb-4">Upload a PDF to parse your fields automatically.</p>
            <input
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              type="text"
              placeholder="Resume title (e.g. Frontend Developer)"
              className="w-full px-3.5 py-2.5 mb-3 text-sm"
              required
            />
            <div>
              <label htmlFor="resume-input" className="block text-xs font-medium text-zinc-700">
                Select resume file (PDF)
                <div className="flex flex-col items-center justify-center gap-2 border border-zinc-300 border-dashed rounded-lg p-4 py-7 my-3 hover:border-[#15803D] bg-[#FAFAFA] text-zinc-500 cursor-pointer transition-colors">
                  {resume ? (
                    <p className="text-[#15803D] font-medium text-xs">{resume.name}</p>
                  ) : (
                    <>
                      <UploadCloud className="size-8 stroke-[1.5] text-zinc-400" />
                      <p className="text-xs">Click to browse or drop PDF here</p>
                    </>
                  )}
                </div>
              </label>
              <input
                type="file"
                id="resume-input"
                accept=".pdf"
                hidden
                onChange={(e) => setResume(e.target.files[0])}
              />
            </div>
            <button
              disabled={isLoading}
              className="w-full py-2.5 bg-[#15803D] hover:bg-[#166534] text-white rounded-lg transition-colors text-xs font-medium flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isLoading && <LoaderCircleIcon className="animate-spin size-4 text-white" />}
              <span>{isLoading ? 'Uploading & parsing...' : 'Upload and start editing'}</span>
            </button>
            <XIcon
              className="size-4 absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 cursor-pointer transition-colors"
              onClick={() => {
                setShowUploadResume(false);
                setTitle('');
              }}
            />
          </div>
        </form>
      )}

      {/* Modal: Edit Title */}
      {editResumeId && (
        <form
          onSubmit={editTitle}
          onClick={() => setEditResumeId('')}
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-zinc-200 shadow-[0_8px_24px_rgba(0,0,0,0.08)] rounded-xl w-full max-w-sm p-6"
          >
            <h2 className="text-base font-semibold text-zinc-900 mb-1">Rename resume</h2>
            <p className="text-xs text-zinc-500 mb-4">Enter a new title for this resume.</p>
            <input
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              type="text"
              placeholder="Enter resume title"
              className="w-full px-3.5 py-2.5 mb-4 text-sm"
              required
              autoFocus
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditResumeId('');
                  setTitle('');
                }}
                className="px-4 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white rounded-lg transition-colors text-xs font-medium"
              >
                Update title
              </button>
            </div>
            <XIcon
              className="size-4 absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 cursor-pointer transition-colors"
              onClick={() => {
                setEditResumeId('');
                setTitle('');
              }}
            />
          </div>
        </form>
      )}
    </div>
  );
}

export default function Dashboard() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400 text-sm">Loading dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
