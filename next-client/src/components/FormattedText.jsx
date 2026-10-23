"use client";

import React from 'react';

/**
 * Parses markdown/HTML formatted text with support for:
 * - Bullet lists (lines starting with •, -, or *)
 * - **bold** or <b>bold</b> -> <strong>
 * - *italic* or <i>italic</i> -> <em>
 * - <u>underline</u> -> <span style="text-decoration: underline;">
 * - Line breaks
 */
export default function FormattedText({ text, className = '' }) {
  if (!text) return null;

  const parseInline = (str) => {
    return str
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline; font-weight: 500;">$1</a>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/<b>(.*?)<\/b>/gi, '<strong>$1</strong>')
      .replace(/\*([^*]+?)\*/g, '<em>$1</em>')
      .replace(/<i>(.*?)<\/i>/gi, '<em>$1</em>')
      .replace(/<u>(.*?)<\/u>/gi, '<span style="text-decoration: underline;">$1</span>');
  };

  const lines = text.split('\n');
  const result = [];
  let currentBullets = [];

  const flushBullets = () => {
    if (currentBullets.length > 0) {
      result.push(
        `<ul style="list-style-type: disc; margin: 3px 0 4px 18px; padding-left: 0;">` +
        currentBullets.map(b => `<li style="margin-bottom: 2px; padding-left: 2px;">${b}</li>`).join('') +
        `</ul>`
      );
      currentBullets = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    // Check if line starts with bullet marker: •, -, or * followed by a space
    const bulletMatch = line.match(/^(\s*)(?:[•\-\*/])\s+(.*)$/);
    if (bulletMatch) {
      currentBullets.push(parseInline(bulletMatch[2]));
    } else if (trimmed === '') {
      flushBullets();
      result.push('<div style="height: 4px;"></div>');
    } else {
      flushBullets();
      result.push(`<div>${parseInline(line)}</div>`);
    }
  }

  flushBullets();
  const html = result.join('');

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
