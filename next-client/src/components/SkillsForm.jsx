"use client";

import { Plus, Sparkles, Trash2, X } from 'lucide-react';
import React, { useState } from 'react';

const SUGGESTED_CATEGORIES = [
  "Frontend",
  "Backend",
  "Languages",
  "Database",
  "Tools & DevOps",
  "Soft Skills",
];

const SKILL_SUGGESTIONS_BY_CATEGORY = {
  frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Tailwind CSS"],
  backend: ["Node.js", "Express", "Python", "Java", "C#", "Django", "Spring Boot", "REST APIs", "GraphQL"],
  language: ["JavaScript", "TypeScript", "Python", "Java", "C++", "Go", "Rust", "PHP", "SQL"],
  database: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "SQLite", "Firebase", "Prisma"],
  tool: ["Git", "GitHub", "Docker", "Kubernetes", "AWS", "Linux", "Postman", "CI/CD", "Vercel"],
  soft: ["Communication", "Leadership", "Problem Solving", "Teamwork", "Agile/Scrum", "Time Management"],
};

const getSuggestionsForCategory = (categoryName) => {
  if (!categoryName) return [];
  const lower = categoryName.toLowerCase();
  for (const [key, list] of Object.entries(SKILL_SUGGESTIONS_BY_CATEGORY)) {
    if (lower.includes(key)) {
      return list;
    }
  }
  return ["JavaScript", "Python", "React", "Node.js", "Git", "SQL"];
};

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
  const [newCategoryName, setNewCategoryName] = useState("");
  const [skillInputs, setSkillInputs] = useState({});

  const categories = normalizeSkills(data);

  const addCategory = (nameToAdd) => {
    const targetName = (typeof nameToAdd === 'string' ? nameToAdd : newCategoryName).trim();
    if (!targetName) return;

    const exists = categories.some(
      (c) => c.category.toLowerCase() === targetName.toLowerCase()
    );
    if (!exists) {
      onChange([...categories, { category: targetName, skills: [] }]);
    }
    setNewCategoryName("");
  };

  const removeCategory = (catIndex) => {
    const updated = categories.filter((_, i) => i !== catIndex);
    onChange(updated);
  };

  const updateCategoryName = (catIndex, newName) => {
    const updated = categories.map((cat, i) =>
      i === catIndex ? { ...cat, category: newName } : cat
    );
    onChange(updated);
  };

  const addSkillToCategory = (catIndex, skillToAdd) => {
    const inputVal = (skillToAdd || skillInputs[catIndex] || "").trim();
    if (!inputVal) return;

    const newItems = inputVal
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (newItems.length === 0) return;

    const updated = categories.map((cat, i) => {
      if (i !== catIndex) return cat;
      const currentSkills = Array.isArray(cat.skills) ? cat.skills : [];
      const toAdd = newItems.filter(
        (item) => !currentSkills.some((existing) => existing.toLowerCase() === item.toLowerCase())
      );
      return {
        ...cat,
        skills: [...currentSkills, ...toAdd],
      };
    });

    onChange(updated);
    setSkillInputs((prev) => ({ ...prev, [catIndex]: "" }));
  };

  const removeSkillFromCategory = (catIndex, skillIndex) => {
    const updated = categories.map((cat, i) => {
      if (i !== catIndex) return cat;
      return {
        ...cat,
        skills: cat.skills.filter((_, idx) => idx !== skillIndex),
      };
    });
    onChange(updated);
  };

  const handleCategoryKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCategory();
    }
  };

  const handleSkillKeyPress = (e, catIndex) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkillToCategory(catIndex);
    } else if (e.key === "Backspace" && (!skillInputs[catIndex] || skillInputs[catIndex] === "")) {
      const cat = categories[catIndex];
      if (cat && cat.skills && cat.skills.length > 0) {
        removeSkillFromCategory(catIndex, cat.skills.length - 1);
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h3 className="text-base font-semibold text-gray-900">Skills</h3>
        <p className="text-xs text-gray-500">Group your skills by category (e.g., Frontend, Backend)</p>
      </div>

      {/* Add New Category - Minimal Bar */}
      <div className="space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="New label (e.g., Frontend, Backend, Tools)"
            className="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            onKeyDown={handleCategoryKeyPress}
          />
          <button
            type="button"
            onClick={() => addCategory()}
            disabled={!newCategoryName.trim()}
            className="px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed font-medium flex items-center gap-1.5 whitespace-nowrap"
          >
            <Plus className="size-3.5" /> Add Label
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex flex-wrap items-center gap-1 text-xs text-gray-400">
          <span className="text-[11px] mr-0.5">Quick add:</span>
          {SUGGESTED_CATEGORIES.map((catName) => {
            const alreadyAdded = categories.some(
              (c) => c.category.toLowerCase() === catName.toLowerCase()
            );
            if (alreadyAdded) return null;
            return (
              <button
                key={catName}
                type="button"
                onClick={() => addCategory(catName)}
                className="text-[11px] px-2 py-0.5 bg-gray-100 hover:bg-blue-50 text-gray-600 hover:text-blue-600 rounded-md transition-colors"
              >
                + {catName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories List */}
      {categories.length > 0 ? (
        <div className="space-y-2.5">
          {categories.map((cat, catIndex) => {
            const suggestions = getSuggestionsForCategory(cat.category);
            const currentSkillsLower = (cat.skills || []).map((s) => s.toLowerCase());
            const unaddedSuggestions = suggestions.filter(
              (s) => !currentSkillsLower.includes(s.toLowerCase())
            );

            return (
              <div
                key={catIndex}
                className="p-3 bg-white border border-gray-200 rounded-xl space-y-2 hover:border-gray-300 transition-all shadow-2xs"
              >
                {/* Category Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-1">
                    <input
                      type="text"
                      value={cat.category}
                      onChange={(e) => updateCategoryName(catIndex, e.target.value)}
                      placeholder="Category Name"
                      className="font-semibold text-xs text-gray-800 px-2 py-0.5 border border-transparent hover:border-gray-200 focus:border-blue-400 focus:bg-white rounded-md outline-none transition-all w-40"
                    />
                    <span className="text-[11px] text-gray-400">
                      ({cat.skills?.length || 0})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCategory(catIndex)}
                    className="text-gray-300 hover:text-red-500 transition-colors p-1"
                    title="Delete category"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>

                {/* Skills Chips + Inline Input */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {cat.skills?.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200/60 rounded-md text-xs font-medium"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkillFromCategory(catIndex, skillIndex)}
                        className="text-blue-400 hover:text-blue-600 transition-colors"
                      >
                        <X className="size-3" />
                      </button>
                    </span>
                  ))}

                  {/* Inline Add Skill Input */}
                  <input
                    type="text"
                    placeholder="+ Add skill..."
                    value={skillInputs[catIndex] || ""}
                    onChange={(e) =>
                      setSkillInputs({ ...skillInputs, [catIndex]: e.target.value })
                    }
                    onKeyDown={(e) => handleSkillKeyPress(e, catIndex)}
                    className="text-xs px-2.5 py-1 border border-dashed border-gray-300 hover:border-blue-400 focus:border-blue-500 rounded-md outline-none w-24 focus:w-36 transition-all placeholder:text-gray-400 bg-white"
                  />
                </div>

                {/* Subtle suggestions when category has few skills */}
                {(!cat.skills || cat.skills.length < 3) && unaddedSuggestions.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1 pt-0.5 text-gray-400">
                    <span className="text-[10px]">Suggestions:</span>
                    {unaddedSuggestions.slice(0, 5).map((sug) => (
                      <button
                        key={sug}
                        type="button"
                        onClick={() => addSkillToCategory(catIndex, sug)}
                        className="px-1.5 py-0.5 rounded bg-gray-50 hover:bg-blue-50 text-gray-500 hover:text-blue-600 text-[10px] border border-gray-100 hover:border-blue-200 transition-colors"
                      >
                        + {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-6 text-gray-500 border border-dashed border-gray-200 rounded-xl">
          <Sparkles className="w-8 h-8 mx-auto mb-1.5 text-gray-300" />
          <p className="font-medium text-xs text-gray-700">No skill labels added yet</p>
          <p className="text-[11px] text-gray-400">Type a label above (e.g., Frontend, Backend) to get started</p>
        </div>
      )}

      {/* Tip */}
      <div className="bg-blue-50/60 border border-blue-100 p-2.5 rounded-lg">
        <p className="text-xs text-blue-800">
          <strong>Tip:</strong> Group skills by label (e.g., Frontend: HTML, React; Backend: Node.js, Python) for optimal ATS readability.
        </p>
      </div>
    </div>
  );
};

export default SkillsForm;
