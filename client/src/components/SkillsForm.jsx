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
  frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Tailwind CSS", "Redux"],
  backend: ["Node.js", "Express", "Python", "Java", "C++", "C#", "Django", "Spring Boot", "REST APIs", "GraphQL"],
  language: ["JavaScript", "TypeScript", "Python", "Java", "C++", "C", "Go", "Rust", "PHP", "SQL"],
  database: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "SQLite", "Firebase", "Prisma"],
  tool: ["Git", "GitHub", "Docker", "Kubernetes", "AWS", "Linux", "Postman", "CI/CD", "Vercel", "Jira"],
  soft: ["Communication", "Leadership", "Problem Solving", "Teamwork", "Agile/Scrum", "Time Management", "Critical Thinking"],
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

    // Check if category already exists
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

    // Support comma-separated skills (e.g. "html, react, js")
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
    if (e.key === "Enter") {
      e.preventDefault();
      addSkillToCategory(catIndex);
    }
  };

  return (
    <div className='space-y-5'>
      <div>
        <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'> Skills </h3>
        <p className='text-sm text-gray-500'> Add your technical and soft skills grouped by label </p>
      </div>

      {/* Add New Category Label */}
      <div className="space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Create a label (e.g., Frontend, Backend, Tools)"
            className='flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500'
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            onKeyDown={handleCategoryKeyPress}
          />
          <button
            onClick={() => addCategory()}
            disabled={!newCategoryName.trim()}
            className='flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap'
          >
            <Plus className="size-4" /> Add Label
          </button>
        </div>

        {/* Suggested Categories */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-xs text-gray-400 mr-1">Suggestions:</span>
          {SUGGESTED_CATEGORIES.map((catName) => {
            const alreadyAdded = categories.some(
              (c) => c.category.toLowerCase() === catName.toLowerCase()
            );
            return (
              <button
                key={catName}
                type="button"
                onClick={() => addCategory(catName)}
                disabled={alreadyAdded}
                className={`text-xs px-2.5 py-1 rounded-full transition-colors flex items-center gap-1 ${
                  alreadyAdded
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-100 hover:bg-blue-50 text-gray-700 hover:text-blue-600 border border-gray-200 hover:border-blue-300'
                }`}
              >
                {!alreadyAdded && <Plus className="size-3" />}
                {catName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories List */}
      {categories.length > 0 ? (
        <div className='space-y-4'>
          {categories.map((cat, catIndex) => {
            const suggestions = getSuggestionsForCategory(cat.category);
            const currentSkillsLower = (cat.skills || []).map((s) => s.toLowerCase());
            const unaddedSuggestions = suggestions.filter(
              (s) => !currentSkillsLower.includes(s.toLowerCase())
            );

            return (
              <div
                key={catIndex}
                className="p-4 border border-gray-200 rounded-lg space-y-3 bg-white"
              >
                {/* Category Header */}
                <div className="flex justify-between items-center gap-3">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Label:
                    </span>
                    <input
                      type="text"
                      value={cat.category}
                      onChange={(e) => updateCategoryName(catIndex, e.target.value)}
                      placeholder="e.g., Frontend"
                      className="font-semibold text-gray-900 text-sm px-2.5 py-1 max-w-xs border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button
                    onClick={() => removeCategory(catIndex)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    title="Delete category"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                {/* Skill Input for this Category */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder={`Enter skills for ${cat.category || 'this category'} (e.g., HTML, React)`}
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    value={skillInputs[catIndex] || ""}
                    onChange={(e) =>
                      setSkillInputs({ ...skillInputs, [catIndex]: e.target.value })
                    }
                    onKeyDown={(e) => handleSkillKeyPress(e, catIndex)}
                  />
                  <button
                    onClick={() => addSkillToCategory(catIndex)}
                    disabled={!skillInputs[catIndex]?.trim()}
                    className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <Plus className="size-4" /> Add
                  </button>
                </div>

                {/* Quick Pick Skill Suggestions */}
                {unaddedSuggestions.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <span className="text-xs text-gray-400 mr-1">Choose:</span>
                    {unaddedSuggestions.slice(0, 8).map((suggestedSkill) => (
                      <button
                        key={suggestedSkill}
                        type="button"
                        onClick={() => addSkillToCategory(catIndex, suggestedSkill)}
                        className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors flex items-center gap-0.5"
                      >
                        <Plus className="size-2.5" />
                        {suggestedSkill}
                      </button>
                    ))}
                  </div>
                )}

                {/* Skill Chips */}
                {cat.skills && cat.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {cat.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkillFromCategory(catIndex, skillIndex)}
                          className="ml-1 hover:bg-blue-200 rounded-full p-0.5 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 italic pt-1">
                    No skills added under {cat.category || 'this label'} yet. Type a skill or choose from suggestions above.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className='text-center py-6 text-gray-500 border border-dashed border-gray-200 rounded-lg'>
          <Sparkles className="w-10 h-10 mx-auto mb-2 text-gray-300" />
          <p className="font-medium text-gray-700">No skill categories added yet.</p>
          <p className="text-sm text-gray-400">Create a label (e.g., Frontend, Backend) above to get started.</p>
        </div>
      )}

      {/* Tip Box */}
      <div className='bg-blue-50 p-3 rounded-lg'>
        <p className='text-sm text-blue-800'>
          <strong>Tip:</strong> Group skills by label (e.g., Frontend: HTML, React, JS; Backend: JS, Java) so recruiters and ATS can quickly identify your core stack.
        </p>
      </div>
    </div>
  );
};

export default SkillsForm;
