"use client";

import React from 'react';
import Navbar from '../../components/Navbar';
import { useSelector } from 'react-redux';
import Loader from '../../components/Loader';
import Login from '../../components/Login';

export default function AppLayout({ children }) {
  const { user, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <Loader />;
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] print:bg-white print:min-h-0">
      <Navbar />
      {children}
    </div>
  );
}
