"use client";

import RichTextEditor from './RichTextEditor';
import { Calendar, Code2, ExternalLink, Plus, Trash2 } from 'lucide-react';
import React from 'react';

const ProjectForm = ({ data, onChange }) => {

  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
      date: "",
      live_link: "",
      code_link: "",
      description: "",
    };
    onChange([...data, newProject]);
  };

  const removeProject = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateProject = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div>
      <div className='flex items-center justify-between'>
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'> Projects </h3>
          <p className='text-sm text-gray-500'>Add your projects</p>
        </div>
        <button onClick={addProject} className='flex items-center gap-2 px-3 py-1 text-sm bg-[#FAF9F6] border border-stone-200 text-stone-800 rounded-lg hover:bg-stone-100 transition-colors cursor-pointer'>
          <Plus className="size-4" />
          Add Project
        </button>
      </div>

      <div className='space-y-4 mt-6'>
        {data.map((project, index) => (
          <div key={index} className="p-4 border border-stone-200 rounded-lg space-y-3 bg-white">
            <div className='flex justify-between items-start'>
              <h4 className="font-semibold text-gray-800 text-sm">Project #{index + 1}</h4>
              <button onClick={() => removeProject(index)} className='text-red-500 hover:text-red-700 transition-colors cursor-pointer'>
                <Trash2 className="size-4" />
              </button>
            </div>

            <div className='grid gap-3'>
              {/* Project Name */}
              <input 
                value={project.name || ""} 
                onChange={(e) => updateProject(index, "name", e.target.value)} 
                type="text" 
                placeholder="Project Name (e.g. ResearchMind)" 
                className="px-3 py-2 text-sm rounded-lg border border-stone-200 focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors"
              />

              {/* Project Type & Date */}
              <div className='grid md:grid-cols-2 gap-3'>
                <input 
                  value={project.type || ""} 
                  onChange={(e) => updateProject(index, "type", e.target.value)} 
                  type="text" 
                  placeholder="Project Type (e.g. AI Research Tool, Full Stack App)" 
                  className="px-3 py-2 text-sm rounded-lg border border-stone-200 focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors"
                />

                <div className="relative flex items-center">
                  <input 
                    value={project.date || ""} 
                    onChange={(e) => updateProject(index, "date", e.target.value)} 
                    type="month" 
                    placeholder="Project Date" 
                    className="w-full px-3 py-2 text-sm rounded-lg border border-stone-200 focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Live Link & Code Link */}
              <div className='grid md:grid-cols-2 gap-3'>
                <div className="relative flex items-center">
                  <input 
                    value={project.live_link || ""} 
                    onChange={(e) => updateProject(index, "live_link", e.target.value)} 
                    type="url" 
                    placeholder="Live Link (e.g. https://researchmind.ai)" 
                    className="w-full px-3 py-2 text-sm rounded-lg border border-stone-200 focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors"
                  />
                </div>

                <div className="relative flex items-center">
                  <input 
                    value={project.code_link || ""} 
                    onChange={(e) => updateProject(index, "code_link", e.target.value)} 
                    type="url" 
                    placeholder="Code Link (e.g. https://github.com/username/repo)" 
                    className="w-full px-3 py-2 text-sm rounded-lg border border-stone-200 focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Rich Text Description */}
              <RichTextEditor
                value={project.description || ""}
                onChange={(val) => updateProject(index, "description", val)}
                rows={4}
                placeholder="Describe your project, key achievements, and technologies used..."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectForm;
