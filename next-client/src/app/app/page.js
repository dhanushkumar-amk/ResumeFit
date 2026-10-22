"use client";

import Link from 'next/link';
import {
  FilePenLineIcon,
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
        
        {/* Header Title */}
        <div className="mb-8 pb-4 border-b border-slate-200/80 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
              My Resumes
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage, edit, and export your ATS-tailored resumes.
            </p>
          </div>

          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            {allResumes.length} {allResumes.length === 1 ? 'Resume' : 'Resumes'}
          </span>
        </div>

        {/* Large Pretty Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-stretch">
          
          {/* Large Action Card 1: Create Resume */}
          <button
            onClick={() => setShowCreateResume(true)}
            className="h-[340px] rounded-2xl border-2 border-dashed border-slate-300 hover:border-indigo-500 bg-white hover:bg-indigo-50/20 p-6 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-xs hover:shadow-lg cursor-pointer group active:scale-[0.98]"
          >
            <div className="size-16 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 shadow-md shadow-indigo-500/25 transition-transform">
              <PlusIcon size={28} />
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition">
              Create Resume
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 max-w-[190px]">
              Start fresh with a clean ATS template
            </p>
          </button>

          {/* Large Action Card 2: Upload Existing */}
          <button
            onClick={() => setShowUploadResume(true)}
            className="h-[340px] rounded-2xl border-2 border-dashed border-slate-300 hover:border-purple-500 bg-white hover:bg-purple-50/20 p-6 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-xs hover:shadow-lg cursor-pointer group active:scale-[0.98]"
          >
            <div className="size-16 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 shadow-md shadow-purple-500/25 transition-transform">
              <UploadCloudIcon size={28} />
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-600 transition">
              Upload Existing
            </h3>
            <p className="text-xs text-slate-500 mt-1.5 max-w-[190px]">
              Import PDF to auto-fill your credentials
            </p>
          </button>

          {/* Large Resume Document Cards */}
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
      </div>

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
