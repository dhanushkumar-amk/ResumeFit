import { Plus, Sparkles, Trash2, X } from 'lucide-react';
import React, { useState } from 'react';

const normalizeSkills = (raw) => {
  if (!Array.isArray(raw)) return [];
  const result = [];
  const legacyStrings = [];

  for (const item of raw) {
    if (typeof item === 'string') {
      if (item.trim()) legacyStrings.push(item.trim());
    } else if (item && typeof item === 'object') {
      const category = item.category || item.name || '';
      const skills = Array.isArray(item.skills)
        ? item.skills
        : Array.isArray(item.items)
        ? item.items
        : [];
      result.push({
        category,
        skills: skills.filter((s) => typeof s === 'string' && s.trim().length > 0),
      });
    }
  }

  if (legacyStrings.length > 0) {
    result.unshift({
      category: 'Technical Skills',
      skills: legacyStrings,
    });
  }

  return result;
};

const SkillsForm = ({ data, onChange }) => {
  const [skillInputs, setSkillInputs] = useState({});

  const categories = normalizeSkills(data);

  const addCategory = (categoryName = "") => {
    onChange([...categories, { category: categoryName, skills: [] }]);
  };

  const removeCategory = (index) => {
    const updated = categories.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateCategoryName = (index, value) => {
    const updated = [...categories];
    updated[index] = { ...updated[index], category: value };
    onChange(updated);
  };

  const addSkill = (index) => {
    const text = (skillInputs[index] || "").trim();
    if (!text) return;

    // Support comma-separated skills like "HTML, React, JS"
    const newSkills = text
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (newSkills.length === 0) return;

    const updated = [...categories];
    const current = updated[index].skills || [];
    const unique = newSkills.filter(
      (s) => !current.some((c) => c.toLowerCase() === s.toLowerCase())
    );

    updated[index] = {
      ...updated[index],
      skills: [...current, ...unique],
    };

    onChange(updated);
    setSkillInputs({ ...skillInputs, [index]: "" });
  };

  const removeSkill = (catIndex, skillIndex) => {
    const updated = [...categories];
    updated[catIndex] = {
      ...updated[catIndex],
      skills: updated[catIndex].skills.filter((_, i) => i !== skillIndex),
    };
    onChange(updated);
  };

  const handleKeyPress = (e, index) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill(index);
    }
  };

  return (
    <div className='space-y-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'> Skills </h3>
          <p className='text-sm text-gray-500'>Categorize your technical and soft skills</p>
        </div>
        <button
          type="button"
          onClick={() => addCategory()}
          className='flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors'
        >
          <Plus className="size-4" />
          Add Category
        </button>
      </div>

      {/* Empty State */}
      {categories.length === 0 ? (
        <div className='text-center py-8 text-gray-500'>
          <Sparkles className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No skill categories added yet.</p>
          <p className="text-sm">Click "Add Category" to get started.</p>
        </div>
      ) : (
        <div className='space-y-4'>
          {categories.map((cat, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg space-y-3 bg-white"
            >
              {/* Category Card Header */}
              <div className='flex justify-between items-center'>
                <h4 className="font-semibold text-gray-800 text-sm">
                  {cat.category ? cat.category : `Category #${index + 1}`}
                </h4>
                <button
                  type="button"
                  onClick={() => removeCategory(index)}
                  className='text-red-500 hover:text-red-700 transition-colors'
                  title="Remove category"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>

              {/* Category Name Input */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Frontend, Backend, Languages, Tools"
                  value={cat.category || ""}
                  onChange={(e) => updateCategoryName(index, e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Add Skill Input Row */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Skills
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter skill (e.g., React, JavaScript - or comma-separated)"
                    value={skillInputs[index] || ""}
                    onChange={(e) =>
                      setSkillInputs({ ...skillInputs, [index]: e.target.value })
                    }
                    onKeyDown={(e) => handleKeyPress(e, index)}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => addSkill(index)}
                    disabled={!skillInputs[index]?.trim()}
                    className="flex items-center gap-1 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="size-4" /> Add
                  </button>
                </div>
              </div>

              {/* Skills Chips */}
              {cat.skills && cat.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(index, sIdx)}
                        className="ml-1 hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 italic">
                  No skills added in this category yet. Type a skill above and click Add.
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tip Box */}
      <div className='bg-blue-50 p-3 rounded-lg'>
        <p className='text-sm text-blue-800'>
          <strong>Tip:</strong> Group skills by category (e.g., Frontend: HTML, React, JS; Backend: Python, Java) so recruiters and ATS can easily scan your technical stack.
        </p>
      </div>
    </div>
  );
};

export default SkillsForm;
