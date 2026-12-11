"use client";

import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

const formatUrl = (url) => {
  if (!url) return '';
  return url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
};

const CoverLetterPreview = ({ data }) => {
  const template = data?.template || 'classic';
  const accentColor = data?.accent_color || '#1F2937';
  const sender = data?.sender_info || {};
  const recipient = data?.recipient_info || {};

  const fullName = sender.full_name || 'Your Name';
  const profession = sender.profession || '';

  const bodyParagraphs = Array.isArray(data?.body_paragraphs)
    ? data.body_paragraphs.filter((p) => p && p.trim() !== '')
    : [];

  const renderContactItems = (isLight = false) => {
    const linkClass = isLight
      ? 'text-white/95 hover:underline inline-flex items-center gap-1'
      : 'text-gray-700 hover:underline inline-flex items-center gap-1';

    return (
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10pt]">
        {sender.email && (
          <a href={`mailto:${sender.email}`} className={linkClass}>
            <Mail className="size-3 shrink-0" />
            <span>{sender.email}</span>
          </a>
        )}
        {sender.phone && (
          <a href={`tel:${sender.phone}`} className={linkClass}>
            <Phone className="size-3 shrink-0" />
            <span>{sender.phone}</span>
          </a>
        )}
        {sender.location && (
          <span className={`inline-flex items-center gap-1 ${isLight ? 'text-white/90' : 'text-gray-600'}`}>
            <MapPin className="size-3 shrink-0" />
            <span>{sender.location}</span>
          </span>
        )}
        {sender.linkedin && (
          <a href={formatUrl(sender.linkedin)} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <Linkedin className="size-3 shrink-0" />
            <span>LinkedIn</span>
          </a>
        )}
        {sender.website && (
          <a href={formatUrl(sender.website)} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <Globe className="size-3 shrink-0" />
            <span>Portfolio</span>
          </a>
        )}
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col items-center bg-gray-100 py-4 px-2 sm:px-4 print:bg-white print:p-0">
      {/* Status Bar */}
      <div className="no-print docs-status-bar w-full max-w-[820px] mb-4 px-4 py-2.5 bg-white border border-gray-200 rounded-lg shadow-sm flex items-center justify-between text-xs text-gray-600">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-gray-800">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Printable Cover Letter (A4 Portrait • 210 × 297 mm)
          </span>
          <span className="text-gray-300">•</span>
          <span>Margins: 0.6 in all sides</span>
        </div>
        <span className="font-mono-tabular px-2.5 py-0.5 rounded bg-zinc-100 text-zinc-700 font-medium border border-zinc-200">
          1 Page
        </span>
      </div>

      {/* A4 Sheet */}
      <div id="cover-letter-print-sheet" className="w-full max-w-[820px] flex justify-center print:max-w-none">
        <div
          className="cover-letter-page w-full bg-white border border-gray-300 shadow-md rounded-sm relative overflow-hidden"
          style={{
            minHeight: '1123px',
            padding: template === 'modern' ? '0' : '0.6in 0.7in',
            boxSizing: 'border-box',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#111827',
          }}
        >
          {/* HEADER */}
          {template === 'modern' ? (
            <header
              className="cover-letter-header px-10 py-8 text-white"
              style={{ backgroundColor: accentColor }}
            >
              <h1 className="font-bold tracking-tight text-white" style={{ fontSize: '21pt', lineHeight: '1.2' }}>
                {fullName}
              </h1>
              {profession && (
                <p className="text-white/90 font-medium mt-1 mb-3" style={{ fontSize: '11pt' }}>
                  {profession}
                </p>
              )}
              {renderContactItems(true)}
            </header>
          ) : template === 'minimal' ? (
            <header className="cover-letter-header pb-5 mb-6 border-b border-gray-200">
              <h1
                className="font-light tracking-tight"
                style={{ fontSize: '22pt', lineHeight: '1.15', color: accentColor }}
              >
                {fullName}
              </h1>
              {profession && (
                <p className="text-gray-600 font-medium mt-1 mb-2.5" style={{ fontSize: '10.5pt' }}>
                  {profession}
                </p>
              )}
              {renderContactItems(false)}
            </header>
          ) : (
            <header
              className="cover-letter-header pb-4 mb-6 border-b-2"
              style={{ borderColor: accentColor }}
            >
              <h1
                className="font-bold uppercase tracking-wide"
                style={{ fontSize: '20pt', lineHeight: '1.2', color: accentColor }}
              >
                {fullName}
              </h1>
              {profession && (
                <p className="text-gray-700 font-semibold mt-0.5 mb-2" style={{ fontSize: '10.5pt' }}>
                  {profession}
                </p>
              )}
              {renderContactItems(false)}
            </header>
          )}

          {/* LETTER BODY */}
          <div
            className={template === 'modern' ? 'px-10 py-8' : ''}
            style={{ fontSize: '10.5pt', lineHeight: '1.6', color: '#1F2937' }}
          >
            {/* Date & Recipient */}
            <div className="mb-6 space-y-1">
              {recipient.date && (
                <p className="text-gray-600 mb-3" style={{ fontSize: '10pt' }}>
                  {recipient.date}
                </p>
              )}
              {(recipient.hiring_manager || recipient.company_name || recipient.company_address) && (
                <div className="text-gray-800 space-y-0.5">
                  {recipient.hiring_manager && <p className="font-semibold">{recipient.hiring_manager}</p>}
                  {recipient.company_name && <p className="font-medium">{recipient.company_name}</p>}
                  {recipient.company_address && (
                    <p className="text-gray-600 text-[10pt] whitespace-pre-line">{recipient.company_address}</p>
                  )}
                </div>
              )}
              {recipient.job_title && (
                <p className="pt-2 font-semibold" style={{ color: accentColor }}>
                  Re: Application for {recipient.job_title}
                </p>
              )}
            </div>

            {/* Salutation */}
            <p className="font-medium text-gray-900 mb-4">
              {data?.salutation || `Dear ${recipient.hiring_manager || 'Hiring Manager'},`}
            </p>

            {/* Paragraphs */}
            <div className="space-y-4 text-justify">
              {data?.opening_paragraph ? (
                <p className="whitespace-pre-line">{data.opening_paragraph}</p>
              ) : (
                <p className="text-gray-400 italic">
                  Your opening paragraph will appear here. Use AI Tailor or start typing on the left.
                </p>
              )}

              {bodyParagraphs.map((para, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}

              {data?.closing_paragraph && (
                <p className="whitespace-pre-line">{data.closing_paragraph}</p>
              )}
            </div>

            {/* Sign-off */}
            <div className="mt-8 space-y-3">
              <p>{data?.sign_off || 'Sincerely,'}</p>
              <p className="font-bold text-gray-900" style={{ color: template === 'minimal' ? '#111827' : accentColor }}>
                {fullName}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @page {
          size: A4 portrait;
          margin: 0;
        }

        @media print {
          html, body {
            width: 100% !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            overflow: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          header.sticky,
          header:not(.cover-letter-header),
          nav,
          footer,
          aside,
          .no-print,
          .print\\:hidden,
          .docs-status-bar,
          [role="status"] {
            display: none !important;
          }

          .cover-letter-header,
          header.cover-letter-header {
            display: block !important;
            visibility: visible !important;
          }

          #cover-letter-print-sheet {
            display: block !important;
            width: 210mm !important;
            margin: 0 auto !important;
            padding: 0 !important;
          }

          .cover-letter-page {
            width: 210mm !important;
            height: 297mm !important;
            min-height: 297mm !important;
            max-height: 297mm !important;
            margin: 0 auto !important;
            box-sizing: border-box !important;
            overflow: hidden !important;
            box-shadow: none !important;
            border: none !important;
            background: #ffffff !important;
          }

          a, a * {
            pointer-events: auto !important;
            cursor: pointer !important;
          }
        }
      `}</style>
    </div>
  );
};

export default CoverLetterPreview;
