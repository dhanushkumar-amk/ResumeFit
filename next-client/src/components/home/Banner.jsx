import React from 'react';
import Link from 'next/link';

const Banner = () => {
  return (
    <div className="w-full py-2 px-4 text-xs text-zinc-600 text-center bg-[#F4F4F5] border-b border-zinc-200/80">
      <p>
        ATS scoring, tailored cover letters, and LaTeX export included in every workspace{' '}
        <Link href="/ats-score" className="text-[#15803D] font-medium hover:underline ml-1">
          Check your ATS score
        </Link>
      </p>
    </div>
  );
};

export default Banner;
