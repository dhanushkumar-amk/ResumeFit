"use client";

import React from 'react';

/**
 * Renders formatted text with bold, italic, and underline support.
 * Supports:
 * - **bold** or <b>bold</b> -> <strong>
 * - *italic* or <i>italic</i> -> <em>
 * - <u>underline</u> -> <span style="text-decoration: underline;">
 * - 
 -> <br />
 */
export default function FormattedText({ text, className = '' }) {
  if (!text) return null;

  const html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/<b>(.*?)<\/b>/gi, '<strong>$1</strong>')
    .replace(/(^|[^\*])\*([^\*]+)\*([^\*]|$)/g, '$1<em>$2</em>$3')
    .replace(/<i>(.*?)<\/i>/gi, '<em>$1</em>')
    .replace(/<u>(.*?)<\/u>/gi, '<span style="text-decoration: underline;">$1</span>')
    .replace(/\n/g, '<br/>');

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
