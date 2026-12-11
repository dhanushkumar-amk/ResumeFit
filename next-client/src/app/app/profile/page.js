"use client";

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Trash2,
  LoaderCircle,
  Eye,
  EyeOff,
  User as UserIcon,
  KeyRound,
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

  // Email Verification State
  const [verifyOtpSent, setVerifyOtpSent] = useState(false);
  const [verifyOtpCode, setVerifyOtpCode] = useState('');
  const [isSendingVerifyOtp, setIsSendingVerifyOtp] = useState(false);
  const [isVerifyingEmail, setIsVerifyingEmail] = useState(false);

  const handleSendVerifyOtp = async () => {
    setIsSendingVerifyOtp(true);
    try {
      const { data } = await api.post(
        '/api/users/send-verify-otp',
        {},
        { headers: { Authorization: token } }
      );
      setVerifyOtpSent(true);
      toast.success(data.message || 'Verification OTP sent to your email');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to send OTP');
    } finally {
      setIsSendingVerifyOtp(false);
    }
  };

  const handleVerifyEmail = async (e) => {
    e.preventDefault();
    if (!verifyOtpCode.trim()) return;
    setIsVerifyingEmail(true);
    try {
      const { data } = await api.post(
        '/api/users/verify-email',
        { otp: verifyOtpCode.trim() },
        { headers: { Authorization: token } }
      );
      if (data.user) {
        dispatch(updateUser({ isEmailVerified: true }));
      }
      setVerifyOtpSent(false);
      setVerifyOtpCode('');
      toast.success(data.message || 'Email verified successfully');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Invalid verification code');
    } finally {
      setIsVerifyingEmail(false);
    }
  };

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
      {/* Header Container */}
      <div className="bg-white border-b border-zinc-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
            <Link href="/app" className="hover:text-zinc-900 transition flex items-center gap-1 font-medium">
              <ArrowLeft size={13} />
              <span>Dashboard</span>
            </Link>
            <span>/</span>
            <span className="text-zinc-800 font-medium">Profile Settings</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
            Profile Settings
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            Manage your personal profile information and authentication credentials.
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 space-y-8">

        {/* ===================== CARD 1: PERSONAL INFORMATION ===================== */}
        <section className="bg-white rounded-xl border border-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <form onSubmit={handleUpdateProfile}>
            <div className="p-6 sm:p-7 space-y-6">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-zinc-100 text-zinc-700">
                  <UserIcon size={16} />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-zinc-900">Personal Information</h2>
                  <p className="text-xs text-zinc-500">
                    Your display name appears on your tailored resumes and account exports.
                  </p>
                </div>
              </div>

              {/* Monogram Avatar & Email */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-y border-zinc-100">
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-full bg-emerald-50 border border-emerald-200 text-[#15803D] font-semibold text-lg flex items-center justify-center shrink-0 select-none">
                    {userInitial}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">{user?.name || 'Candidate'}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs text-zinc-500">{user?.email}</p>
                      {user?.isEmailVerified ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-[#15803D] border border-emerald-200">
                          <CheckCircle2 size={11} /> Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-zinc-100 text-zinc-600 border border-zinc-200">
                          Unverified
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-700 border border-zinc-200 font-medium capitalize">
                    {user?.plan || 'free'} plan
                  </span>
                  <span className="font-mono-tabular px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-800 border border-zinc-200 font-medium">
                    {user?.credits ?? 0} credits
                  </span>
                </div>
              </div>

              {!user?.isEmailVerified && (
                <div className="p-4 rounded-lg bg-[#FAFAFA] border border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-zinc-900">Verify your email address</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      Confirm your email with a 6-digit OTP code to secure your account.
                    </p>
                  </div>
                  {!verifyOtpSent ? (
                    <button
                      type="button"
                      onClick={handleSendVerifyOtp}
                      disabled={isSendingVerifyOtp}
                      className="px-3.5 py-1.5 rounded-lg bg-[#09090B] hover:bg-zinc-800 text-white text-xs font-medium transition-colors shrink-0 disabled:opacity-50"
                    >
                      {isSendingVerifyOtp ? 'Sending...' : 'Send verification OTP'}
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        value={verifyOtpCode}
                        onChange={(e) => setVerifyOtpCode(e.target.value)}
                        placeholder="6-digit OTP"
                        className="font-mono-tabular w-28 px-2.5 py-1.5 text-xs text-center"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyEmail}
                        disabled={isVerifyingEmail}
                        className="px-3.5 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-medium transition-colors disabled:opacity-50"
                      >
                        {isVerifyingEmail ? 'Verifying...' : 'Verify'}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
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
                    Displayed at the top of generated resumes.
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
                    Primary authentication email managed via Resend OTP.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Footer */}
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

        {/* ===================== CARD 2: PASSWORD & SECURITY ===================== */}
        <section className="bg-white rounded-xl border border-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <form onSubmit={handleChangePassword}>
            <div className="p-6 sm:p-7 space-y-6">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-zinc-100 text-zinc-700">
                  <KeyRound size={16} />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-zinc-900">Password &amp; Security</h2>
                  <p className="text-xs text-zinc-500">
                    Update your account password to maintain secure access.
                  </p>
                </div>
              </div>

              <div className="max-w-md space-y-4 pt-1">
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

            {/* Action Footer */}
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

        {/* ===================== BILLING & PAYMENT HISTORY ===================== */}
        <section className="bg-white rounded-xl border border-zinc-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-zinc-900">Billing &amp; Plan</h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Current subscription status, remaining credits, and past payment receipts.
                </p>
              </div>
              <Link
                href="/pricing"
                className="px-3.5 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-medium transition-colors"
              >
                Upgrade or add credits
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-lg bg-[#FAFAFA] border border-zinc-200">
                <p className="text-[11px] text-zinc-500">Current plan</p>
                <p className="text-sm font-semibold text-zinc-900 capitalize mt-0.5">
                  {user?.plan === 'monthly' ? 'Monthly Pass' : user?.plan === 'lifetime' ? 'Lifetime' : 'Free'}
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-[#FAFAFA] border border-zinc-200">
                <p className="text-[11px] text-zinc-500">Credits remaining</p>
                <p className="font-mono-tabular text-sm font-semibold text-zinc-900 mt-0.5">
                  {user?.credits ?? 0}
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-[#FAFAFA] border border-zinc-200">
                <p className="text-[11px] text-zinc-500">Plan validity</p>
                <p className="font-mono-tabular text-sm font-semibold text-zinc-900 mt-0.5">
                  {user?.plan === 'lifetime'
                    ? 'Lifetime'
                    : user?.planExpiresAt
                    ? new Date(user.planExpiresAt).toLocaleDateString()
                    : 'No expiry'}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-medium text-zinc-700 mb-2">Payment history</h3>
              {Array.isArray(user?.paymentHistory) && user.paymentHistory.length > 0 ? (
                <div className="border border-zinc-200 rounded-lg overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#FAFAFA] border-b border-zinc-200 text-zinc-500">
                      <tr>
                        <th className="py-2.5 px-3 font-medium">Date</th>
                        <th className="py-2.5 px-3 font-medium">Plan</th>
                        <th className="py-2.5 px-3 font-medium">Amount</th>
                        <th className="py-2.5 px-3 font-medium">Payment ID</th>
                        <th className="py-2.5 px-3 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                      {[...user.paymentHistory].reverse().map((tx, idx) => (
                        <tr key={idx} className="text-zinc-700">
                          <td className="py-2.5 px-3 font-mono-tabular">
                            {tx.createdAt ? new Date(tx.createdAt).toLocaleDateString() : '-'}
                          </td>
                          <td className="py-2.5 px-3 capitalize">{tx.plan || '-'}</td>
                          <td className="py-2.5 px-3 font-mono-tabular">₹{tx.amount ?? 0}</td>
                          <td className="py-2.5 px-3 font-mono-tabular text-zinc-500 truncate max-w-[160px]">
                            {tx.paymentId || tx.orderId || '-'}
                          </td>
                          <td className="py-2.5 px-3">
                            <span className="px-2 py-0.5 rounded bg-emerald-50 text-[#15803D] border border-emerald-200 text-[11px] font-medium capitalize">
                              {tx.status || 'paid'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-xs text-zinc-500 py-4 px-3 bg-[#FAFAFA] border border-zinc-200 rounded-lg">
                  No payments recorded yet.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* ===================== CARD 3: DANGER ZONE (DPDP ACT) ===================== */}
        <section className="bg-white rounded-xl border border-red-200 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="p-6 sm:p-7">
            <h2 className="text-base font-semibold text-red-900">Delete Account &amp; Personal Data</h2>
            <p className="text-xs text-zinc-600 mt-1 max-w-xl leading-relaxed">
              In accordance with India's Digital Personal Data Protection Act, 2023 (DPDP Act), you can permanently erase your account, all generated LaTeX source files, and saved resumes. This action cannot be reversed.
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
