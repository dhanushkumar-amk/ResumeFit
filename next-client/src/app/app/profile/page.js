"use client";

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Trash2,
  LoaderCircle,
  Eye,
  EyeOff,
  ExternalLink,
  Shield,
  CreditCard,
  User as UserIcon,
  KeyRound,
  AlertTriangle,
} from 'lucide-react';
import api from '../../../configs/api';
import { updateUser, logout } from '../../../store/authSlice';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  // Profile Edit State
  const [name, setName] = useState(user?.name || '');
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);

  // Password Change State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Account Delete State
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  // 1. Update Profile (Name)
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    setIsUpdatingProfile(true);
    try {
      const { data } = await api.put(
        '/api/users/profile',
        { name: name.trim() },
        { headers: { Authorization: token } }
      );
      dispatch(updateUser({ name: data.user.name }));
      toast.success(data.message || 'Profile updated successfully');
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  // 2. Change Password
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!currentPassword) {
      toast.error('Please enter your current password');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters long');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setIsChangingPassword(true);
    try {
      const { data } = await api.put(
        '/api/users/change-password',
        { currentPassword, newPassword },
        { headers: { Authorization: token } }
      );
      toast.success(data.message || 'Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsChangingPassword(false);
    }
  };

  // 3. Delete Account & All Data
  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      'Are you completely sure? This will permanently delete your account, all saved resumes, and personal data. This action cannot be reversed.'
    );
    if (!confirmed) return;

    setIsDeletingAccount(true);
    try {
      const { data } = await api.delete('/api/users/account', {
        headers: { Authorization: token },
      });
      toast.success(data.message || 'Account successfully deleted');
      dispatch(logout());
      router.push('/');
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
      setIsDeletingAccount(false);
    }
  };

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 pb-28">
      {/* Page Header Container */}
      <div className="bg-white border-b border-zinc-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-0">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-4">
            <Link href="/app" className="hover:text-zinc-900 transition flex items-center gap-1 font-medium">
              <ArrowLeft size={13} />
              <span>Dashboard</span>
            </Link>
            <span>/</span>
            <span className="text-zinc-800 font-medium">Settings</span>
          </div>

          {/* Heading */}
          <div className="pb-6">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
              Account Settings
            </h1>
            <p className="text-sm text-zinc-500 mt-1">
              Manage your personal information, authentication credentials, and subscription.
            </p>
          </div>

          {/* Secondary Tab Bar (Linear / Vercel style) */}
          <div className="flex items-center gap-6 text-sm font-medium border-t border-zinc-100 pt-1 -mb-px">
            <span className="text-zinc-950 border-b-2 border-zinc-950 py-3 text-xs sm:text-sm font-semibold">
              General
            </span>
            <Link
              href="/pricing"
              className="text-zinc-500 hover:text-zinc-900 py-3 text-xs sm:text-sm transition flex items-center gap-1"
            >
              <span>Plans &amp; Billing</span>
              <ExternalLink size={12} className="opacity-60" />
            </Link>
            <Link
              href="/app"
              className="text-zinc-500 hover:text-zinc-900 py-3 text-xs sm:text-sm transition"
            >
              My Resumes
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 space-y-8">

        {/* ===================== CARD 1: PROFILE INFORMATION ===================== */}
        <section className="bg-white rounded-xl border border-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <form onSubmit={handleUpdateProfile}>
            <div className="p-6 sm:p-7 space-y-6">
              <div>
                <h2 className="text-base font-semibold text-zinc-900">Personal Information</h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Update your display name across your tailored resumes and account exports.
                </p>
              </div>

              {/* Avatar + Info Banner */}
              <div className="flex items-center gap-4 py-2">
                <div className="size-14 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-800 font-bold text-lg flex items-center justify-center shrink-0 select-none">
                  {userInitial}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{user?.name || 'Candidate'}</p>
                  <p className="text-xs text-zinc-500">{user?.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full bg-white border border-zinc-300 rounded-lg h-9 px-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none transition"
                  />
                  <p className="text-[11px] text-zinc-400 mt-1.5">
                    This will appear at the top of your tailored resumes.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-medium text-zinc-700">
                      Email Address
                    </label>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                      <CheckCircle2 size={11} /> Verified
                    </span>
                  </div>
                  <input
                    type="email"
                    disabled
                    value={user?.email || ''}
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-lg h-9 px-3 text-sm text-zinc-500 cursor-not-allowed select-none"
                  />
                  <p className="text-[11px] text-zinc-400 mt-1.5">
                    Your primary authentication email managed via Resend OTP.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Bar */}
            <div className="bg-zinc-50/70 border-t border-zinc-100 px-6 sm:px-7 py-3 flex items-center justify-between">
              <span className="text-xs text-zinc-400">
                Please use 32 characters maximum.
              </span>
              <button
                type="submit"
                disabled={isUpdatingProfile}
                className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg px-4 py-1.5 text-xs font-medium transition active:scale-[0.98] disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
              >
                {isUpdatingProfile && <LoaderCircle size={13} className="animate-spin" />}
                <span>{isUpdatingProfile ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* ===================== CARD 2: SECURITY & PASSWORD ===================== */}
        <section className="bg-white rounded-xl border border-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <form onSubmit={handleChangePassword}>
            <div className="p-6 sm:p-7 space-y-6">
              <div>
                <h2 className="text-base font-semibold text-zinc-900">Password &amp; Security</h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Update your password to keep your account safe.
                </p>
              </div>

              <div className="max-w-md space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      type={showCurrentPassword ? 'text' : 'password'}
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-white border border-zinc-300 rounded-lg h-9 px-3 pr-9 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-0.5 cursor-pointer"
                    >
                      {showCurrentPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full bg-white border border-zinc-300 rounded-lg h-9 px-3 pr-9 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 p-0.5 cursor-pointer"
                      >
                        {showNewPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-white border border-zinc-300 rounded-lg h-9 px-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none transition"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Bar */}
            <div className="bg-zinc-50/70 border-t border-zinc-100 px-6 sm:px-7 py-3 flex items-center justify-between">
              <span className="text-xs text-zinc-400">
                Minimum 6 characters.
              </span>
              <button
                type="submit"
                disabled={isChangingPassword}
                className="bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg px-4 py-1.5 text-xs font-medium transition active:scale-[0.98] disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
              >
                {isChangingPassword && <LoaderCircle size={13} className="animate-spin" />}
                <span>{isChangingPassword ? 'Updating...' : 'Update Password'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* ===================== CARD 3: ACTIVE PLAN & BILLING ===================== */}
        <section className="bg-white rounded-xl border border-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-semibold text-zinc-900">Active Subscription</h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Review your current plan quotas, tailoring limits, and features.
                </p>
              </div>

              <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60 w-fit">
                Free Tier
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 rounded-lg bg-zinc-50 border border-zinc-100">
                <span className="text-zinc-400 font-medium block mb-1">Tailored Resumes</span>
                <span className="text-zinc-900 font-bold text-sm">2 Total Runs</span>
              </div>
              <div className="p-3.5 rounded-lg bg-zinc-50 border border-zinc-100">
                <span className="text-zinc-400 font-medium block mb-1">ATS Match Engine</span>
                <span className="text-zinc-900 font-bold text-sm">Included</span>
              </div>
              <div className="p-3.5 rounded-lg bg-zinc-50 border border-zinc-100">
                <span className="text-zinc-400 font-medium block mb-1">LaTeX &amp; PDF</span>
                <span className="text-zinc-900 font-bold text-sm">Classic Templates</span>
              </div>
            </div>
          </div>

          <div className="bg-zinc-50/70 border-t border-zinc-100 px-6 sm:px-7 py-3 flex items-center justify-between">
            <span className="text-xs text-zinc-500">
              Need more tailorings or cover letters?
            </span>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              <span>Upgrade to Monthly Pass (₹199)</span>
              <ExternalLink size={12} />
            </Link>
          </div>
        </section>

        {/* ===================== CARD 4: DANGER ZONE (DPDP ACT) ===================== */}
        <section className="bg-white rounded-xl border border-red-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="p-6 sm:p-7">
            <h2 className="text-base font-semibold text-red-900">Delete Account &amp; Personal Data</h2>
            <p className="text-xs text-zinc-600 mt-1 max-w-xl leading-relaxed">
              In accordance with India's Digital Personal Data Protection Act, 2023 (DPDP Act), you can permanently erase your account, all generated LaTeX source files, and saved resumes. This action is irreversible.
            </p>
          </div>

          <div className="bg-red-50/50 border-t border-red-100 px-6 sm:px-7 py-3 flex items-center justify-between">
            <span className="text-xs text-red-700/80">
              A confirmation dialog will appear before deletion.
            </span>
            <button
              onClick={handleDeleteAccount}
              disabled={isDeletingAccount}
              className="bg-red-600 hover:bg-red-700 text-white rounded-lg px-3.5 py-1.5 text-xs font-medium transition active:scale-[0.98] disabled:opacity-60 flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 size={13} />
              <span>{isDeletingAccount ? 'Deleting...' : 'Delete Account'}</span>
            </button>
          </div>
        </section>

      </main>
    </div>
  );
}
