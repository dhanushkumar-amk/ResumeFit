"use client";

import React, { Suspense, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import ResumePreview from '../../../components/ResumePreview';
import Loader from '../../../components/Loader';
import { ArrowLeftIcon, DownloadIcon } from 'lucide-react';
import api from '../../../configs/api';

function PreviewContent() {
  const params = useParams();
  const resumeId = params?.resumeId;

  const [isLoading, setIsLoading] = useState(true);
  const [resumeData, setResumeData] = useState(null);

  const loadResume = async () => {
    try {
      if (!resumeId) return;
      const { data } = await api.get('/api/resumes/public/' + resumeId);
      setResumeData(data.resume);
    } catch (error) {
      console.log(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (resumeId) {
      loadResume();
    }
  }, [resumeId]);

  return resumeData ? (
    <div className="min-h-screen bg-slate-100 print:bg-white">
      <div className="no-print max-w-[850px] mx-auto px-4 pt-6 pb-2 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors"
        >
          <ArrowLeftIcon className="size-4" />
          Back to ResumeFit
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-xs transition-colors"
        >
          <DownloadIcon className="size-4" />
          Download / Print PDF
        </button>
      </div>
      <div className="max-w-[850px] mx-auto pb-10 print:p-0 print:m-0 print:max-w-none">
        <ResumePreview
          data={resumeData}
          template={resumeData.template}
          accentColor={resumeData.accent_color}
        />
      </div>
    </div>
  ) : (
    <div>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="flex flex-col items-center justify-center h-screen">
          <p className="text-center text-6xl text-slate-400 font-medium">
            Resume not found
          </p>
          <Link
            href="/"
            className="mt-6 bg-green-500 hover:bg-green-600 text-white rounded-full px-6 h-9 m-1 ring-offset-1 ring-1 ring-green-400 flex items-center transition-colors"
          >
            <ArrowLeftIcon className="mr-2 size-4" />
            go to home page
          </Link>
        </div>
      )}
    </div>
  );
}

export default function Preview() {
  return (
    <Suspense fallback={<Loader />}>
      <PreviewContent />
    </Suspense>
  );
}
