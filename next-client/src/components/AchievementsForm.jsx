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
  const inputRefs = useRef({});

  const achievements = normalizeAchievements(data);

  const addAchievement = () => {
    if (achievements.length >= MAX_ACHIEVEMENTS) return;
    onChange([...achievements, ""]);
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

  // Bold formatting: toggles or wraps **text**
  const applyBold = (index) => {
    const input = inputRefs.current[index];
    if (!input) return;

    const start = input.selectionStart;
    const end = input.selectionEnd;
    const currentVal = achievements[index] || "";
    const selectedText = currentVal.substring(start, end);

    if (selectedText.length > 0) {
      // Toggle off if already bolded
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
          input.focus();
          input.setSelectionRange(start, start + unwrapped.length);
        }, 0);
        return;
      }

      const formatted = `**${selectedText}**`;
      const newText =
        currentVal.substring(0, start) + formatted + currentVal.substring(end);
      updateAchievement(index, newText);
      setTimeout(() => {
        input.focus();
        input.setSelectionRange(start, start + formatted.length);
      }, 0);
    } else {
      const placeholder = "**bold text**";
      const newText =
        currentVal.substring(0, start) + placeholder + currentVal.substring(end);
      updateAchievement(index, newText);
      setTimeout(() => {
        input.focus();
        input.setSelectionRange(start + 2, start + 11);
      }, 0);
    }
  };

  // Open inline link insertion
  const openLinkModal = (index) => {
    const input = inputRefs.current[index];
    const currentVal = achievements[index] || "";
    let selected = "";
    if (input) {
      selected = currentVal.substring(input.selectionStart, input.selectionEnd);
    }
    setLinkText(selected || "");
    setLinkUrl("https://");
    setActiveLinkIndex(index);
  };

  // Insert markdown link [text](url)
  const confirmLink = (index) => {
    const input = inputRefs.current[index];
    const currentVal = achievements[index] || "";
    const cleanLabel = linkText.trim() || linkUrl.trim() || "Link";
    const cleanUrl = linkUrl.trim() || "#";
    const markdown = `[${cleanLabel}](${cleanUrl})`;

    if (input) {
      const start = input.selectionStart;
      const end = input.selectionEnd;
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
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            Achievements
            <span className="text-xs font-normal text-gray-500">
              ({achievements.length}/{MAX_ACHIEVEMENTS})
            </span>
          </h3>
          <p className="text-sm text-gray-500">
            Add up to 10 achievements with bold and inline links
          </p>
        </div>

        <button
          type="button"
          onClick={addAchievement}
          disabled={achievements.length >= MAX_ACHIEVEMENTS}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer font-medium"
        >
          <Plus className="size-4" />
          Add Achievement
        </button>
      </div>

      {/* Achievements List */}
      {achievements.length === 0 ? (
        <div className="text-center py-8 text-gray-500 border border-dashed border-gray-200 rounded-lg">
          <p className="text-sm font-medium text-gray-700">No achievements added yet</p>
          <p className="text-xs text-gray-400 mt-1">
            Click "+ Add Achievement" to add an achievement line
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="p-3 bg-white border border-gray-200 rounded-lg space-y-2 hover:border-gray-300 transition-colors"
            >
              {/* Row Header */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-700">
                  Achievement {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeAchievement(index)}
                  className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer p-0.5"
                  title="Remove"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>

              {/* Inline Editor Box */}
              <div className="flex items-center gap-1.5 border border-gray-300 rounded-lg px-2 py-1.5 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 bg-white transition-all">
                {/* Inline Toolbar Buttons (Bold, Link) */}
                <div className="flex items-center gap-1 shrink-0 border-r border-gray-200 pr-1.5">
                  <button
                    type="button"
                    onClick={() => applyBold(index)}
                    className="p-1 rounded hover:bg-gray-100 text-gray-700 transition-colors"
                    title="Bold (**text**)"
                  >
                    <Bold className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openLinkModal(index)}
                    className="p-1 rounded hover:bg-blue-50 text-blue-600 transition-colors"
                    title="Add Inline Link"
                  >
                    <Link2 className="size-3.5" />
                  </button>
                </div>

                {/* Input Line */}
                <input
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  value={item}
                  onChange={(e) => updateAchievement(index, e.target.value)}
                  placeholder="e.g. Awarded 1st place in National AI Hackathon out of 500+ teams"
                  className="flex-1 text-sm bg-transparent border-0 outline-none px-1 placeholder:text-gray-400"
                />
              </div>

              {/* Inline Link Modal / Popover */}
              {activeLinkIndex === index && (
                <div className="p-2.5 bg-blue-50/70 border border-blue-200 rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-blue-900 flex items-center gap-1">
                      <Link2 className="size-3.5" /> Add Inline Link
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveLinkIndex(null)}
                      className="text-gray-400 hover:text-gray-600 p-0.5"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Display text (e.g., Certificate)"
                      value={linkText}
                      onChange={(e) => setLinkText(e.target.value)}
                      className="w-full px-2 py-1 text-xs bg-white rounded border border-gray-300 outline-none"
                    />
                    <input
                      type="url"
                      placeholder="https://..."
                      value={linkUrl}
                      onChange={(e) => setLinkUrl(e.target.value)}
                      className="w-full px-2 py-1 text-xs bg-white rounded border border-gray-300 outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setActiveLinkIndex(null)}
                      className="px-2 py-0.5 text-xs text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => confirmLink(index)}
                      className="px-2.5 py-0.5 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 font-medium cursor-pointer"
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
