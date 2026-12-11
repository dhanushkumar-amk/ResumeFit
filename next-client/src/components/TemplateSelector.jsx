"use client";

import { Check, Layout } from 'lucide-react'
import React, { useState } from 'react'

const TemplateSelector = ({ selectedTemplate, onChange }) => {
    const [isOpen, setIsOpen] = useState(false)

    const templates = [
        {
            id: "classic",
            name: "Classic",
            preview: "A clean, traditional resume format with clear sections and professional typography"
        },
        {
            id: "modern",
            name: "Modern",
            preview: "Bold accent header banner with structured sections and contemporary layout"
        },
        {
            id: "minimal",
            name: "Minimal",
            preview: "Ultra-clean design that puts your content front and center"
        },
        {
            id: "minimal-image",
            name: "Minimal with Photo",
            preview: "Clean editorial layout featuring a circular profile photo in the header"
        },
    ]
  return (
    <div className='relative'>
      <button onClick={()=> setIsOpen(!isOpen)} className='flex items-center gap-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-50 transition-colors px-3 py-2 rounded-lg'>
        <Layout size={15} strokeWidth={1.5} className="text-zinc-500" /> <span className='max-sm:hidden'>Template</span>
      </button>
      {isOpen && (
        <div className='absolute top-full w-xs p-3 mt-2 space-y-3 z-10 bg-white rounded-md border border-gray-200 shadow-sm'>
            {templates.map((template)=>(
                <div key={template.id} onClick={()=> {onChange(template.id); setIsOpen(false)}} className={`relative p-3 border rounded-lg cursor-pointer transition-colors ${selectedTemplate === template.id ?
                    "border-[#15803D] bg-emerald-50/40"
                    : "border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50"
                }`}>
                    {selectedTemplate === template.id && (
                        <div className="absolute top-2 right-2">
                            <div className='size-5 bg-[#15803D] rounded-full flex items-center justify-center'>
                                <Check className="w-3 h-3 text-white" />
                            </div>
                        </div>
                    )}

                    <div className="space-y-1">
                        <h4 className='font-medium text-zinc-900 text-sm'>{template.name}</h4>
                        <div className='mt-1.5 p-2 bg-zinc-50 border border-zinc-200/70 rounded text-xs text-zinc-600'>{template.preview}</div>
                    </div>
                </div>
            ))}
        </div>
      )}
    </div>
  )
}

export default TemplateSelector
