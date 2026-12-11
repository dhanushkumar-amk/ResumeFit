"use client";

import React, { useRef } from 'react';
import { Bold, Italic, List, Underline } from 'lucide-react';

export default function RichTextEditor({
  value = '',
  onChange,
  rows = 5,
  placeholder = '',
  className = '',
}) {
  const textareaRef = useRef(null);

  // Toggle or add Bullet Points (• )
  const toggleBulletList = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentVal = value || '';

    // Find full line boundaries of selection
    const startLineIndex = currentVal.lastIndexOf('\n', start - 1) + 1;
    let endLineIndex = currentVal.indexOf('\n', end);
    if (endLineIndex === -1) endLineIndex = currentVal.length;

    const selectedBlock = currentVal.substring(startLineIndex, endLineIndex);
    const lines = selectedBlock.split('\n');

    // Check if all lines already start with bullet
    const allAreBullets = lines.every((l) => l.trim().startsWith('•') || l.trim().startsWith('-'));

    const transformedLines = lines.map((line) => {
      if (allAreBullets) {
        // Remove bullet
        return line.replace(/^(\s*)(?:[•\-])\s?/, '$1');
      } else {
        // Add bullet
        const trimmed = line.trim();
        if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
          return line;
        }
        return `• ${line}`;
      }
    });

    const newBlock = transformedLines.join('\n');
    const newText =
      currentVal.substring(0, startLineIndex) + newBlock + currentVal.substring(endLineIndex);

    onChange(newText);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(startLineIndex, startLineIndex + newBlock.length);
    }, 0);
  };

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
    const textarea = textareaRef.current;
    if (!textarea) return;

    // Handle Enter key for continuing bullet points
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      const start = textarea.selectionStart;
      const currentVal = value || '';
      const lineStart = currentVal.lastIndexOf('\n', start - 1) + 1;
      const currentLine = currentVal.substring(lineStart, start);

      const bulletMatch = currentLine.match(/^(\s*)([•\-])\s*(.*)$/);
      if (bulletMatch) {
        e.preventDefault();
        const indent = bulletMatch[1];
        const content = bulletMatch[3];

        if (content.trim() === '') {
          // Empty bullet line: remove bullet on Enter (exit list)
          const newText =
            currentVal.substring(0, lineStart) + currentVal.substring(start);
          onChange(newText);
          setTimeout(() => {
            textarea.setSelectionRange(lineStart, lineStart);
          }, 0);
        } else {
          // Continue bullet on next line
          const insertion = `\n${indent}• `;
          const newText =
            currentVal.substring(0, start) + insertion + currentVal.substring(start);
          onChange(newText);
          setTimeout(() => {
            const nextCursor = start + insertion.length;
            textarea.setSelectionRange(nextCursor, nextCursor);
          }, 0);
        }
        return;
      }
    }

    // Keyboard shortcuts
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
      } else if (key === 'l' || (e.shiftKey && key === '8')) {
        e.preventDefault();
        toggleBulletList();
      }
    }
  };

  return (
    <div className={`border border-stone-200 rounded-lg overflow-hidden bg-[#FAF9F6] focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-700/15 focus-within:border-[#15803D] transition-colors ${className}`}>
      {/* Formatting Toolbar */}
      <div className="flex items-center gap-1 px-2.5 py-1.5 bg-[#F2F0EB]/70 border-b border-stone-200 text-stone-700 select-none">
        <button
          type="button"
          onClick={() => applyFormat('bold')}
          className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-200 active:bg-slate-300 font-bold transition-colors cursor-pointer"
          title="Bold"
          aria-label="Format bold"
        >
          <Bold className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={() => applyFormat('italic')}
          className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-200 active:bg-slate-300 italic transition-colors cursor-pointer"
          title="Italic"
          aria-label="Format italic"
        >
          <Italic className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={() => applyFormat('underline')}
          className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-200 active:bg-slate-300 underline transition-colors cursor-pointer"
          title="Underline"
          aria-label="Format underline"
        >
          <Underline className="size-3.5" />
        </button>

        {/* Divider */}
        <div className="h-4 w-px bg-slate-300 mx-1" />

        {/* Bullet List Button */}
        <button
          type="button"
          onClick={toggleBulletList}
          className="inline-flex items-center justify-center size-7 rounded hover:bg-slate-200 active:bg-slate-300 transition-colors cursor-pointer"
          title="Bullet List"
          aria-label="Toggle bullet points"
        >
          <List className="size-4" />
        </button>

        
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        rows={rows}
        className="w-full p-3.5 text-sm text-stone-900 bg-transparent border-0 outline-none focus:ring-0 resize-y leading-relaxed placeholder:text-stone-400"
        placeholder={placeholder}
      />
    </div>
  );
}
