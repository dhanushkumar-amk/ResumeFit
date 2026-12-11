"use client";

import { Loader2, Sparkles } from 'lucide-react';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../configs/api';
import toast from 'react-hot-toast';
import RichTextEditor from './RichTextEditor';

const ProfessionalSummaryForm = ({ data, onChange, setResumeData }) => {
  const { token } = useSelector((state) => state.auth);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSummary = async () => {
    try {
      setIsGenerating(true);
      const prompt = `enhance my professional summary "${data}"`;
      const response = await api.post(
        '/api/ai/enhance-pro-sum',
        { userContent: prompt },
        { headers: { Authorization: token } }
      );
      setResumeData((prev) => ({
        ...prev,
        professional_summary: response.data.enhancedContent,
      }));
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-base font-medium text-stone-900">
            Professional summary
          </h3>
          <p className="text-xs text-stone-500">Add a concise summary for your resume</p>
        </div>
        <button
          type="button"
          disabled={isGenerating}
          onClick={generateSummary}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FAF9F6] border border-stone-200 text-stone-700 rounded-lg hover:bg-stone-100 hover:text-[#15803D] transition-colors disabled:opacity-50"
        >
          {isGenerating ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Sparkles className="size-3.5" />
          )}
          {isGenerating ? 'Refining...' : 'Refine'}
        </button>
      </div>

      <div className="mt-6 space-y-2">
        <RichTextEditor
          value={data || ''}
          onChange={(newVal) => onChange(newVal)}
          rows={7}
          placeholder="Write a compelling professional summary that highlights your key strengths and career objectives..."
        />
        <p className="text-xs text-gray-500 max-w-4/5 mx-auto text-center">
          Tip: Keep it concise (3-4 sentences) and focus on your most relevant achievements and skills.
        </p>
      </div>
    </div>
  );
};

export default ProfessionalSummaryForm;
