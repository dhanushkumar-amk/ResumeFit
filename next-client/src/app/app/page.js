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
} from 'lucide-react';
import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import api from '../../configs/api';
import toast from 'react-hot-toast';
import pdfToText from 'react-pdftotext';
import Pricing from '../../components/home/Pricing';
import ResumeCardPreview from '../../components/ResumeCardPreview';

function DashboardContent() {
  const { user, token } = useSelector((state) => state.auth);
  const searchParams = useSearchParams();
  const router = useRouter();

  const isPricingInline = searchParams?.get('pricing') === 'true';

  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState('');
  const [resume, setResume] = useState(null);
  const [editResumeId, setEditResumeId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header Section with Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-700 text-xs font-semibold mb-2.5">
              <Zap size={13} className="fill-green-600 text-green-600" />
              <span>ATS Resume Studio</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Create a Resume
            </h1>
            <p className="text-sm text-slate-500 mt-1.5 max-w-xl">
              Choose your preferred creation method to craft an interview-ready, ATS-optimized resume.
            </p>
          </div>
        </div>

        {/* Top 3 Creation Options - Human-Crafted Aesthetic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-14">
          
          {/* Card 1: Create Resume */}
          <div
            onClick={() => setShowCreateResume(true)}
            className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-indigo-400 p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 cursor-pointer"
          >
            <div>
              <div className="size-13 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white flex items-center justify-center mb-5 shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                <PlusIcon size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Create from Scratch
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Step-by-step editor with pre-formatted ATS layouts, live real-time preview, and instant keyword suggestions.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600 group-hover:text-indigo-700">
              <span>Start blank resume</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Upload Existing */}
          <div
            onClick={() => setShowUploadResume(true)}
            className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-purple-400 p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/5 hover:-translate-y-1 cursor-pointer"
          >
            <div>
              <div className="size-13 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white flex items-center justify-center mb-5 shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
                <UploadCloudIcon size={24} strokeWidth={2.5} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                Upload Existing PDF
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Already have a resume? Upload your PDF to auto-extract credentials, experience, projects, and skills in seconds.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-purple-600 group-hover:text-purple-700">
              <span>Import & auto-fill</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Generate with AI (Featured / Recommended) */}
          <div
            onClick={() => setShowAiModal(true)}
            className="group relative bg-gradient-to-b from-white to-emerald-50/30 rounded-2xl border-2 border-emerald-500/80 hover:border-emerald-500 p-7 flex flex-col justify-between transition-all duration-300 shadow-lg shadow-emerald-500/10 hover:shadow-2xl hover:shadow-emerald-500/15 hover:-translate-y-1 cursor-pointer overflow-hidden"
          >
            {/* Top Badge */}
            <div className="absolute top-4 right-4 inline-flex items-center gap-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
              <Sparkles size={11} />
              <span>AI Powered</span>
            </div>

            <div>
              <div className="size-13 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center mb-5 shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
                <Sparkles size={24} strokeWidth={2.2} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                Generate with AI
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Enter your target role & tech stack. Our AI crafts high-impact bullet points, quantifiable metrics, and full ATS content.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-emerald-100 flex items-center justify-between text-xs font-semibold text-emerald-700 group-hover:text-emerald-800">
              <span>Generate in 1-click</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>

        {/* Section 2: Your Resumes Heading */}
        <div className="mb-7 pb-4 border-b border-slate-200/80 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <span>Your Resumes</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage, edit, customize and download your saved ATS resumes.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200/80">
              {allResumes.length} {allResumes.length === 1 ? 'Resume' : 'Resumes'}
            </span>
          </div>
        </div>

        {/* Section 2: Your Resumes Grid */}
        {allResumes.length === 0 ? (
          <div className="text-center py-20 px-4 bg-white rounded-2xl border border-dashed border-slate-200">
            <div className="size-14 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
              <FilePenLineIcon size={24} />
            </div>
            <p className="text-slate-700 text-sm font-semibold">No resumes found</p>
            <p className="text-slate-400 text-xs mt-1 max-w-sm mx-auto">
              Choose one of the 3 options above to start building your professional ATS resume.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
            {allResumes.map((item, index) => (
              <div
                key={item._id || index}
                onClick={() => router.push(`/app/builder/${item._id}`)}
                className="group relative h-[340px] rounded-2xl border border-slate-200 hover:border-green-500 bg-white p-3 flex flex-col justify-between transition-all duration-300 shadow-xs hover:shadow-xl cursor-pointer hover:-translate-y-1"
              >
                {/* Scaled Real Document Preview */}
                <div className="w-full h-[255px] overflow-hidden rounded-xl bg-slate-50 border border-slate-200/80 relative">
                  <ResumeCardPreview resume={item} />

                  {/* Smooth Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                    <span className="px-4 py-2 bg-slate-900/90 text-white text-xs font-semibold rounded-full shadow-lg backdrop-blur-xs flex items-center gap-1.5">
                      <FilePenLineIcon size={13} />
                      <span>Open Builder</span>
                    </span>
                  </div>
                </div>

                {/* Card Footer: Title & Actions */}
                <div className="flex items-center justify-between px-1 pt-2">
                  <div className="max-w-[160px]">
                    <h3 className="font-bold text-slate-900 text-sm group-hover:text-green-600 transition truncate">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Updated {new Date(item.updatedAt).toLocaleDateString()}
                    </p>
                  </div>

                  {/* Rename & Delete Buttons */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-0.5"
                  >
                    <button
                      onClick={() => {
                        setEditResumeId(item._id);
                        setTitle(item.title);
                      }}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-800 transition cursor-pointer"
                      title="Rename Resume"
                    >
                      <PencilIcon size={15} />
                    </button>
                    <button
                      onClick={() => deleteResume(item._id)}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition cursor-pointer"
                      title="Delete Resume"
                    >
                      <TrashIcon size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal: Generate with AI - Comprehensive Guided Questionnaire */}
      {showAiModal && (
        <form
          onSubmit={generateWithAi}
          onClick={() => !isAiGenerating && setShowAiModal(false)}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-slate-100 shadow-2xl rounded-3xl w-full max-w-3xl my-6 flex flex-col max-h-[92vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          >
            {/* Modal Header */}
            <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-slate-100 bg-gradient-to-r from-emerald-50/60 via-white to-teal-50/40">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-md shadow-emerald-500/25 shrink-0">
                    <Sparkles size={22} />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 text-[11px] font-bold uppercase tracking-wider mb-1">
                      AI Resume Generator
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                      Craft Your ATS-Tailored Resume
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Fill out your details below. Only <span className="text-emerald-700 font-semibold">Target Job Title</span> is required — all other fields are optional and will be intelligently completed by AI!
                    </p>
                  </div>
                </div>

                {!isAiGenerating && (
                  <button
                    type="button"
                    onClick={() => setShowAiModal(false)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                  >
                    <XIcon size={20} />
                  </button>
                )}
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="px-6 sm:px-8 py-5 overflow-y-auto space-y-6 text-left">
              
              {/* Section 1: Target Position & Experience Level */}
              <div className="bg-slate-50/80 rounded-2xl p-4 sm:p-5 border border-slate-200/70">
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center">1</span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Target Role & Career Level</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Target Job Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Senior Full Stack Engineer, Data Scientist, Product Manager"
                      value={aiRole}
                      onChange={(e) => setAiRole(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none text-slate-900 transition"
                      autoFocus
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Experience Level
                    </label>
                    <select
                      value={aiLevel}
                      onChange={(e) => setAiLevel(e.target.value)}
                      className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded-xl text-xs font-medium focus:border-emerald-600 outline-none text-slate-900 cursor-pointer"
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
                      placeholder="e.g. My Tech Resume 2026"
                      value={aiTitle}
                      onChange={(e) => setAiTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs focus:border-emerald-600 outline-none text-slate-900"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Personal Contact Information */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-5 rounded-full bg-slate-800 text-white text-[11px] font-bold flex items-center justify-center">2</span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Contact Information</h3>
                  <span className="text-[11px] text-slate-400 font-normal">(Optional)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Dhanush Kumar"
                      value={aiFullName}
                      onChange={(e) => setAiFullName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. dhanush@example.com"
                      value={aiEmail}
                      onChange={(e) => setAiEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="text"
                      placeholder="e.g. +91 98765 43210"
                      value={aiPhone}
                      onChange={(e) => setAiPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Location / City</label>
                    <input
                      type="text"
                      placeholder="e.g. Bangalore, India"
                      value={aiLocation}
                      onChange={(e) => setAiLocation(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">LinkedIn Profile URL</label>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/in/username"
                      value={aiLinkedin}
                      onChange={(e) => setAiLinkedin(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">GitHub Profile URL</label>
                    <input
                      type="url"
                      placeholder="https://github.com/username"
                      value={aiGithub}
                      onChange={(e) => setAiGithub(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">Portfolio / Personal Website URL</label>
                    <input
                      type="url"
                      placeholder="https://dhanushkumar.dev"
                      value={aiPortfolio}
                      onChange={(e) => setAiPortfolio(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Summary, Skills & Education */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-5 rounded-full bg-slate-800 text-white text-[11px] font-bold flex items-center justify-center">3</span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Summary, Skills & Education</h3>
                  <span className="text-[11px] text-slate-400 font-normal">(Optional)</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Professional Summary Highlights</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Enthusiastic software engineer with focus on scalable cloud backend, microservices, and React SPAs"
                      value={aiProfessionalSummary}
                      onChange={(e) => setAiProfessionalSummary(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 resize-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Technical Skills</label>
                    <input
                      type="text"
                      placeholder="e.g. React, Next.js, Node.js, Express, MongoDB, PostgreSQL, Python, Docker, AWS"
                      value={aiTechnicalSkills}
                      onChange={(e) => setAiTechnicalSkills(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Education Details</label>
                    <input
                      type="text"
                      placeholder="e.g. B.E. Computer Science, PSG College of Technology, 2024, GPA 8.5/10"
                      value={aiEducation}
                      onChange={(e) => setAiEducation(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Work Experience, Internships & Projects */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-5 rounded-full bg-slate-800 text-white text-[11px] font-bold flex items-center justify-center">4</span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Experience, Internships & Projects</h3>
                  <span className="text-[11px] text-slate-400 font-normal">(Optional)</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Work Experience</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Frontend Developer at TechCorp (2023-Present) - built design system, cut bundle size by 30%"
                      value={aiWorkExperience}
                      onChange={(e) => setAiWorkExperience(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 resize-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Internships</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. SDE Intern at CloudBase (6 months) - built REST APIs in Node.js and improved testing coverage"
                      value={aiInternships}
                      onChange={(e) => setAiInternships(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 resize-none transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Projects & Descriptions</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. AI Resume Builder (Next.js, Express, MongoDB) - ATS scoring engine, 2-page pagination, PDF export"
                      value={aiProjects}
                      onChange={(e) => setAiProjects(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 resize-none transition"
                    />
                  </div>
                </div>
              </div>

              {/* Section 5: Certifications, Achievements & Languages */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="size-5 rounded-full bg-slate-800 text-white text-[11px] font-bold flex items-center justify-center">5</span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">Certifications, Achievements & Languages</h3>
                  <span className="text-[11px] text-slate-400 font-normal">(Optional)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Certifications</label>
                    <input
                      type="text"
                      placeholder="e.g. AWS Certified Developer"
                      value={aiCertifications}
                      onChange={(e) => setAiCertifications(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Achievements</label>
                    <input
                      type="text"
                      placeholder="e.g. 1st Place Smart Hackathon"
                      value={aiAchievements}
                      onChange={(e) => setAiAchievements(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Languages Known</label>
                    <input
                      type="text"
                      placeholder="e.g. English, Tamil, Hindi"
                      value={aiLanguages}
                      onChange={(e) => setAiLanguages(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:border-emerald-600 outline-none text-slate-900 transition"
                    />
                  </div>
                </div>
              </div>

              {/* Section 6: Target Job Description (ATS Optimization) */}
              <div className="bg-emerald-50/50 rounded-2xl p-4 sm:p-5 border border-emerald-200/80">
                <div className="flex items-center gap-2 mb-2">
                  <span className="size-5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center">6</span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">Target Job Description (ATS Optimization)</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-200/60 text-emerald-800">High Match</span>
                </div>
                <p className="text-[11px] text-emerald-800/80 mb-2.5">
                  Paste the job posting description here. The AI will strategically weave in matching keywords and required skills to boost your ATS pass rate!
                </p>
                <textarea
                  rows={3}
                  placeholder="Paste the target job description or requirements here..."
                  value={aiJobDescription}
                  onChange={(e) => setAiJobDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-emerald-200 rounded-xl text-xs focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none text-slate-900 resize-none transition"
                />
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-6 sm:px-8 py-4 border-t border-slate-100 bg-slate-50/80 flex items-center justify-between gap-3">
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Press <span className="font-semibold text-slate-700">Generate</span> to build your ATS resume.
              </p>

              <div className="flex items-center gap-2.5 ml-auto">
                <button
                  type="button"
                  disabled={isAiGenerating}
                  onClick={() => setShowAiModal(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-200/60 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isAiGenerating}
                  className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white rounded-xl transition-all text-xs font-bold shadow-md shadow-emerald-600/30 flex items-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {isAiGenerating ? (
                    <>
                      <LoaderCircleIcon className="animate-spin size-4 text-white" />
                      <span>Crafting ATS Resume...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={15} />
                      <span>Generate with AI</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        </form>
      )}

      {/* Modal: Create Resume */}
      {showCreateResume && (
        <form
          onSubmit={createResume}
          onClick={() => setShowCreateResume(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-slate-100 shadow-2xl rounded-2xl w-full max-w-sm p-6"
          >
            <h2 className="text-lg font-bold text-slate-900 mb-1">Create a Resume</h2>
            <p className="text-xs text-slate-500 mb-4">Enter a title to begin crafting your resume.</p>
            <input
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              type="text"
              placeholder="e.g. Software Engineer Resume"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl mb-4 text-xs focus:border-green-600 outline-none text-slate-900"
              required
              autoFocus
            />
            <button className="w-full py-2.5 bg-green-600 hover:bg-green-700 active:scale-95 text-white rounded-full transition-all text-xs font-semibold shadow-sm shadow-green-600/20 cursor-pointer">
              Create Resume
            </button>
            <XIcon
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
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
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-slate-100 shadow-2xl rounded-2xl w-full max-w-sm p-6"
          >
            <h2 className="text-lg font-bold text-slate-900 mb-1">Upload Resume</h2>
            <p className="text-xs text-slate-500 mb-4">Upload a PDF to parse your fields automatically.</p>
            <input
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              type="text"
              placeholder="Resume Title (e.g. Frontend Developer)"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl mb-3 text-xs focus:border-green-600 outline-none text-slate-900"
              required
            />
            <div>
              <label htmlFor="resume-input" className="block text-xs font-medium text-slate-700">
                Select resume file (PDF)
                <div className="flex flex-col items-center justify-center gap-2 border border-slate-300 border-dashed rounded-xl p-4 py-8 my-3 hover:border-green-500 hover:bg-green-50/20 text-slate-500 cursor-pointer transition-colors">
                  {resume ? (
                    <p className="text-green-700 font-semibold text-xs">{resume.name}</p>
                  ) : (
                    <>
                      <UploadCloud className="size-10 stroke-1 text-slate-400" />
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
              className="w-full py-2.5 bg-green-600 hover:bg-green-700 active:scale-95 text-white rounded-full transition-all text-xs font-semibold shadow-sm shadow-green-600/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isLoading && <LoaderCircleIcon className="animate-spin size-4 text-white" />}
              <span>{isLoading ? 'Uploading & Parsing...' : 'Upload & Start Editing'}</span>
            </button>
            <XIcon
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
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
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border border-slate-100 shadow-2xl rounded-2xl w-full max-w-sm p-6"
          >
            <h2 className="text-lg font-bold text-slate-900 mb-1">Edit Resume Title</h2>
            <p className="text-xs text-slate-500 mb-4">Enter a new title for this resume.</p>
            <input
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              type="text"
              placeholder="Enter resume title"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl mb-4 text-xs focus:border-green-600 outline-none text-slate-900"
              required
              autoFocus
            />
            <button className="w-full py-2.5 bg-green-600 hover:bg-green-700 active:scale-95 text-white rounded-full transition-all text-xs font-semibold shadow-sm shadow-green-600/20 cursor-pointer">
              Update Title
            </button>
            <XIcon
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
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
