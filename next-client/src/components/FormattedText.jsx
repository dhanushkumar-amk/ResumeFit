"use client";

import React from 'react';

export default function FormattedText({ text, className = '' }) {
  if (!text) return null;

  const html = text
    // Replace **bold** with <strong>
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/<b>(.*?)<\/b>/gi, '<strong>$1</strong>')
    // Replace *italic* with <em>
    .replace(/\*([^*]+?)\*/g, '<em>$1</em>')
    .replace(/<i>(.*?)<\/i>/gi, '<em>$1</em>')
    // Replace <u>underline</u> with styled span
    .replace(/<u>(.*?)<\/u>/gi, '<span style="text-decoration: underline;">$1</span>')
    // Convert newlines to <br/>
    .replace(/\n/g, '<br/>');

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
