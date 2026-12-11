"use client";

import { Bold, Link2, Plus, Trash2, X } from 'lucide-react';
import React, { useRef, useState } from 'react';

const MAX_ACHIEVEMENTS = 10;

const normalizeAchievements = (raw) => {
  if (!Array.isArray(raw)) return [];
  return raw.map((item) => {
    if (typeof item === 'string') return item;
    if (item && typeof item === 'object') {
      const title = item.title || item.text || '';
      const link = item.link || item.url || '';
      const linkText = item.link_text || item.linkLabel || 'Link';
      if (link) {
        return title ? `${title} [${linkText}](${link})` : `[${linkText}](${link})`;
      }
      return title;
    }
    return '';
  });
};

const AchievementsForm = ({ data = [], onChange }) => {
  const [activeLinkIndex, setActiveLinkIndex] = useState(null);
  const [linkText, setLinkText] = useState("");
  const [linkUrl, setLinkUrl] = useState("https://");
  const textareaRefs = useRef({});

  const achievements = normalizeAchievements(data);

  const addAchievement = () => {
    if (achievements.length >= MAX_ACHIEVEMENTS) return;
    onChange([...achievements, ""]);
    setTimeout(() => {
      const nextIndex = achievements.length;
      if (textareaRefs.current[nextIndex]) {
        textareaRefs.current[nextIndex].focus();
      }
    }, 50);
  };

  const removeAchievement = (index) => {
    onChange(achievements.filter((_, idx) => idx !== index));
    if (activeLinkIndex === index) {
      setActiveLinkIndex(null);
    }
  };

  const updateAchievement = (index, value) => {
    const updated = [...achievements];
    updated[index] = value;
    onChange(updated);
  };

  // Bold formatting: wraps selection with **text** or removes it
  const applyBold = (index) => {
    const textarea = textareaRefs.current[index];
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentVal = achievements[index] || "";
    const selectedText = currentVal.substring(start, end);

    if (selectedText.length > 0) {
      if (
        selectedText.startsWith("**") &&
        selectedText.endsWith("**") &&
        selectedText.length >= 4
      ) {
        const unwrapped = selectedText.slice(2, -2);
        const newText =
          currentVal.substring(0, start) + unwrapped + currentVal.substring(end);
        updateAchievement(index, newText);
        setTimeout(() => {
          textarea.focus();
          textarea.setSelectionRange(start, start + unwrapped.length);
        }, 0);
        return;
      }

      const formatted = `**${selectedText}**`;
      const newText =
        currentVal.substring(0, start) + formatted + currentVal.substring(end);
      updateAchievement(index, newText);
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start, start + formatted.length);
      }, 0);
    } else {
      const placeholder = "**bold text**";
      const newText =
        currentVal.substring(0, start) + placeholder + currentVal.substring(end);
      updateAchievement(index, newText);
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + 2, start + 11);
      }, 0);
    }
  };

  // Open inline link modal
  const openLinkModal = (index) => {
    const textarea = textareaRefs.current[index];
    const currentVal = achievements[index] || "";
    let selected = "";
    if (textarea) {
      selected = currentVal.substring(textarea.selectionStart, textarea.selectionEnd);
    }
    setLinkText(selected || "");
    setLinkUrl("https://");
    setActiveLinkIndex(index);
  };

  // Insert markdown link [text](url)
  const confirmLink = (index) => {
    const textarea = textareaRefs.current[index];
    const currentVal = achievements[index] || "";
    const cleanLabel = linkText.trim() || linkUrl.trim() || "Link";
    const cleanUrl = linkUrl.trim() || "#";
    const markdown = `[${cleanLabel}](${cleanUrl})`;

    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newText =
        currentVal.substring(0, start) + markdown + currentVal.substring(end);
      updateAchievement(index, newText);
    } else {
      updateAchievement(index, currentVal ? `${currentVal} ${markdown}` : markdown);
    }

    setActiveLinkIndex(null);
  };

  return (
    <div className="space-y-4">
      {/* Top bar with + button */}
      <div className="flex items-center justify-between pb-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">
            Achievements
          </span>
          <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {achievements.length}/{MAX_ACHIEVEMENTS}
          </span>
        </div>

        <button
          type="button"
          onClick={addAchievement}
          disabled={achievements.length >= MAX_ACHIEVEMENTS}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white hover:bg-gray-50 text-gray-700 shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus className="size-3.5" />
          <span>Add Achievement</span>
        </button>
      </div>

      {/* List of achievements matching the sketch with large textarea */}
      {achievements.length === 0 ? (
        <div className="text-center py-7 border border-dashed border-stone-200 rounded-xl bg-gray-50/50">
          <p className="text-sm font-medium text-gray-600">No achievements added yet</p>
          <p className="text-xs text-gray-400 mt-1">
            Click &quot;+ Add Achievement&quot; above to add your first achievement
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {achievements.map((item, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3">
                {/* Left Label */}
                <div className="sm:w-28 shrink-0 flex items-center justify-between sm:justify-start sm:pt-2">
                  <span className="text-xs font-semibold text-gray-600">
                    Achievement {index + 1}
                  </span>
                </div>

                {/* Right Textarea Container with integrated controls */}
                <div className="flex-1 border border-stone-200 rounded-lg p-2.5 bg-white shadow-sm transition-all space-y-2">
                  {/* Large Textarea so user can see full text */}
                  <textarea
                    ref={(el) => (textareaRefs.current[index] = el)}
                    rows={2}
                    value={item}
                    onChange={(e) => updateAchievement(index, e.target.value)}
                    placeholder="e.g. Won 1st place in National AI Hackathon with 500+ participants [View Credential](https://...)"
                    style={{ outline: 'none', boxShadow: 'none', caretColor: '#111827' }}
                    className="w-full text-sm bg-transparent border-none outline-none focus:outline-none focus:ring-0 focus:border-none focus-visible:outline-none placeholder:text-gray-400 resize-y min-h-[50px] leading-relaxed text-gray-800 cursor-text"
                  />

                  {/* Inline Toolbar */}
                  <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => applyBold(index)}
                        title="Bold selection (**text**)"
                        className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
                      >
                        <Bold className="size-3.5" />
                        <span>Bold</span>
                      </button>

                      {/* Insert link button with #EDE9FE styling */}
                      <button
                        type="button"
                        onClick={() => openLinkModal(index)}
                        title="Insert inline link"
                        className="flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium transition-all cursor-pointer border border-[#DDD6FE]"
                        style={{ backgroundColor: '#EDE9FE', color: '#5B21B6' }}
                      >
                        <Link2 className="size-3.5" />
                        <span>Link</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeAchievement(index)}
                      title="Delete achievement"
                      className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Inline Link Popover / Drawer with #EDE9FE theme (no blue) */}
              {activeLinkIndex === index && (
                <div 
                  className="sm:ml-31 p-3 rounded-lg space-y-2.5 border border-[#DDD6FE]"
                  style={{ backgroundColor: '#FAF5FF' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold flex items-center gap-1" style={{ color: '#5B21B6' }}>
                      <Link2 className="size-3.5" /> Insert Inline Link
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveLinkIndex(null)}
                      className="text-gray-400 hover:text-gray-600 p-0.5 cursor-pointer"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Display text (e.g. Credential)"
                      value={linkText}
                      onChange={(e) => setLinkText(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs bg-white rounded border border-purple-200 outline-none focus:ring-1 focus:ring-purple-400 text-gray-800"
                    />
                    <input
                      type="url"
                      placeholder="https://..."
                      value={linkUrl}
                      onChange={(e) => setLinkUrl(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs bg-white rounded border border-purple-200 outline-none focus:ring-1 focus:ring-purple-400 text-gray-800"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setActiveLinkIndex(null)}
                      className="px-2.5 py-1 text-xs text-gray-600 hover:text-gray-800 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => confirmLink(index)}
                      className="px-3 py-1 text-xs rounded font-medium border border-[#DDD6FE] cursor-pointer transition-all hover:brightness-95"
                      style={{ backgroundColor: '#EDE9FE', color: '#5B21B6' }}
                    >
                      Insert Link
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AchievementsForm;
