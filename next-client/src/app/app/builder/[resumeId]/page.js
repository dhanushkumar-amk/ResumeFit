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
  Target,
  User,
  X,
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
import { useDispatch, useSelector } from 'react-redux';
import api from '../../../../configs/api';
import { updateUser } from '../../../../store/authSlice';
import toast from 'react-hot-toast';
import { downloadLatexFile } from '../../../../utils/latexExport';

function ResumeBuilderContent() {
  const params = useParams();
  const router = useRouter();
  const resumeId = params?.resumeId;
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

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
  const [showTailorModal, setShowTailorModal] = useState(false);
  const [tailorJobTitle, setTailorJobTitle] = useState('');
  const [tailorJd, setTailorJd] = useState('');
  const [isTailoring, setIsTailoring] = useState(false);
  const [tailorResult, setTailorResult] = useState(null);

  const handleTailorToJd = async (e) => {
    e.preventDefault();
    if (!tailorJd.trim()) {
      toast.error('Please paste a job description first.');
      return;
    }
    setIsTailoring(true);
    try {
      const { data } = await api.post(
        '/api/ai/tailor-resume',
        {
          resumeData,
          jobTitle: tailorJobTitle.trim(),
          jobDescription: tailorJd.trim(),
        },
        { headers: { Authorization: token } }
      );
      setTailorResult(data.tailoring);
      if (data.remainingCredits !== undefined) {
        dispatch(updateUser({ credits: data.remainingCredits }));
      }
      toast.success('Tailoring suggestions ready');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to tailor resume');
    } finally {
      setIsTailoring(false);
    }
  };

  const applyTailorSuggestions = () => {
    if (!tailorResult) return;
    setResumeData((prev) => {
      const next = { ...prev };
      if (tailorResult.suggestedSummary) {
        next.professional_summary = tailorResult.suggestedSummary;
      }
      if (Array.isArray(tailorResult.suggestedSkillsToAdd) && tailorResult.suggestedSkillsToAdd.length > 0) {
        const existing = Array.isArray(prev.skills) ? [...prev.skills] : [];
        for (const cat of tailorResult.suggestedSkillsToAdd) {
          const idx = existing.findIndex(
            (c) => (c.category || '').toLowerCase() === (cat.category || '').toLowerCase()
          );
          if (idx >= 0) {
            const cur = existing[idx].skills || [];
            const toAdd = (cat.skills || []).filter(
              (s) => !cur.some((x) => x.toLowerCase() === s.toLowerCase())
            );
            existing[idx] = { ...existing[idx], skills: [...cur, ...toAdd] };
          } else {
            existing.push(cat);
          }
        }
        next.skills = existing;
      }
      if (Array.isArray(tailorResult.experienceEnhancements) && Array.isArray(prev.experience)) {
        const expCopy = [...prev.experience];
        for (const enh of tailorResult.experienceEnhancements) {
          if (typeof enh.index === 'number' && expCopy[enh.index] && enh.improvedDescription) {
            expCopy[enh.index] = { ...expCopy[enh.index], description: enh.improvedDescription };
          }
        }
        next.experience = expCopy;
      }
      return next;
    });
    toast.success('Applied tailored summary, skills, and experience! Click Save changes to persist.');
    setShowTailorModal(false);
  };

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
              <hr className="absolute top-0 left-0 right-0 border-2 border-zinc-200" />
              <hr
                className="absolute top-0 left-0 h-1 bg-[#15803D] border-none transition-all duration-300"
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
              <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-zinc-100">
                <button
                  type="button"
                  onClick={() => {
                    toast.promise(saveResume, { loading: 'Saving...' });
                  }}
                  className="bg-[#15803D] hover:bg-[#166534] text-white font-medium transition-colors rounded-lg px-5 py-2 text-xs"
                >
                  Save changes
                </button>

                {activeSection.id === 'skills' && (
                  <button
                    type="button"
                    onClick={suggestSkillsWithAI}
                    disabled={isGeneratingSkills}
                    className="flex items-center gap-1.5 bg-white border border-zinc-200 hover:bg-zinc-50 text-zinc-800 font-medium transition-colors rounded-lg px-3.5 py-2 text-xs disabled:opacity-50"
                  >
                    {isGeneratingSkills ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-500" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
                    )}
                    Suggest skills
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
                    className="flex items-center px-3 py-2 gap-1.5 text-xs font-medium bg-white border border-zinc-200 text-zinc-700 rounded-lg hover:bg-zinc-50 transition-colors"
                  >
                    <Share2Icon className="size-3.5 text-zinc-500" /> Share link
                  </button>
                )}
                <button
                  type="button"
                  onClick={changeResumeVisibility}
                  className="flex items-center px-3 py-2 gap-1.5 text-xs font-medium bg-white border border-zinc-200 text-zinc-700 rounded-lg hover:bg-zinc-50 transition-colors"
                >
                  {resumeData.public ? (
                    <EyeIcon className="size-3.5 text-[#15803D]" />
                  ) : (
                    <EyeOffIcon className="size-3.5 text-zinc-500" />
                  )}
                  {resumeData.public ? 'Public' : 'Private'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadLatexFile(resumeData);
                    toast.success('LaTeX (.tex) file downloaded');
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-zinc-200 text-zinc-700 rounded-lg hover:bg-zinc-50 transition-colors"
                  title="Export LaTeX .tex source"
                >
                  <Code2 className="size-3.5 text-zinc-500" /> .tex
                </button>
                <button
                  type="button"
                  onClick={() => setShowTailorModal(true)}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-zinc-200 text-zinc-700 rounded-lg hover:bg-zinc-50 transition-colors"
                >
                  <Target className="size-3.5 text-[#15803D]" /> Tailor to JD
                </button>
                <button
                  type="button"
                  onClick={handleCreateCoverLetter}
                  disabled={isCreatingCoverLetter}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-zinc-200 text-zinc-700 rounded-lg hover:bg-zinc-50 transition-colors disabled:opacity-50"
                >
                  {isCreatingCoverLetter ? (
                    <Loader2 className="size-3.5 animate-spin text-zinc-500" />
                  ) : (
                    <MailCheck className="size-3.5 text-zinc-500" />
                  )}
                  Cover letter
                </button>
                <button
                  type="button"
                  onClick={downloadResume}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#15803D] hover:bg-[#166534] text-white rounded-lg transition-colors"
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

      {/* Tailor to JD Modal */}
      {showTailorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 no-print">
          <div className="bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] max-w-2xl w-full p-6 border border-zinc-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-zinc-900 text-base">Tailor resume to job description</h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Paste the target role and JD to get missing keywords and tailored edits.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTailorModal(false)}
                className="p-1 text-zinc-400 hover:text-zinc-700 rounded-lg"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleTailorToJd} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Target job title (optional)
                </label>
                <input
                  type="text"
                  value={tailorJobTitle}
                  onChange={(e) => setTailorJobTitle(e.target.value)}
                  placeholder="e.g. Senior Backend Engineer"
                  className="w-full px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Job description
                </label>
                <textarea
                  rows={5}
                  value={tailorJd}
                  onChange={(e) => setTailorJd(e.target.value)}
                  placeholder="Paste the job requirements and responsibilities..."
                  className="w-full px-3.5 py-2.5 text-sm leading-relaxed"
                  required
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isTailoring}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#09090B] hover:bg-zinc-800 text-white rounded-lg transition-colors disabled:opacity-50"
                >
                  {isTailoring ? <Loader2 className="size-3.5 animate-spin" /> : <Target className="size-3.5" />}
                  {isTailoring ? 'Analyzing...' : 'Analyze & tailor'}
                </button>
              </div>
            </form>

            {tailorResult && (
              <div className="mt-5 pt-5 border-t border-zinc-200 space-y-4">
                <div className="flex items-center justify-between bg-[#FAFAFA] border border-zinc-200 rounded-lg p-3.5">
                  <span className="text-xs font-medium text-zinc-700">Estimated ATS match</span>
                  <div className="font-mono-tabular text-sm flex items-center gap-2">
                    <span className="text-zinc-500">{tailorResult.matchScoreBefore}%</span>
                    <span className="text-zinc-400">→</span>
                    <span className="font-semibold text-[#15803D]">{tailorResult.matchScoreAfter}%</span>
                  </div>
                </div>

                {tailorResult.missingKeywords?.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-zinc-700 mb-1.5">Missing keywords</p>
                    <div className="flex flex-wrap gap-1.5">
                      {tailorResult.missingKeywords.map((kw, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-zinc-100 border border-zinc-200 text-zinc-700 rounded-md text-xs"
                        >
                          + {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {tailorResult.suggestedSummary && (
                  <div>
                    <p className="text-xs font-medium text-zinc-700 mb-1">Suggested summary</p>
                    <p className="text-xs text-zinc-600 bg-[#FAFAFA] border border-zinc-200 rounded-lg p-3 leading-relaxed">
                      {tailorResult.suggestedSummary}
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={applyTailorSuggestions}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#15803D] hover:bg-[#166534] text-white rounded-lg transition-colors"
                  >
                    <Sparkles className="size-3.5" /> Apply all suggestions
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PDF Download Helper Modal to Ensure Clickable Links */}
      {showDownloadTip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 no-print">
          <div className="bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] max-w-md w-full p-6 border border-zinc-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-9 rounded-lg bg-[#F4F4F5] border border-zinc-200 text-zinc-700 flex items-center justify-center shrink-0">
                <FileText className="size-4" />
              </div>
              <div>
                <h3 className="font-medium text-zinc-900 text-base">Save as PDF with active links</h3>
                <p className="text-xs text-zinc-500">Keep all hyperlinks clickable in your downloaded resume</p>
              </div>
            </div>

            <div className="bg-[#FAFAFA] border border-zinc-200 rounded-lg p-3.5 mb-5 text-xs text-zinc-700 leading-relaxed">
              <p className="font-medium mb-1 text-zinc-900">
                Print destination setting
              </p>
              <p>
                In the Print destination dropdown, select <strong className="text-zinc-900 font-medium">&quot;Save as PDF&quot;</strong> (built-in browser option).
              </p>
              <p className="mt-1 text-zinc-500 text-[11px]">
                Avoid &quot;Microsoft Print to PDF&quot;, which strips clickable hyperlinks.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowDownloadTip(false)}
                className="px-4 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmPrint}
                className="px-4 py-2 text-xs font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors flex items-center gap-1.5"
              >
                <DownloadIcon className="size-3.5" /> Continue to print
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
