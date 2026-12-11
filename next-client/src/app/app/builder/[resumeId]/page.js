"use client";

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeftIcon,
  Award,
  BadgeCheck,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  FileText,
  FolderIcon,
  GraduationCap,
  Heart,
  Languages,
  Loader2,
  MailCheck,
  Share2Icon,
  Sparkles,
  User,
} from 'lucide-react';
import PersonalInfoForm from '../../../../components/PersonalInfoForm';
import ResumePreview from '../../../../components/ResumePreview';
import TemplateSelector from '../../../../components/TemplateSelector';
import ColorPicker from '../../../../components/ColorPicker';
import ProfessionalSummaryForm from '../../../../components/ProfessionalSummaryForm';
import ExperienceForm from '../../../../components/ExperienceForm';
import EducationForm from '../../../../components/EducationForm';
import ProjectForm from '../../../../components/ProjectForm';
import SkillsForm from '../../../../components/SkillsForm';
import AchievementsForm from '../../../../components/AchievementsForm';
import CertificatesForm from '../../../../components/CertificatesForm';
import LanguagesForm from '../../../../components/LanguagesForm';
import HobbiesForm from '../../../../components/HobbiesForm';
import Loader from '../../../../components/Loader';
import { useSelector } from 'react-redux';
import api from '../../../../configs/api';
import toast from 'react-hot-toast';
import { downloadLatexFile } from '../../../../utils/latexExport';

function ResumeBuilderContent() {
  const params = useParams();
  const router = useRouter();
  const resumeId = params?.resumeId;
  const { token } = useSelector((state) => state.auth);

  const [resumeData, setResumeData] = useState({
    _id: '',
    title: '',
    personal_info: {},
    professional_summary: '',
    experience: [],
    education: [],
    project: [],
    skills: [],
    achievements: [],
    certificates: [],
    languages: [],
    hobbies: [],
    template: 'classic',
    accent_color: '#1F2937',
    public: false,
  });

  const loadExistingResume = async () => {
    try {
      if (!resumeId) return;
      const { data } = await api.get('/api/resumes/get/' + resumeId, {
        headers: { Authorization: token },
      });
      if (data.resume) {
        setResumeData({
          ...data.resume,
          achievements: data.resume.achievements || [],
          certificates: data.resume.certificates || [],
          languages: data.resume.languages || [],
          hobbies: data.resume.hobbies || [],
        });
        if (typeof document !== 'undefined') {
          document.title = data.resume.title;
        }
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [removeBackground, setRemoveBackground] = useState(false);
  const [isGeneratingSkills, setIsGeneratingSkills] = useState(false);

  const sections = [
    { id: 'personal', name: 'Personal Info', icon: User },
    { id: 'summary', name: 'Summary', icon: FileText },
    { id: 'experience', name: 'Experience', icon: Briefcase },
    { id: 'education', name: 'Education', icon: GraduationCap },
    { id: 'projects', name: 'Projects', icon: FolderIcon },
    { id: 'skills', name: 'Skills', icon: Sparkles },
    { id: 'achievements', name: 'Achievements', icon: Award },
    { id: 'certificates', name: 'Certifications', icon: BadgeCheck },
    { id: 'languages', name: 'Languages', icon: Languages },
    { id: 'hobbies', name: 'Hobbies', icon: Heart },
  ];

  const activeSection = sections[activeSectionIndex];

  useEffect(() => {
    if (token && resumeId) {
      loadExistingResume();
    }
  }, [token, resumeId]);

  const changeResumeVisibility = async () => {
    try {
      const formData = new FormData();
      formData.append('resumeId', resumeId);
      formData.append(
        'resumeData',
        JSON.stringify({ public: !resumeData.public })
      );

      const { data } = await api.put('/api/resumes/update', formData, {
        headers: { Authorization: token },
      });

      setResumeData({ ...resumeData, public: !resumeData.public });
      toast.success(data.message);
    } catch (error) {
      console.error('Error saving resume:', error);
    }
  };

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const frontendUrl = window.location.href.split('/app/')[0];
    const resumeUrl = frontendUrl + '/view/' + resumeId;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(resumeUrl);
        toast.success('Public resume link copied to clipboard!');
      } else if (navigator.share) {
        await navigator.share({ url: resumeUrl, text: 'My Resume' });
      } else {
        toast.error('Copy not supported on this browser.');
      }
    } catch {
      toast.error('Failed to share link.');
    }
  };

  const [isCreatingCoverLetter, setIsCreatingCoverLetter] = useState(false);
  const handleCreateCoverLetter = async () => {
    if (!resumeId) return;
    setIsCreatingCoverLetter(true);
    try {
      const { data } = await api.post(
        '/api/cover-letters/create',
        {
          resumeId,
          title: `${resumeData.title || resumeData.personal_info?.full_name || 'Resume'} - Cover Letter`,
        },
        { headers: { Authorization: token } }
      );
      if (data?.coverLetter?._id) {
        router.push(`/app/cover-letter/${data.coverLetter._id}`);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to create cover letter');
    } finally {
      setIsCreatingCoverLetter(false);
    }
  };

  const [showDownloadTip, setShowDownloadTip] = useState(false);

  const downloadResume = () => {
    setShowDownloadTip(true);
  };

  const confirmPrint = () => {
    setShowDownloadTip(false);
    setTimeout(() => {
      window.print();
    }, 150);
  };
  const saveResume = async () => {
    try {
      let updatedResumeData = structuredClone(resumeData);

      if (typeof resumeData.personal_info.image === 'object') {
        delete updatedResumeData.personal_info.image;
      }

      const formData = new FormData();
      formData.append('resumeId', resumeId);
      formData.append('resumeData', JSON.stringify(updatedResumeData));
      removeBackground && formData.append('removeBackground', 'yes');
      typeof resumeData.personal_info.image === 'object' &&
        formData.append('image', resumeData.personal_info.image);

      const { data } = await api.put('/api/resumes/update', formData, {
        headers: { Authorization: token },
      });

      if (data.resume) {
        setResumeData(prev => ({
          ...prev,
          ...data.resume,
          achievements: (data.resume.achievements && Array.isArray(data.resume.achievements))
            ? data.resume.achievements
            : (prev.achievements || []),
          certificates: (data.resume.certificates && Array.isArray(data.resume.certificates))
            ? data.resume.certificates
            : (prev.certificates || []),
          languages: (data.resume.languages && Array.isArray(data.resume.languages))
            ? data.resume.languages
            : (prev.languages || []),
          hobbies: (data.resume.hobbies && Array.isArray(data.resume.hobbies))
            ? data.resume.hobbies
            : (prev.hobbies || []),
        }));
      }
      toast.success({
        title: 'Successfully saved!',
        description: 'All recent changes have been saved to your resume.'
      });
    } catch (error) {
      console.error('Error saving resume:', error);
    }
  };

  const suggestSkillsWithAI = async () => {
    if (!resumeData.professional_summary || !resumeData.professional_summary.trim()) {
      toast.error('Please add a Professional Summary first so AI can suggest skills based on it.');
      return;
    }

    setIsGeneratingSkills(true);
    const toastId = toast.loading('AI is analyzing your summary and suggesting skills...');

    try {
      const { data } = await api.post(
        '/api/ai/suggest-skills',
        { professional_summary: resumeData.professional_summary },
        { headers: { Authorization: token } }
      );

      if (data.skills && Array.isArray(data.skills) && data.skills.length > 0) {
        setResumeData((prev) => {
          const existing = Array.isArray(prev.skills) ? [...prev.skills] : [];
          if (existing.length === 0) {
            return { ...prev, skills: data.skills };
          }

          // Merge suggested skills with existing categories
          const merged = [...existing];
          for (const newCat of data.skills) {
            const matchIndex = merged.findIndex(
              (c) =>
                (c.category || '').toLowerCase() === (newCat.category || '').toLowerCase()
            );
            if (matchIndex >= 0) {
              const currentSkills = merged[matchIndex].skills || [];
              const toAdd = (newCat.skills || []).filter(
                (s) => !currentSkills.some((cur) => cur.toLowerCase() === s.toLowerCase())
              );
              merged[matchIndex] = {
                ...merged[matchIndex],
                skills: [...currentSkills, ...toAdd],
              };
            } else {
              merged.push(newCat);
            }
          }
          return { ...prev, skills: merged };
        });

        toast.success('AI suggested skills added successfully!', { id: toastId });
      } else {
        toast.error('No skills could be generated from summary. Please refine it.', { id: toastId });
      }
    } catch (error) {
      console.error('Suggest skills error:', error);
      toast.error(error.response?.data?.message || error.message || 'Failed to suggest skills', {
        id: toastId,
      });
    } finally {
      setIsGeneratingSkills(false);
    }
  };

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 py-6 print:hidden">
        <Link
          href={'/app'}
          className="inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all"
        >
          <ArrowLeftIcon className="size-4" /> Back to Dashboard
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-8 print:p-0 print:m-0 print:max-w-none">
        <div className="grid lg:grid-cols-12 gap-8 print:block">
          {/* Left Panel - Form */}
          <div className="relative lg:col-span-5 rounded-lg overflow-hidden print:hidden">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1">
              {/* progress bar */}
              <hr className="absolute top-0 left-0 right-0 border-2 border-gray-200" />
              <hr
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-green-500 to-green-600 border-none transition-all duration-2000"
                style={{
                  width: `${(activeSectionIndex * 100) / (sections.length - 1)}%`,
                }}
              />

              {/* Section Navigation */}
              <div className="flex justify-between items-center mb-6 border-b border-gray-300 py-1">
                <div className="flex items-center gap-2">
                  <TemplateSelector
                    selectedTemplate={resumeData.template}
                    onChange={(template) =>
                      setResumeData((prev) => ({ ...prev, template }))
                    }
                  />
                  <ColorPicker
                    selectedColor={resumeData.accent_color}
                    onChange={(color) =>
                      setResumeData((prev) => ({ ...prev, accent_color: color }))
                    }
                  />
                </div>

                <div className="flex items-center">
                  {activeSectionIndex !== 0 && (
                    <button
                      onClick={() =>
                        setActiveSectionIndex((prevIndex) =>
                          Math.max(prevIndex - 1, 0)
                        )
                      }
                      className="flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all"
                      disabled={activeSectionIndex === 0}
                    >
                      <ChevronLeft className="size-4" /> Previous
                    </button>
                  )}
                  <button
                    onClick={() =>
                      setActiveSectionIndex((prevIndex) =>
                        Math.min(prevIndex + 1, sections.length - 1)
                      )
                    }
                    className={`flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all ${
                      activeSectionIndex === sections.length - 1 && 'opacity-50'
                    }`}
                    disabled={activeSectionIndex === sections.length - 1}
                  >
                    Next <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* Form Content */}
              <div className="space-y-6">
                {activeSection.id === 'personal' && (
                  <PersonalInfoForm
                    data={resumeData.personal_info}
                    onChange={(data) =>
                      setResumeData((prev) => ({ ...prev, personal_info: data }))
                    }
                    removeBackground={removeBackground}
                    setRemoveBackground={setRemoveBackground}
                  />
                )}
                {activeSection.id === 'summary' && (
                  <ProfessionalSummaryForm
                    data={resumeData.professional_summary}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        professional_summary: data,
                      }))
                    }
                    setResumeData={setResumeData}
                  />
                )}
                {activeSection.id === 'experience' && (
                  <ExperienceForm
                    data={resumeData.experience}
                    onChange={(data) =>
                      setResumeData((prev) => ({ ...prev, experience: data }))
                    }
                  />
                )}
                {activeSection.id === 'education' && (
                  <EducationForm
                    data={resumeData.education}
                    onChange={(data) =>
                      setResumeData((prev) => ({ ...prev, education: data }))
                    }
                  />
                )}
                {activeSection.id === 'projects' && (
                  <ProjectForm
                    data={resumeData.project}
                    onChange={(data) =>
                      setResumeData((prev) => ({ ...prev, project: data }))
                    }
                  />
                )}
                {activeSection.id === 'skills' && (
                  <SkillsForm
                    data={resumeData.skills}
                    onChange={(data) =>
                      setResumeData((prev) => ({ ...prev, skills: data }))
                    }
                  />
                )}
                {activeSection.id === 'achievements' && (
                  <AchievementsForm
                    data={resumeData.achievements}
                    onChange={(data) =>
                      setResumeData((prev) => ({ ...prev, achievements: data }))
                    }
                  />
                )}
                {activeSection.id === 'certificates' && (
                  <CertificatesForm
                    data={resumeData.certificates}
                    onChange={(data) =>
                      setResumeData((prev) => ({ ...prev, certificates: data }))
                    }
                  />
                )}
                {activeSection.id === 'languages' && (
                  <LanguagesForm
                    data={resumeData.languages}
                    onChange={(data) =>
                      setResumeData((prev) => ({ ...prev, languages: data }))
                    }
                  />
                )}
                {activeSection.id === 'hobbies' && (
                  <HobbiesForm
                    data={resumeData.hobbies}
                    onChange={(data) =>
                      setResumeData((prev) => ({ ...prev, hobbies: data }))
                    }
                  />
                )}
              </div>
              <div className="flex items-center justify-between gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    toast.promise(saveResume, { loading: 'Saving...' });
                  }}
                  className="bg-gradient-to-br from-green-100 to-green-200 ring-green-300 text-green-600 ring hover:ring-green-400 transition-all rounded-md px-6 py-2 text-sm"
                >
                  Save Changes
                </button>

                {activeSection.id === 'skills' && (
                  <button
                    type="button"
                    onClick={suggestSkillsWithAI}
                    disabled={isGeneratingSkills}
                    className="flex items-center gap-2 bg-gradient-to-br from-purple-100 to-purple-200 ring-purple-300 text-purple-700 ring hover:ring-purple-400 transition-all rounded-md px-4 py-2 text-sm disabled:opacity-50 cursor-pointer"
                  >
                    {isGeneratingSkills ? (
                      <Loader2 className="w-4 h-4 animate-spin text-purple-600" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-purple-600" />
                    )}
                    AI Suggest Skills
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="lg:col-span-7 max-lg:mt-6 print:m-0 print:p-0 print:w-full">
            <div className="w-full mb-3 print:hidden">
              <div className="flex flex-wrap items-center justify-end gap-2">
                {resumeData.public && (
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex items-center p-2 px-3.5 gap-1.5 text-xs font-medium bg-gradient-to-br from-blue-100 to-blue-200 text-blue-700 rounded-lg ring-blue-300 hover:ring transition-colors"
                  >
                    <Share2Icon className="size-3.5" /> Share Link
                  </button>
                )}
                <button
                  type="button"
                  onClick={changeResumeVisibility}
                  className="flex items-center p-2 px-3.5 gap-1.5 text-xs font-medium bg-gradient-to-br from-purple-100 to-purple-200 text-purple-700 ring-purple-300 rounded-lg hover:ring transition-colors"
                >
                  {resumeData.public ? (
                    <EyeIcon className="size-3.5" />
                  ) : (
                    <EyeOffIcon className="size-3.5" />
                  )}
                  {resumeData.public ? 'Public' : 'Private'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadLatexFile(resumeData);
                    toast.success('LaTeX (.tex) file downloaded!');
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  title="Export LaTeX .tex source"
                >
                  <Code2 className="size-3.5" /> .tex
                </button>
                <button
                  type="button"
                  onClick={handleCreateCoverLetter}
                  disabled={isCreatingCoverLetter}
                  className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-700 ring-indigo-300 rounded-lg hover:ring transition-colors disabled:opacity-50"
                >
                  {isCreatingCoverLetter ? (
                    <Loader2 className="size-3.5 animate-spin" />
                  ) : (
                    <MailCheck className="size-3.5" />
                  )}
                  Cover Letter
                </button>
                <button
                  type="button"
                  onClick={downloadResume}
                  className="flex items-center gap-1.5 px-5 py-2 text-xs font-semibold bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow-xs hover:from-green-600 hover:to-green-700 transition-colors"
                >
                  <DownloadIcon className="size-3.5" /> Download PDF
                </button>
              </div>
            </div>

            <ResumePreview
              data={resumeData}
              template={resumeData.template}
              accentColor={resumeData.accent_color}
            />
          </div>
        </div>
      </div>

      {/* PDF Download Helper Modal to Ensure Clickable Links */}
      {showDownloadTip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 no-print">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 border border-gray-100 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xl shrink-0">
                📄
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base">Save as PDF with Active Links</h3>
                <p className="text-xs text-gray-500">Ensure all hyperlinks stay clickable in your downloaded resume</p>
              </div>
            </div>

            <div className="bg-blue-50/70 border border-blue-200 rounded-lg p-3.5 mb-5 text-xs text-blue-900 leading-relaxed">
              <p className="font-semibold mb-1 flex items-center gap-1.5 text-blue-800">
                <span>💡</span> Crucial Step in Print Window:
              </p>
              <p>
                In the Print destination dropdown, select <strong className="underline text-blue-950 font-bold">"Save as PDF"</strong> (built-in browser option).
              </p>
              <p className="mt-1 text-slate-600 text-[11px]">
                Do not choose <em>"Microsoft Print to PDF"</em> as Windows driver strips clickable hyperlinks.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowDownloadTip(false)}
                className="px-4 py-2 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmPrint}
                className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
              >
                <DownloadIcon className="size-3.5" /> Continue to Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ResumeBuilder() {
  return (
    <Suspense fallback={<Loader />}>
      <ResumeBuilderContent />
    </Suspense>
  );
}
