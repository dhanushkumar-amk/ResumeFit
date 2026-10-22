"use client";

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import {
  FilePenLineIcon,
  LoaderCircleIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloudIcon,
  XIcon,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import api from '../../configs/api';
import toast from 'react-hot-toast';
import pdfToText from 'react-pdftotext';
import Pricing from '../../components/home/Pricing';

function DashboardContent() {
  const { user, token } = useSelector((state) => state.auth);
  const searchParams = useSearchParams();
  const router = useRouter();

  const isPricingInline = searchParams?.get('pricing') === 'true';

  const colors = ['#9333ea', '#d97706', '#dc2626', '#0284c7', '#16a34a'];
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

  // =========================================================================
  // VIEW A: INLINE PRICING PAGE (No routing away, stays in dashboard)
  // =========================================================================
  if (isPricingInline) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Clean Sub-header with Back Button */}
        <div className="flex items-center justify-between pb-6 mb-4 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Upgrade Plan</h2>
            <p className="text-xs text-slate-500 mt-1">
              Select a plan to unlock unlimited tailoring, full ATS breakdown, and LaTeX source export.
            </p>
          </div>
          <button
            onClick={() => router.push('/app')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition cursor-pointer"
          >
            <ArrowLeft size={13} />
            <span>Back to My Resumes</span>
          </button>
        </div>

        {/* Render Pricing Component Inline */}
        <div className="-mt-8">
          <Pricing />
        </div>

        {/* Minimal Footer */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-4">
          <p>ResumeFit Technologies • Coimbatore, Tamil Nadu, India • resumefit.dhanushkumar.in</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-green-600 transition">Terms of Service</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-green-600 transition">Privacy Policy</Link>
            <span>•</span>
            <a href="mailto:support@resumefit.com" className="hover:text-green-600 transition">Support</a>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW B: STANDARD DASHBOARD RESUMES LIST
  // =========================================================================
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-2xl font-medium bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
            My Resumes
          </p>

          {/* Quick inline upgrade link */}
          <button
            onClick={() => router.push('/app?pricing=true')}
            className="sm:hidden flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-3 py-1.5 rounded-full border border-green-200"
          >
            <Sparkles size={12} />
            <span>Go to Premium</span>
          </button>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setShowCreateResume(true)}
            className="w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group hover:border-indigo-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <PlusIcon className="size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full" />
            <p className="text-sm group-hover:text-indigo-600 transition-all duration-300">
              Create Resume
            </p>
          </button>
          <button
            onClick={() => setShowUploadResume(true)}
            className="w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group hover:purple-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <UploadCloudIcon className="size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-purple-300 to-purple-500 text-white rounded-full" />
            <p className="text-sm group-hover:text-purple-600 transition-all duration-300">
              Upload Existing
            </p>
          </button>
        </div>

        <hr className="border-slate-300 my-6 sm:w-[305px]" />

        <div className="grid grid-cols-2 sm:flex flex-wrap gap-4">
          {allResumes.map((item, index) => {
            const baseColor = colors[index % colors.length];
            return (
              <button
                key={index}
                onClick={() => router.push(`/app/builder/${item._id}`)}
                className="relative w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 border group hover:shadow-lg transition-all duration-300 cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, ${baseColor}10, ${baseColor}40)`,
                  borderColor: baseColor + '40',
                }}
              >
                <FilePenLineIcon
                  className="size-7 group-hover:scale-105 transition-all"
                  style={{ color: baseColor }}
                />
                <p
                  className="text-sm group-hover:scale-105 transition-all px-2 text-center"
                  style={{ color: baseColor }}
                >
                  {item.title}
                </p>
                <p
                  className="absolute bottom-1 text-[11px] text-slate-400 group-hover:text-slate-500 transition-all duration-300 px-2 text-center"
                  style={{ color: baseColor + '90' }}
                >
                  Updated on {new Date(item.updatedAt).toLocaleDateString()}
                </p>
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-1 right-1 group-hover:flex items-center hidden"
                >
                  <TrashIcon
                    onClick={() => deleteResume(item._id)}
                    className="size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors"
                  />
                  <PencilIcon
                    onClick={() => {
                      setEditResumeId(item._id);
                      setTitle(item.title);
                    }}
                    className="size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Dashboard Minimal Footer Links */}
        <div id="dashboard-footer-links" className="mt-24 pt-8 border-t border-slate-200/80 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-4">
          <p>ResumeFit Technologies • Coimbatore, Tamil Nadu, India • resumefit.dhanushkumar.in</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-green-600 transition">Terms of Service</Link>
            <span>•</span>
            <Link href="/privacy" className="hover:text-green-600 transition">Privacy Policy</Link>
            <span>•</span>
            <button
              onClick={() => router.push('/app?pricing=true')}
              className="hover:text-green-600 transition font-medium text-green-600 cursor-pointer"
            >
              Plans &amp; Pricing
            </button>
            <span>•</span>
            <a href="mailto:support@resumefit.com" className="hover:text-green-600 transition">Support</a>
          </div>
        </div>
      </div>

      {/* Modal: Create Resume */}
      {showCreateResume && (
        <form
          onSubmit={createResume}
          onClick={() => setShowCreateResume(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border shadow-md rounded-lg w-full max-w-sm p-6"
          >
            <h2 className="text-xl font-bold mb-4">Create a Resume</h2>
            <input
              type="text"
              placeholder="Enter resume title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg mb-4 text-sm focus:border-green-600 outline-none"
              required
            />
            <button className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold">
              Create
            </button>
            <XIcon
              onClick={() => setShowCreateResume(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            />
          </div>
        </form>
      )}

      {/* Modal: Upload Existing */}
      {showUploadResume && (
        <form
          onSubmit={uploadResume}
          onClick={() => setShowUploadResume(false)}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border shadow-md rounded-lg w-full max-w-sm p-6"
          >
            <h2 className="text-xl font-bold mb-4">Upload a Resume</h2>
            <input
              type="text"
              placeholder="Enter resume title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg mb-4 text-sm focus:border-green-600 outline-none"
              required
            />
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setResume(e.target.files[0])}
              className="w-full px-4 py-2 border rounded-lg mb-4 text-sm focus:border-green-600 outline-none"
              required
            />
            <button
              disabled={isLoading}
              className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold flex items-center justify-center gap-2"
            >
              {isLoading && <LoaderCircleIcon className="animate-spin size-4" />}
              <span>{isLoading ? 'Processing...' : 'Upload & Parse'}</span>
            </button>
            <XIcon
              onClick={() => setShowUploadResume(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            />
          </div>
        </form>
      )}

      {/* Modal: Edit Title */}
      {editResumeId && (
        <form
          onSubmit={editTitle}
          onClick={() => setEditResumeId('')}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white border shadow-md rounded-lg w-full max-w-sm p-6"
          >
            <h2 className="text-xl font-bold mb-4">Edit Resume Title</h2>
            <input
              type="text"
              placeholder="Enter resume title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg mb-4 text-sm focus:border-green-600 outline-none"
              required
            />
            <button className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-semibold">
              Update
            </button>
            <XIcon
              onClick={() => setEditResumeId('')}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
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
