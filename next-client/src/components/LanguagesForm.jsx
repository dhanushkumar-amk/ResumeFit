"use client";

import { Languages, Plus, Trash2 } from 'lucide-react';
import React, { useRef } from 'react';

const MAX_LANGUAGES = 10;

const normalizeLanguages = (raw) => {
  if (!Array.isArray(raw)) return [];
  return raw.map((item) => {
    if (typeof item === 'string') return item;
    if (item && typeof item === 'object') {
      return item.name || item.language || '';
    }
    return '';
  });
};

const LanguagesForm = ({ data = [], onChange }) => {
  const inputRefs = useRef({});

  const languages = normalizeLanguages(data);

  const addLanguage = () => {
    if (languages.length >= MAX_LANGUAGES) return;
    onChange([...languages, '']);
    setTimeout(() => {
      const nextIndex = languages.length;
      if (inputRefs.current[nextIndex]) {
        inputRefs.current[nextIndex].focus();
      }
    }, 50);
  };

  const removeLanguage = (index) => {
    onChange(languages.filter((_, idx) => idx !== index));
  };

  const updateLanguage = (index, value) => {
    const updated = [...languages];
    updated[index] = value;
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {/* Top bar with + button */}
      <div className="flex items-center justify-between pb-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">
            Languages Known
          </span>
          <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {languages.length}/{MAX_LANGUAGES}
          </span>
        </div>

        <button
          type="button"
          onClick={addLanguage}
          disabled={languages.length >= MAX_LANGUAGES}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white hover:bg-gray-50 text-gray-700 shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus className="size-3.5" />
          <span>Add Language</span>
        </button>
      </div>

      {/* List of languages */}
      {languages.length === 0 ? (
        <div className="text-center py-7 border border-dashed border-stone-200 rounded-xl bg-gray-50/50">
          <p className="text-sm font-medium text-gray-600">No languages added yet</p>
          <p className="text-xs text-gray-400 mt-1">
            Click &quot;+ Add Language&quot; above to add languages you know
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {languages.map((item, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
                {/* Left Label */}
                <div className="sm:w-28 shrink-0 flex items-center justify-between sm:justify-start">
                  <span className="text-xs font-semibold text-gray-600">
                    Language {index + 1}
                  </span>
                </div>

                {/* Right Input Box with integrated delete control */}
                <div className="flex-1 flex items-center border border-stone-200 rounded-lg px-2.5 py-2 bg-white shadow-sm transition-all">
                  <input
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    value={item}
                    onChange={(e) => updateLanguage(index, e.target.value)}
                    placeholder="e.g. English (Fluent), Spanish (Conversational)"
                    style={{ outline: 'none', boxShadow: 'none', caretColor: '#111827' }}
                    className="flex-1 text-sm bg-transparent border-none outline-none focus:outline-none focus:ring-0 focus:border-none focus-visible:outline-none placeholder:text-gray-400 text-gray-800 cursor-text min-w-0 font-medium"
                  />

                  <button
                    type="button"
                    onClick={() => removeLanguage(index)}
                    title="Delete language"
                    className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer shrink-0 ml-1.5"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguagesForm;
