"use client";

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { logout } from '../store/authSlice';
import { GraduationCap, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const logoutUser = () => {
    router.push('/');
    dispatch(logout());
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <nav className="flex items-center justify-between max-w-6xl mx-auto px-6 h-16 text-slate-800">
        <Link href="/" className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-green-600 flex items-center justify-center text-white shadow-sm shadow-green-600/20">
            <GraduationCap className="size-4.5 text-white" />
          </div>
          <span className="font-bold text-lg text-slate-900 tracking-tight">ResumeFit</span>
        </Link>

        <div className="flex items-center gap-4 text-xs">
          <span className="text-slate-500 font-medium hidden sm:inline">
            Hi, <strong className="text-slate-900">{user?.name || 'Candidate'}</strong>
          </span>

          <Link
            href="/pricing"
            className="text-slate-600 hover:text-green-600 font-medium transition hidden md:inline"
          >
            Pricing
          </Link>

          <button
            onClick={logoutUser}
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 border border-slate-200 px-3.5 py-1.5 rounded-full hover:bg-slate-50 transition cursor-pointer active:scale-95 font-medium"
          >
            <LogOut size={13} />
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
