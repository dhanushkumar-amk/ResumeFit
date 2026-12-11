"use client";

import { Heart, Plus, Trash2 } from 'lucide-react';
import React, { useRef } from 'react';

const MAX_HOBBIES = 10;

const normalizeHobbies = (raw) => {
  if (!Array.isArray(raw)) return [];
  return raw.map((item) => {
    if (typeof item === 'string') return item;
    if (item && typeof item === 'object') {
      return item.name || item.hobby || '';
    }
    return '';
  });
};

const HobbiesForm = ({ data = [], onChange }) => {
  const inputRefs = useRef({});

  const hobbies = normalizeHobbies(data);

  const addHobby = () => {
    if (hobbies.length >= MAX_HOBBIES) return;
    onChange([...hobbies, '']);
    setTimeout(() => {
      const nextIndex = hobbies.length;
      if (inputRefs.current[nextIndex]) {
        inputRefs.current[nextIndex].focus();
      }
    }, 50);
  };

  const removeHobby = (index) => {
    onChange(hobbies.filter((_, idx) => idx !== index));
  };

  const updateHobby = (index, value) => {
    const updated = [...hobbies];
    updated[index] = value;
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {/* Top bar with + button */}
      <div className="flex items-center justify-between pb-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">
            Hobbies & Interests
          </span>
          <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {hobbies.length}/{MAX_HOBBIES}
          </span>
        </div>

        <button
          type="button"
          onClick={addHobby}
          disabled={hobbies.length >= MAX_HOBBIES}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white hover:bg-gray-50 text-gray-700 shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus className="size-3.5" />
          <span>Add Hobby</span>
        </button>
      </div>

      {/* List of hobbies */}
      {hobbies.length === 0 ? (
        <div className="text-center py-7 border border-dashed border-stone-200 rounded-xl bg-gray-50/50">
          <p className="text-sm font-medium text-gray-600">No hobbies added yet</p>
          <p className="text-xs text-gray-400 mt-1">
            Click &quot;+ Add Hobby&quot; above to add your interests
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {hobbies.map((item, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
                {/* Left Label */}
                <div className="sm:w-28 shrink-0 flex items-center justify-between sm:justify-start">
                  <span className="text-xs font-semibold text-gray-600">
                    Hobby {index + 1}
                  </span>
                </div>

                {/* Right Input Box with integrated delete control */}
                <div className="flex-1 flex items-center border border-stone-200 rounded-lg px-2.5 py-2 bg-white shadow-sm transition-all">
                  <input
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    value={item}
                    onChange={(e) => updateHobby(index, e.target.value)}
                    placeholder="e.g. Photography, Chess, Open-source contribution, Hiking"
                    style={{ outline: 'none', boxShadow: 'none', caretColor: '#111827' }}
                    className="flex-1 text-sm bg-transparent border-none outline-none focus:outline-none focus:ring-0 focus:border-none focus-visible:outline-none placeholder:text-gray-400 text-gray-800 cursor-text min-w-0 font-medium"
                  />

                  <button
                    type="button"
                    onClick={() => removeHobby(index)}
                    title="Delete hobby"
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

export default HobbiesForm;
