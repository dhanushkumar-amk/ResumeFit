"use client";

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { logout } from '../store/authSlice';
import { User } from 'lucide-react';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const logoutUser = () => {
    router.push('/');
    dispatch(logout());
  };

  return (
    <div className="shadow-xs bg-white border-b border-slate-100">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 py-3.5 text-slate-800 transition-all">
        <Link href="/">
          <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link
            href="/app/profile"
            className="flex items-center gap-2 hover:text-green-600 transition font-medium text-xs text-slate-700"
            title="Profile & Settings"
          >
            <div className="size-7 rounded-full bg-green-50 border border-green-200 text-green-700 flex items-center justify-center font-bold">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <span className="max-sm:hidden">Hi, {user?.name}</span>
          </Link>
          <button
            onClick={logoutUser}
            className="bg-white hover:bg-slate-50 border border-gray-300 px-6 py-1.5 rounded-full active:scale-95 transition-all text-xs cursor-pointer"
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
