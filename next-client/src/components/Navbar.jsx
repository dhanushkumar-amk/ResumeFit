"use client";

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { logout } from '../store/authSlice';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const logoutUser = () => {
    router.push('/');
    dispatch(logout());
  };

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : 'U';

  const isLinkActive = (path) => {
    if (path === '/' && pathname === '/') return true;
    if (path === '/app' && pathname === '/app') return true;
    if (path === '/pricing' && pathname === '/pricing') return true;
    if (path === '/contact' && pathname === '/contact') return true;
    return false;
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <nav className="flex items-center justify-between w-full py-3.5 px-6 md:px-16 lg:px-24 xl:px-40 text-sm">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <img src="/logo.svg" alt="ResumeFit" className="h-10 w-auto" />
          </Link>

          {/* Desktop Navigation Links (Unified across all pages) */}
          <div className="hidden md:flex items-center gap-7 transition duration-300 font-medium text-slate-700">
            <Link
              href="/"
              className={'transition hover:text-green-600 ' + (isLinkActive('/') ? 'text-green-600 font-semibold' : '')}
            >
              Home
            </Link>

            {user && (
              <Link
                href="/app"
                className={'transition hover:text-green-600 ' + (isLinkActive('/app') ? 'text-green-600 font-semibold' : '')}
              >
                Dashboard
              </Link>
            )}

            <Link href="/#features" className="hover:text-green-600 transition">
              Features
            </Link>

            <Link href="/#testimonials" className="hover:text-green-600 transition">
              Testimonials
            </Link>

            <Link
              href="/pricing"
              className={'transition hover:text-green-600 ' + (isLinkActive('/pricing') ? 'text-green-600 font-semibold' : '')}
            >
              Pricing
            </Link>

            <Link
              href="/contact"
              className={'transition hover:text-green-600 ' + (isLinkActive('/contact') ? 'text-green-600 font-semibold' : '')}
            >
              Contact
            </Link>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            {!user ? (
              <>
                <Link
                  href="/app?state=login"
                  className="hidden md:block px-5 py-2 border border-slate-200 active:scale-95 hover:bg-slate-50 transition-all rounded-full text-xs font-semibold text-slate-700"
                >
                  Login
                </Link>
                <Link
                  href="/app?state=register"
                  className="hidden md:block px-5 py-2 bg-green-500 hover:bg-green-600 active:scale-95 transition-all rounded-full text-xs font-semibold text-white shadow-sm shadow-green-600/20"
                >
                  Get started
                </Link>
              </>
            ) : (
              <>
                {/* User Profile Pill Link */}
                <Link
                  href="/app/profile"
                  className={'flex items-center gap-2 hover:opacity-85 transition rounded-full p-1 pr-3 border ' + (pathname === '/app/profile' ? 'border-green-600 bg-green-50/50' : 'border-slate-200 hover:bg-slate-50')}
                  title="Profile & Settings"
                >
                  <div className="size-7 rounded-full bg-green-50 border border-green-200 text-green-700 flex items-center justify-center font-bold text-xs select-none">
                    {userInitial}
                  </div>
                  <span className="text-xs font-semibold text-slate-700 max-w-[120px] truncate max-sm:hidden">
                    Hi, {user.name}
                  </span>
                </Link>

                {/* Logout Button */}
                <button
                  onClick={logoutUser}
                  className="bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 px-4 py-1.5 rounded-full active:scale-95 transition-all text-xs font-medium text-slate-600 cursor-pointer"
                >
                  Logout
                </button>
              </>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-1 text-slate-700 hover:text-slate-900 active:scale-90 transition"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Slide-down Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-6 py-4 flex flex-col gap-3.5 text-sm font-medium">
            <Link href="/" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">
              Home
            </Link>
            {user && (
              <Link href="/app" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">
                Dashboard
              </Link>
            )}
            <Link href="/#features" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">
              Features
            </Link>
            <Link href="/#testimonials" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">
              Testimonials
            </Link>
            <Link href="/pricing" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">
              Pricing
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="text-slate-800 hover:text-green-600">
              Contact
            </Link>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              {!user ? (
                <>
                  <Link
                    href="/app?state=login"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-center py-2.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700"
                  >
                    Login
                  </Link>
                  <Link
                    href="/app?state=register"
                    onClick={() => setMenuOpen(false)}
                    className="w-full text-center py-2.5 rounded-full bg-green-500 text-xs font-semibold text-white"
                  >
                    Get started
                  </Link>
                </>
              ) : (
                <div className="flex items-center justify-between pt-1">
                  <Link
                    href="/app/profile"
                    onClick={() => setMenuOpen(false)}
                    className="text-xs font-semibold text-slate-800 hover:text-green-600"
                  >
                    Profile Settings
                  </Link>
                  <button
                    onClick={logoutUser}
                    className="text-xs font-medium text-red-600 cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
