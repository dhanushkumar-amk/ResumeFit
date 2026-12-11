"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import {
  ArrowLeft,
  Briefcase,
  ExternalLink,
  Loader2,
  PlusIcon,
  TrashIcon,
  XIcon,
} from 'lucide-react';
import api from '../../../configs/api';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = [
  { id: 'saved', label: 'Saved', badge: 'bg-zinc-100 text-zinc-700 border-zinc-200' },
  { id: 'applied', label: 'Applied', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
  { id: 'interview', label: 'Interview', badge: 'bg-amber-50 text-amber-700 border-amber-200' },
  { id: 'offer', label: 'Offer', badge: 'bg-emerald-50 text-[#15803D] border-emerald-200' },
  { id: 'rejected', label: 'Rejected', badge: 'bg-rose-50 text-rose-700 border-rose-200' },
];

export default function ApplicationsPage() {
  const { token } = useSelector((state) => state.auth);

  const [applications, setApplications] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [coverLetters, setCoverLetters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  const [showModal, setShowModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    company: '',
    role: '',
    status: 'applied',
    jobUrl: '',
    resumeId: '',
    coverLetterId: '',
    appliedDate: new Date().toISOString().slice(0, 10),
    notes: '',
  });

  useEffect(() => {
    if (!token) return;
    const loadAll = async () => {
      try {
        setIsLoading(true);
        const [appRes, resRes, clRes] = await Promise.all([
          api.get('/api/applications/user', { headers: { Authorization: token } }),
          api.get('/api/users/resumes', { headers: { Authorization: token } }),
          api.get('/api/cover-letters/user', { headers: { Authorization: token } }),
        ]);
        setApplications(appRes.data?.applications || []);
        setResumes(resRes.data?.resumes || []);
        setCoverLetters(clRes.data?.coverLetters || []);
      } catch (error) {
        toast.error(error?.response?.data?.message || 'Failed to load applications');
      } finally {
        setIsLoading(false);
      }
    };
    loadAll();
  }, [token]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const { data } = await api.post('/api/applications/create', form, {
        headers: { Authorization: token },
      });
      if (data?.application) {
        setApplications((prev) => [data.application, ...prev]);
      }
      toast.success('Application added');
      setShowModal(false);
      setForm({
        company: '',
        role: '',
        status: 'applied',
        jobUrl: '',
        resumeId: '',
        coverLetterId: '',
        appliedDate: new Date().toISOString().slice(0, 10),
        notes: '',
      });
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to add application');
    } finally {
      setIsSaving(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const { data } = await api.put(
        `/api/applications/update/${id}`,
        { status: newStatus },
        { headers: { Authorization: token } }
      );
      if (data?.application) {
        setApplications((prev) => prev.map((a) => (a._id === id ? data.application : a)));
      }
      toast.success('Status updated');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      await api.delete(`/api/applications/delete/${id}`, {
        headers: { Authorization: token },
      });
      setApplications((prev) => prev.filter((a) => a._id !== id));
      toast.success('Application deleted');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to delete');
    }
  };

  const filtered =
    statusFilter === 'all'
      ? applications
      : applications.filter((a) => a.status === statusFilter);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-zinc-200/80">
        <div>
          <Link
            href="/app"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-800 mb-2 transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back to Workspace
          </Link>
          <h1 className="font-display text-3xl font-semibold text-[#09090B] tracking-tight">
            Job applications
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Track roles you&apos;ve applied to along with the resume and cover letter you sent.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-medium rounded-lg transition-colors self-start sm:self-auto"
        >
          <PlusIcon className="size-4" />
          Add application
        </button>
      </div>

      {/* Status Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap items-center gap-1 bg-[#F4F4F5] p-1 rounded-lg border border-zinc-200/80">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
              statusFilter === 'all' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            All ({applications.length})
          </button>
          {STATUS_OPTIONS.map((opt) => {
            const count = applications.filter((a) => a.status === opt.id).length;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                  statusFilter === opt.id
                    ? 'bg-white text-zinc-900 shadow-2xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {opt.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20 text-zinc-500 gap-2 text-sm">
          <Loader2 className="size-4 animate-spin text-[#15803D]" />
          Loading applications...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-dashed border-zinc-300 rounded-xl p-12 text-center">
          <div className="size-11 rounded-lg bg-[#F4F4F5] border border-zinc-200 text-zinc-500 flex items-center justify-center mx-auto mb-3">
            <Briefcase className="size-5" strokeWidth={1.5} />
          </div>
          <h3 className="text-sm font-medium text-zinc-900">No applications tracked yet</h3>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-1 mb-5">
            Log a company and role and link the resume and cover letter you submitted.
          </p>
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#15803D] hover:bg-[#166534] text-white text-xs font-medium rounded-lg transition-colors"
          >
            <PlusIcon className="size-3.5" />
            Add your first application
          </button>
        </div>
      ) : (
        <div className="bg-white border border-zinc-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFAFA] border-b border-zinc-200 text-zinc-500">
              <tr>
                <th className="py-3 px-4 font-medium">Company &amp; Role</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Linked Resume</th>
                <th className="py-3 px-4 font-medium">Cover Letter</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filtered.map((app) => (
                <tr key={app._id} className="hover:bg-zinc-50/70 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-zinc-900 flex items-center gap-1.5">
                      <span>{app.company}</span>
                      {app.jobUrl && (
                        <a
                          href={app.jobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-400 hover:text-[#15803D]"
                          title="Open job posting"
                        >
                          <ExternalLink className="size-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-zinc-600 mt-0.5">{app.role}</p>
                    {app.notes && (
                      <p className="text-[11px] text-zinc-400 mt-1 line-clamp-1">{app.notes}</p>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={app.status}
                      onChange={(e) => handleStatusChange(app._id, e.target.value)}
                      className="px-2.5 py-1 text-xs rounded-md border border-zinc-200 bg-white"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4">
                    {app.resumeId?._id ? (
                      <Link
                        href={`/app/builder/${app.resumeId._id}`}
                        className="text-[#15803D] hover:underline font-medium"
                      >
                        {app.resumeId.title || 'Resume'}
                      </Link>
                    ) : (
                      <span className="text-zinc-400">-</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    {app.coverLetterId?._id ? (
                      <Link
                        href={`/app/cover-letter/${app.coverLetterId._id}`}
                        className="text-[#15803D] hover:underline font-medium"
                      >
                        {app.coverLetterId.title || 'Cover Letter'}
                      </Link>
                    ) : (
                      <span className="text-zinc-400">-</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-mono-tabular text-zinc-500">
                    {app.appliedDate || '-'}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(app._id)}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete application"
                    >
                      <TrashIcon className="size-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Application Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] max-w-lg w-full p-6 border border-zinc-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-zinc-900">Add job application</h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 text-zinc-400 hover:text-zinc-700 rounded-lg"
              >
                <XIcon className="size-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">Company</label>
                  <input
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    placeholder="e.g. Stripe"
                    className="w-full px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">Role</label>
                  <input
                    type="text"
                    required
                    value={form.role}
                    onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                    placeholder="e.g. Backend Engineer"
                    className="w-full px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
                    className="w-full px-3 py-2 text-sm"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">Applied date</label>
                  <input
                    type="date"
                    value={form.appliedDate}
                    onChange={(e) => setForm((p) => ({ ...p, appliedDate: e.target.value }))}
                    className="w-full px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Job posting URL (optional)
                </label>
                <input
                  type="url"
                  value={form.jobUrl}
                  onChange={(e) => setForm((p) => ({ ...p, jobUrl: e.target.value }))}
                  placeholder="https://..."
                  className="w-full px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Linked resume
                  </label>
                  <select
                    value={form.resumeId}
                    onChange={(e) => setForm((p) => ({ ...p, resumeId: e.target.value }))}
                    className="w-full px-3 py-2 text-sm"
                  >
                    <option value="">None</option>
                    {resumes.map((r) => (
                      <option key={r._id} value={r._id}>
                        {r.title || 'Untitled Resume'}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1">
                    Linked cover letter
                  </label>
                  <select
                    value={form.coverLetterId}
                    onChange={(e) => setForm((p) => ({ ...p, coverLetterId: e.target.value }))}
                    className="w-full px-3 py-2 text-sm"
                  >
                    <option value="">None</option>
                    {coverLetters.map((cl) => (
                      <option key={cl._id} value={cl._id}>
                        {cl.title || 'Untitled Cover Letter'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Notes (optional)
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Recruiter contact, interview date, salary range..."
                  className="w-full px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#15803D] hover:bg-[#166534] text-white rounded-lg disabled:opacity-50"
                >
                  {isSaving && <Loader2 className="size-3.5 animate-spin" />}
                  Save application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
