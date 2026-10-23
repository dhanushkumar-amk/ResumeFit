"use client";

import { Award, Bold, ExternalLink, Italic, Link2, Plus, Trash2, Underline, X } from 'lucide-react';
import React, { useRef, useState } from 'react';
import FormattedText from './FormattedText';

const MAX_ACHIEVEMENTS = 10;

const AchievementsForm = ({ data = [], onChange }) => {
  const [activeLinkModal, setActiveLinkModal] = useState(null); // { index, text, url }
  const textareaRefs = useRef({});

  const achievements = Array.isArray(data) ? data : [];

  const addAchievement = () => {
    if (achievements.length >= MAX_ACHIEVEMENTS) return;
    onChange([...achievements, ""]);
  };

  const removeAchievement = (indexToRemove) => {
    onChange(achievements.filter((_, idx) => idx !== indexToRemove));
  };

  const updateAchievement = (indexToUpdate, value) => {
    const updated = [...achievements];
    updated[indexToUpdate] = value;
    onChange(updated);
  };

  // Formatting helpers (Bold, Italic, Underline)
  const applyFormat = (index, type) => {
    const textarea = textareaRefs.current[index];
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentVal = achievements[index] || "";
    const selectedText = currentVal.substring(start, end);

    let prefix = "";
    let suffix = "";
    if (type === "bold") {
      prefix = "**";
      suffix = "**";
    } else if (type === "italic") {
      prefix = "*";
      suffix = "*";
    } else if (type === "underline") {
      prefix = "<u>";
      suffix = "</u>";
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
        updateAchievement(index, newText);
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
      updateAchievement(index, newText);
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start, start + formatted.length);
      }, 0);
    } else {
      const placeholder = type === "bold" ? "bold text" : type === "italic" ? "italic text" : "underlined text";
      const insertion = prefix + placeholder + suffix;
      const newText =
        currentVal.substring(0, start) + insertion + currentVal.substring(end);
      updateAchievement(index, newText);
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(
          start + prefix.length,
          start + prefix.length + placeholder.length
        );
      }, 0);
    }
  };

  // Open Link Inserter
  const openLinkDialog = (index) => {
    const textarea = textareaRefs.current[index];
    const currentVal = achievements[index] || "";
    let selectedText = "";
    if (textarea) {
      selectedText = currentVal.substring(textarea.selectionStart, textarea.selectionEnd);
    }
    setActiveLinkModal({
      index,
      text: selectedText || "",
      url: "https://",
    });
  };

  // Insert Link as markdown [text](url)
  const insertLink = () => {
    if (!activeLinkModal) return;
    const { index, text, url } = activeLinkModal;
    const textarea = textareaRefs.current[index];
    const currentVal = achievements[index] || "";
    const cleanText = text.trim() || url.trim();
    const cleanUrl = url.trim() || "#";

    const markdownLink = `[${cleanText}](${cleanUrl})`;

    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newText =
        currentVal.substring(0, start) + markdownLink + currentVal.substring(end);
      updateAchievement(index, newText);
    } else {
      updateAchievement(index, currentVal ? `${currentVal} ${markdownLink}` : markdownLink);
    }

    setActiveLinkModal(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
            Achievements
            <span className="text-xs font-normal px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">
              Optional
            </span>
          </h3>
          <p className="text-sm text-gray-500">
            Add your key awards, honors, or milestones (Max {MAX_ACHIEVEMENTS})
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-gray-500">
            {achievements.length} / {MAX_ACHIEVEMENTS}
          </span>
          <button
            type="button"
            onClick={addAchievement}
            disabled={achievements.length >= MAX_ACHIEVEMENTS}
            className="flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="size-4" />
            Add Achievement
          </button>
        </div>
      </div>

      {/* Empty State */}
      {achievements.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Award className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No achievements added yet.</p>
          <p className="text-sm text-gray-400">
            Click "Add Achievement" to add recognitions, awards, or publications.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {achievements.map((achievementText, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg space-y-3 bg-white"
            >
              {/* Card Header */}
              <div className="flex justify-between items-center">
                <h4 className="font-semibold text-gray-800 text-sm">
                  Achievement #{index + 1}
                </h4>
                <button
                  type="button"
                  onClick={() => removeAchievement(index)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                  title="Remove achievement"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>

              {/* Editor Toolbar */}
              <div className="border border-gray-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
                <div className="flex items-center gap-1 p-1.5 bg-gray-50 border-b border-gray-200 flex-wrap">
                  <button
                    type="button"
                    onClick={() => applyFormat(index, "bold")}
                    className="p-1.5 rounded hover:bg-gray-200 text-gray-700 transition-colors"
                    title="Bold (**text**)"
                  >
                    <Bold className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyFormat(index, "italic")}
                    className="p-1.5 rounded hover:bg-gray-200 text-gray-700 transition-colors"
                    title="Italic (*text*)"
                  >
                    <Italic className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyFormat(index, "underline")}
                    className="p-1.5 rounded hover:bg-gray-200 text-gray-700 transition-colors"
                    title="Underline"
                  >
                    <Underline className="size-3.5" />
                  </button>

                  <div className="h-4 w-px bg-gray-300 mx-1" />

                  <button
                    type="button"
                    onClick={() => openLinkDialog(index)}
                    className="flex items-center gap-1 px-2 py-1 rounded text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors font-medium"
                    title="Insert inline link"
                  >
                    <Link2 className="size-3.5" />
                    Add Link
                  </button>

                  <span className="text-[11px] text-gray-400 ml-auto italic hidden sm:inline">
                    Format with toolbar or markdown [link](url)
                  </span>
                </div>

                {/* Textarea */}
                <textarea
                  ref={(el) => (textareaRefs.current[index] = el)}
                  rows={2}
                  value={achievementText}
                  onChange={(e) => updateAchievement(index, e.target.value)}
                  placeholder="e.g., Awarded 1st Place in National Hackathon among 500+ participants"
                  className="w-full p-2.5 text-sm bg-transparent border-0 outline-none resize-y placeholder:text-gray-400"
                />
              </div>

              {/* Inline Link Dialog for this item */}
              {activeLinkModal && activeLinkModal.index === index && (
                <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-blue-900 flex items-center gap-1">
                      <Link2 className="size-3.5" /> Insert Inline Link
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveLinkModal(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-0.5">
                        Link Text
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Certificate / Project Demo"
                        value={activeLinkModal.text}
                        onChange={(e) =>
                          setActiveLinkModal({ ...activeLinkModal, text: e.target.value })
                        }
                        className="w-full px-2.5 py-1 text-xs bg-white rounded border border-gray-300"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-gray-600 mb-0.5">
                        URL Link
                      </label>
                      <input
                        type="url"
                        placeholder="https://example.com"
                        value={activeLinkModal.url}
                        onChange={(e) =>
                          setActiveLinkModal({ ...activeLinkModal, url: e.target.value })
                        }
                        className="w-full px-2.5 py-1 text-xs bg-white rounded border border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setActiveLinkModal(null)}
                      className="px-2.5 py-1 text-xs text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={insertLink}
                      className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
                    >
                      Insert Link
                    </button>
                  </div>
                </div>
              )}

              {/* Live Preview if text has formatting or links */}
              {achievementText && (achievementText.includes("[") || achievementText.includes("*") || achievementText.includes("<")) && (
                <div className="pt-1 text-xs text-gray-600 flex items-start gap-1.5">
                  <span className="text-[10px] font-semibold uppercase text-gray-400 shrink-0 mt-0.5">
                    Preview:
                  </span>
                  <div className="flex-1 bg-gray-50 px-2 py-1 rounded text-black font-normal leading-relaxed">
                    <FormattedText text={achievementText} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tip Box */}
      <div className="bg-blue-50 p-3 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Tip:</strong> Highlight your most notable accomplishments, awards, hackathon wins, or certifications. Include inline links to certificates or publications where applicable.
        </p>
      </div>
    </div>
  );
};

export default AchievementsForm;
