"use client";

import { Award, Link2, Plus, Trash2 } from 'lucide-react';
import React, { useRef } from 'react';

const MAX_CERTIFICATES = 10;

const normalizeCertificates = (raw) => {
  if (!Array.isArray(raw)) return [];
  return raw.map((item) => {
    if (typeof item === 'string') {
      const match = item.match(/\[(.*?)\]\((.*?)\)/);
      if (match) {
        return { name: match[1], link: match[2] };
      }
      return { name: item, link: '' };
    }
    if (item && typeof item === 'object') {
      return {
        name: item.name || item.title || '',
        link: item.link || item.url || '',
      };
    }
    return { name: '', link: '' };
  });
};

const CertificatesForm = ({ data = [], onChange }) => {
  const nameInputRefs = useRef({});

  const certificates = normalizeCertificates(data);

  const addCertificate = () => {
    if (certificates.length >= MAX_CERTIFICATES) return;
    const next = [...certificates, { name: '', link: '' }];
    onChange(next);
    setTimeout(() => {
      const nextIndex = certificates.length;
      if (nameInputRefs.current[nextIndex]) {
        nameInputRefs.current[nextIndex].focus();
      }
    }, 50);
  };

  const removeCertificate = (index) => {
    onChange(certificates.filter((_, idx) => idx !== index));
  };

  const updateCertificate = (index, field, value) => {
    const updated = [...certificates];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      {/* Top bar with + button matching achievements */}
      <div className="flex items-center justify-between pb-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">
            Certifications
          </span>
          <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            {certificates.length}/{MAX_CERTIFICATES}
          </span>
        </div>

        <button
          type="button"
          onClick={addCertificate}
          disabled={certificates.length >= MAX_CERTIFICATES}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-200 bg-white hover:bg-gray-50 text-gray-700 shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus className="size-3.5" />
          <span>Add Certificate</span>
        </button>
      </div>

      {/* List of certificates */}
      {certificates.length === 0 ? (
        <div className="text-center py-7 border border-dashed border-stone-200 rounded-xl bg-gray-50/50">
          <p className="text-sm font-medium text-gray-600">No certificates added yet</p>
          <p className="text-xs text-gray-400 mt-1">
            Click &quot;+ Add Certificate&quot; above to add your certifications
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {certificates.map((item, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3">
                {/* Left Label */}
                <div className="sm:w-28 shrink-0 flex items-center justify-between sm:justify-start sm:pt-2">
                  <span className="text-xs font-semibold text-gray-600">
                    Certificate {index + 1}
                  </span>
                </div>

                {/* Right Container */}
                <div className="flex-1 border border-stone-200 rounded-lg p-2.5 bg-white shadow-sm transition-all space-y-2">
                  {/* Certificate Name Input */}
                  <input
                    ref={(el) => (nameInputRefs.current[index] = el)}
                    type="text"
                    value={item.name}
                    onChange={(e) => updateCertificate(index, 'name', e.target.value)}
                    placeholder="Certificate name (e.g. AWS Certified Solutions Architect)"
                    style={{ outline: 'none', boxShadow: 'none', caretColor: '#111827' }}
                    className="w-full text-sm bg-transparent border-none outline-none focus:outline-none focus:ring-0 focus:border-none focus-visible:outline-none placeholder:text-gray-400 font-medium text-gray-800 cursor-text"
                  />

                  {/* Optional Link Row */}
                  <div className="flex items-center gap-2 pt-1.5 border-t border-gray-100">
                    <label className="flex items-center gap-1.5 flex-1 min-w-0 cursor-text">
                      <Link2 className="size-3.5 text-gray-400 shrink-0" />
                      <input
                        type="url"
                        value={item.link}
                        onChange={(e) => updateCertificate(index, 'link', e.target.value)}
                        placeholder="Credential link (optional) https://..."
                        style={{ outline: 'none', boxShadow: 'none', caretColor: '#111827' }}
                        className="flex-1 text-xs bg-transparent border-none outline-none focus:outline-none focus:ring-0 focus:border-none focus-visible:outline-none placeholder:text-gray-400 text-gray-800 cursor-text min-w-0"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => removeCertificate(index)}
                      title="Delete certificate"
                      className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CertificatesForm;
