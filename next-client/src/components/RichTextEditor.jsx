"use client";

import React, { useRef } from 'react';
import { Bold, Italic, Underline } from 'lucide-react';

export default function RichTextEditor({
  value = '',
  onChange,
  rows = 5,
  placeholder = '',
  className = '',
}) {
  const textareaRef = useRef(null);

  const applyFormat = (type) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentVal = value || '';
    const selectedText = currentVal.substring(start, end);

    let prefix = '';
    let suffix = '';

    if (type === 'bold') {
      prefix = '**';
      suffix = '**';
    } else if (type === 'italic') {
      prefix = '*';
      suffix = '*';
    } else if (type === 'underline') {
      prefix = '<u>';
      suffix = '</u>';
    }

    if (selectedText.length > 0) {
      // Toggle off if already wrapped
      if (
        selectedText.startsWith(prefix) &&
        selectedText.endsWith(suffix) &&
        selectedText.length >= prefix.length + suffix.length
      ) {
        const unwrapped = selectedText.slice(prefix.length, -suffix.length);
        const newText =
          currentVal.substring(0, start) + unwrapped + currentVal.substring(end);
        onChange(newText);
        setTimeout(() => {
          textarea.focus();
          textarea.setSelectionRange(start, start + unwrapped.length);
        }, 0);
        return;
      }

      // Wrap selected text
      const formatted = prefix + selectedText + suffix;
      const newText =
        currentVal.substring(0, start) + formatted + currentVal.substring(end);
      onChange(newText);
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start, start + formatted.length);
      }, 0);
    } else {
      // Nothing selected: insert template placeholder
      const placeholderText =
        type === 'bold'
          ? 'bold text'
          : type === 'italic'
          ? 'italic text'
          : 'underlined text';
      const insertion = prefix + placeholderText + suffix;
      const newText =
        currentVal.substring(0, start) + insertion + currentVal.substring(end);
      onChange(newText);
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(
          start + prefix.length,
          start + prefix.length + placeholderText.length
        );
      }, 0);
    }
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey) {
      const key = e.key.toLowerCase();
      if (key === 'b') {
        e.preventDefault();
        applyFormat('bold');
      } else if (key === 'i') {
        e.preventDefault();
        applyFormat('italic');
      } else if (key === 'u') {
        e.preventDefault();
        applyFormat('underline');
      }
    }
  };

  return (
    <div className={`border border-slate-300 rounded-lg overflow-hidden bg-white shadow-2xs focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-500 transition-all ${className}`}>
      {/* Formatting Toolbar */}
      <div className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-50 border-b border-slate-200 text-slate-700 select-none">
        <button
          type="button"
          onClick={() => applyFormat('bold')}
          className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-200 active:bg-slate-300 font-bold transition-colors cursor-pointer"
          title="Bold (Ctrl+B)"
          aria-label="Format bold"
        >
          <Bold className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={() => applyFormat('italic')}
          className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-200 active:bg-slate-300 italic transition-colors cursor-pointer"
          title="Italic (Ctrl+I)"
          aria-label="Format italic"
        >
          <Italic className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={() => applyFormat('underline')}
          className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-200 active:bg-slate-300 underline transition-colors cursor-pointer"
          title="Underline (Ctrl+U)"
          aria-label="Format underline"
        >
          <Underline className="size-3.5" />
        </button>

        <span className="text-[11px] text-slate-400 ml-auto hidden sm:inline">
          Highlight text or press Ctrl+B / Ctrl+I / Ctrl+U
        </span>
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={rows}
        className="w-full p-3 text-sm text-slate-800 bg-transparent border-0 outline-none resize-none leading-relaxed placeholder:text-slate-400"
        placeholder={placeholder}
      />
    </div>
  );
}
