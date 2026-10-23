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
    // Focus the newly added input
    setTimeout(() => {
      const nextIndex = achievements.length;
      if (inputRefs.current[nextIndex]) {
        inputRefs.current[nextIndex].focus();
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
    const input = inputRefs.current[index];
    if (!input) return;

    const start = input.selectionStart;
    const end = input.selectionEnd;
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

  // Open inline link modal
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
      {/* Top bar with + button as drawn in user diagram */}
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
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus className="size-3.5" />
          <span>Add Achievement</span>
        </button>
      </div>

      {/* List of achievements matching the sketch */}
      {achievements.length === 0 ? (
        <div className="text-center py-7 border border-dashed border-gray-200 rounded-xl bg-gray-50/50">
          <p className="text-sm font-medium text-gray-600">No achievements added yet</p>
          <p className="text-xs text-gray-400 mt-1">
            Click &quot;+ Add Achievement&quot; above to add your first achievement
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {achievements.map((item, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
                {/* Left Label: Acivement 1, 2, 3... */}
                <div className="sm:w-28 shrink-0 flex items-center justify-between sm:justify-start">
                  <span className="text-xs font-semibold text-gray-600">
                    Achievement {index + 1}
                  </span>
                </div>

                {/* Right Input Box with inline editor (bold, link, trash) */}
                <div className="flex-1 flex items-center border border-gray-300 rounded-lg px-2.5 py-1.5 bg-white shadow-sm focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
                  <input
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    value={item}
                    onChange={(e) => updateAchievement(index, e.target.value)}
                    placeholder="Enter achievement details..."
                    className="flex-1 text-sm bg-transparent border-0 outline-none placeholder:text-gray-400 min-w-0"
                  />

                  {/* Inline controls */}
                  <div className="flex items-center gap-0.5 pl-2 border-l border-gray-200 shrink-0">
                    <button
                      type="button"
                      onClick={() => applyBold(index)}
                      title="Bold (**text**)"
                      className="p-1 rounded text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      <Bold className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openLinkModal(index)}
                      title="Insert inline link"
                      className="p-1 rounded text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                    >
                      <Link2 className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeAchievement(index)}
                      title="Delete achievement"
                      className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors ml-1 cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Inline Link Popover / Drawer (only when user clicks link on this item) */}
              {activeLinkIndex === index && (
                <div className="sm:ml-31 p-2.5 bg-blue-50/70 border border-blue-200 rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-blue-900 flex items-center gap-1">
                      <Link2 className="size-3.5" /> Insert Link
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
                      className="px-2 py-0.5 text-xs text-gray-600 hover:text-gray-800 cursor-pointer"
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
