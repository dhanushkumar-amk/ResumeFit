"use client";

import React, { Suspense, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import CoverLetterPreview from '../../../../components/CoverLetterPreview';
import Loader from '../../../../components/Loader';
import { ArrowLeftIcon, DownloadIcon } from 'lucide-react';
import api from '../../../../configs/api';

function PublicCoverLetterContent() {
  const params = useParams();
  const id = params?.id;

  const [isLoading, setIsLoading] = useState(true);
  const [coverLetter, setCoverLetter] = useState(null);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      try {
        const { data } = await api.get(`/api/cover-letters/public/${id}`);
        setCoverLetter(data.coverLetter);
      } catch (error) {
        console.error(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id]);

  if (isLoading) return <Loader />;

  if (!coverLetter) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#FAFAFA]">
        <p className="text-center text-3xl text-zinc-500 font-medium">
          Cover letter not found
        </p>
        <Link
          href="/"
          className="mt-6 bg-[#15803D] hover:bg-[#166534] text-white rounded-lg px-5 py-2.5 text-sm font-medium inline-flex items-center transition-colors"
        >
          <ArrowLeftIcon className="mr-2 size-4" />
          Go to home page
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] print:bg-white">
      <div className="no-print max-w-[850px] mx-auto px-4 pt-6 pb-2 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 font-medium transition-colors"
        >
          <ArrowLeftIcon className="size-4" />
          Back to ResumeFit
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors"
        >
          <DownloadIcon className="size-4" />
          Download / Print PDF
        </button>
      </div>
      <div className="max-w-[850px] mx-auto pb-10 print:p-0 print:m-0 print:max-w-none">
        <CoverLetterPreview data={coverLetter} />
      </div>
    </div>
  );
}

export default function PublicCoverLetterPage() {
  return (
    <Suspense fallback={<Loader />}>
      <PublicCoverLetterContent />
    </Suspense>
  );
}
