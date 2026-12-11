"use client";

import { BriefcaseBusiness, Github, Globe, Linkedin, Mail, MapPin, Phone, User } from 'lucide-react';
import React from 'react';

const PersonalInfoForm = ({ data, onChange, removeBackground, setRemoveBackground }) => {

    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value });
    };

    // --- LINKEDIN HANDLERS ---
    const handleLinkedinUrlChange = (e) => {
        const rawVal = e.target.value;
        const updates = { linkedin: rawVal };
        const trimmed = rawVal.trim();
        if (trimmed) {
            // Auto extract username from URLs like https://linkedin.com/in/dhanushkumar-amk/
            const match = trimmed.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/([a-zA-Z0-9_\-]+)\/?$/i);
            if (match && match[1]) {
                const extracted = match[1];
                if (!data.linkedin_username || data.linkedin_username === '' || data.linkedin_username === data._autoLinkedin) {
                    updates.linkedin_username = extracted;
                    updates._autoLinkedin = extracted;
                }
            }
        }
        onChange({ ...data, ...updates });
    };

    const handleLinkedinUsernameChange = (e) => {
        onChange({ ...data, linkedin_username: e.target.value, _autoLinkedin: undefined });
    };

    // --- WEBSITE / PORTFOLIO HANDLERS ---
    const handleWebsiteUrlChange = (e) => {
        const rawVal = e.target.value;
        const updates = { website: rawVal };
        const trimmed = rawVal.trim();
        if (trimmed) {
            // Clean domain name: strip http://, https://, www., and trailing slash
            const cleanDomain = trimmed.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
            if (cleanDomain) {
                if (!data.website_name || data.website_name === '' || data.website_name === data._autoWebsite) {
                    updates.website_name = cleanDomain;
                    updates._autoWebsite = cleanDomain;
                }
            }
        }
        onChange({ ...data, ...updates });
    };

    const handleWebsiteNameChange = (e) => {
        onChange({ ...data, website_name: e.target.value, _autoWebsite: undefined });
    };

    // --- GITHUB HANDLERS ---
    const handleGithubUrlChange = (e) => {
        const rawVal = e.target.value;
        const updates = { github: rawVal };
        const trimmed = rawVal.trim();
        if (trimmed) {
            // Auto extract username from URLs like https://github.com/dhanushkumar-amk
            const match = trimmed.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9_\-]+)\/?$/i);
            if (match && match[1]) {
                const extracted = match[1];
                if (!data.github_username || data.github_username === '' || data.github_username === data._autoGithub) {
                    updates.github_username = extracted;
                    updates._autoGithub = extracted;
                }
            }
        }
        onChange({ ...data, ...updates });
    };

    const handleGithubUsernameChange = (e) => {
        onChange({ ...data, github_username: e.target.value, _autoGithub: undefined });
    };

    // Base personal details
    const baseFields = [
        { key: "full_name", label: "Full Name", icon: User, type: "text", required: true },
        { key: "email", label: "Email Address", icon: Mail, type: "email", required: true },
        { key: "phone", label: "Phone Number", icon: Phone, type: "tel" },
        { key: "location", label: "Location", icon: MapPin, type: "text" },
        { key: "profession", label: "Profession", icon: BriefcaseBusiness, type: "text" },
    ];

  return (
    <div>
      <h3 className='text-lg font-semibold text-gray-900'>Personal Information</h3>
      <p className='text-sm text-gray-600'>Get Started with the personal information</p>

      {/* Image Upload */}
      <div className='flex items-center gap-2'>
        <label>
            {data.image ? (
                <img src={typeof data.image === 'string' ? data.image : URL.createObjectURL(data.image)} alt="user-image" className='w-16 h-16 rounded-full object-cover mt-5 ring ring-slate-300 hover:opacity-80'/>
            ) : (
                <div className='inline-flex items-center gap-2 mt-5 text-slate-600 hover:text-slate-700 cursor-pointer'>
                    <User className='size-10 p-2.5 border rounded-full'/> 
                    upload user image
                </div>
            )}
            <input type="file" accept="image/jpeg, image/png" className="hidden" onChange={(e)=>handleChange("image", e.target.files[0])}/>
        </label>
        {typeof data.image === 'object' && (
            <div className='flex flex-col gap-1 pl-4 text-sm'>
                <p>Remove Background</p>
                <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
                    <input type="checkbox" className="sr-only peer" onChange={()=>setRemoveBackground(prev => !prev)} checked={removeBackground}/>
                    <div className='w-9 h-5 bg-slate-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-200'>
                    </div>
                    <span className='dot absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-4'></span>
                </label>
            </div>
        )}
      </div>

      {/* Basic Contact Fields */}
      {baseFields.map((field) => {
        const Icon = field.icon;
        return (
            <div key={field.key} className='space-y-1 mt-5'>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
                    <Icon className="size-4"/>
                    {field.label}
                    {field.required && <span className="text-red-500">*</span>}
                </label>
                <input 
                    type={field.type} 
                    value={data[field.key] || ""} 
                    onChange={(e)=>handleChange(field.key, e.target.value)} 
                    className='mt-1 w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors text-sm' 
                    placeholder={`Enter your ${field.label.toLowerCase()}`} 
                    required={field.required}
                />
            </div>
        );
      })}

      {/* 1. LINKEDIN PROFILE & DISPLAY NAME */}
      <div className='space-y-1 mt-5'>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <Linkedin className="size-4"/>
              LinkedIn Profile
          </label>
          <input 
              type="url" 
              value={data.linkedin || ""} 
              onChange={handleLinkedinUrlChange} 
              className='mt-1 w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors text-sm' 
              placeholder="Enter your linkedin profile (e.g. https://linkedin.com/in/username)"
          />
      </div>

      <div className='space-y-1 mt-5'>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <Linkedin className="size-4"/>
              LinkedIn Display Name
          </label>
          <input 
              type="text" 
              value={data.linkedin_username || ""} 
              onChange={handleLinkedinUsernameChange} 
              className='mt-1 w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors text-sm' 
              placeholder="Enter display name (e.g. username shown on resume)"
          />
      </div>

      {/* 2. PERSONAL WEBSITE / PORTFOLIO & DISPLAY NAME */}
      <div className='space-y-1 mt-5'>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <Globe className="size-4"/>
              Personal Website / Portfolio
          </label>
          <input 
              type="url" 
              value={data.website || ""} 
              onChange={handleWebsiteUrlChange} 
              className='mt-1 w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors text-sm' 
              placeholder="Enter your personal website (e.g. https://www.dhanushkumar.in)"
          />
      </div>

      <div className='space-y-1 mt-5'>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <Globe className="size-4"/>
              Website Display Name
          </label>
          <input 
              type="text" 
              value={data.website_name || ""} 
              onChange={handleWebsiteNameChange} 
              className='mt-1 w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors text-sm' 
              placeholder="Enter display text (e.g. dhanushkumar.in or Portfolio)"
          />
      </div>

      {/* 3. GITHUB PROFILE & DISPLAY NAME */}
      <div className='space-y-1 mt-5'>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <Github className="size-4"/>
              GitHub Profile
          </label>
          <input 
              type="url" 
              value={data.github || ""} 
              onChange={handleGithubUrlChange} 
              className='mt-1 w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors text-sm' 
              placeholder="Enter your github profile (e.g. https://github.com/username)"
          />
      </div>

      <div className='space-y-1 mt-5'>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <Github className="size-4"/>
              GitHub Display Name
          </label>
          <input 
              type="text" 
              value={data.github_username || ""} 
              onChange={handleGithubUsernameChange} 
              className='mt-1 w-full px-3 py-2 border border-stone-200 rounded-lg focus:ring focus:ring-emerald-700/15 focus:border-[#15803D] outline-none transition-colors text-sm' 
              placeholder="Enter github username to display (e.g. dhanushkumar-amk)"
          />
      </div>

    </div>
  );
};

export default PersonalInfoForm;
