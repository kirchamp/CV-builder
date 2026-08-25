import { useState, useEffect } from 'react';
import type { ResumeData, ThemeConfig } from './types/resume';
import { loadFromLocalStorage, saveToLocalStorage } from './utils/storage';
import { Navbar } from './components/Navbar';
import { PersonalEditor } from './components/editor/PersonalEditor';
import { SummaryEditor } from './components/editor/SummaryEditor';
import { ExperienceEditor } from './components/editor/ExperienceEditor';
import { EducationEditor } from './components/editor/EducationEditor';
import { SkillsEditor } from './components/editor/SkillsEditor';
import { ProjectsEditor } from './components/editor/ProjectsEditor';
import { CertificationsEditor } from './components/editor/CertificationsEditor';
import { CustomSectionEditor } from './components/editor/CustomSectionEditor';
import { DesignCustomizer } from './components/editor/DesignCustomizer';
import { ResumePreview } from './components/preview/ResumePreview';
import { AtsScoreModal } from './components/ats/AtsScoreModal';
import { OcrUploaderModal } from './components/editor/OcrUploaderModal';
import {
  User,
  AlignLeft,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Layers,
  Palette,
  CheckCircle2,
} from 'lucide-react';

export function App() {
  const initialData = loadFromLocalStorage();
  const [resumeData, setResumeData] = useState<ResumeData>(initialData.data);
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(initialData.theme);
  const [activeTab, setActiveTab] = useState<string>('personal');
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const [lastSaved, setLastSaved] = useState<string>('Saved');
  const [isAtsModalOpen, setIsAtsModalOpen] = useState(false);
  const [isOcrModalOpen, setIsOcrModalOpen] = useState(false);

  // Auto-save on data or theme change
  useEffect(() => {
    saveToLocalStorage(resumeData, themeConfig);
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLastSaved(`Saved at ${time}`);
  }, [resumeData, themeConfig]);

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'summary', label: 'Summary', icon: AlignLeft },
    { id: 'experience', label: 'Experience', icon: Briefcase, count: resumeData.experiences.length },
    { id: 'education', label: 'Education', icon: GraduationCap, count: resumeData.educations.length },
    { id: 'skills', label: 'Skills', icon: Wrench, count: resumeData.skills.length },
    { id: 'projects', label: 'Projects', icon: FolderGit2, count: resumeData.projects.length },
    { id: 'certifications', label: 'Certificates', icon: Award, count: resumeData.certifications.length },
    { id: 'custom', label: 'Custom', icon: Layers, count: resumeData.customSections.length },
    { id: 'design', label: 'Design & Templates', icon: Palette, highlight: true },
  ];

  const renderActiveEditor = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <PersonalEditor
            personalInfo={resumeData.personalInfo}
            onChange={(personalInfo) => setResumeData({ ...resumeData, personalInfo })}
            showPhoto={themeConfig.showPhoto}
            onTogglePhoto={(showPhoto) => setThemeConfig({ ...themeConfig, showPhoto })}
          />
        );
      case 'summary':
        return (
          <SummaryEditor
            summary={resumeData.personalInfo.summary}
            onChange={(summary) =>
              setResumeData({
                ...resumeData,
                personalInfo: { ...resumeData.personalInfo, summary },
              })
            }
          />
        );
      case 'experience':
        return (
          <ExperienceEditor
            experiences={resumeData.experiences}
            onChange={(experiences) => setResumeData({ ...resumeData, experiences })}
          />
        );
      case 'education':
        return (
          <EducationEditor
            educations={resumeData.educations}
            onChange={(educations) => setResumeData({ ...resumeData, educations })}
          />
        );
      case 'skills':
        return (
          <SkillsEditor
            skills={resumeData.skills}
            onChange={(skills) => setResumeData({ ...resumeData, skills })}
          />
        );
      case 'projects':
        return (
          <ProjectsEditor
            projects={resumeData.projects}
            onChange={(projects) => setResumeData({ ...resumeData, projects })}
          />
        );
      case 'certifications':
        return (
          <CertificationsEditor
            certifications={resumeData.certifications}
            onChange={(certifications) => setResumeData({ ...resumeData, certifications })}
          />
        );
      case 'custom':
        return (
          <CustomSectionEditor
            customSections={resumeData.customSections}
            onChange={(customSections) => setResumeData({ ...resumeData, customSections })}
          />
        );
      case 'design':
        return (
          <DesignCustomizer
            theme={themeConfig}
            onChange={(themeConfig) => setThemeConfig(themeConfig)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top Navigation Bar */}
      <Navbar
        data={resumeData}
        theme={themeConfig}
        onUpdateData={setResumeData}
        onUpdateTheme={setThemeConfig}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        mobileView={mobileView}
        onToggleMobileView={setMobileView}
        onOpenAtsModal={() => setIsAtsModalOpen(true)}
        onOpenOcrModal={() => setIsOcrModalOpen(true)}
      />

      {/* Main Workspace (Split View) */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: Editor Pane */}
        <aside
          className={`w-full md:w-[480px] lg:w-[540px] xl:w-[580px] bg-slate-900 border-r border-slate-800 flex flex-col h-full shrink-0 editor-pane ${
            mobileView === 'preview' ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Section Navigation Pills */}
          <div className="px-3 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto shrink-0 scrollbar-none">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30 font-semibold'
                      : tab.highlight
                      ? 'bg-slate-800 text-blue-300 hover:bg-slate-700/80 border border-blue-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
                  }`}
                >
                  <Icon size={14} className={isActive ? 'text-white' : 'text-slate-400'} />
                  <span>{tab.label}</span>
                  {typeof tab.count === 'number' && tab.count > 0 && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Form Content Area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
            {renderActiveEditor()}
          </div>

          {/* Auto-save status footer */}
          <footer className="h-9 px-4 bg-slate-950/70 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 size={12} />
              <span>{lastSaved}</span>
            </div>
            <div className="flex items-center gap-3">
              <span>{resumeData.personalInfo.fullName || 'Untitled Resume'}</span>
              <span className="text-slate-600">•</span>
              <span className="capitalize">{themeConfig.template} style</span>
            </div>
          </footer>
        </aside>

        {/* Right Side: Live Resume Canvas Preview */}
        <main
          className={`flex-1 h-full overflow-hidden ${
            mobileView === 'editor' ? 'hidden md:flex' : 'flex'
          }`}
        >
          <ResumePreview data={resumeData} theme={themeConfig} />
        </main>
      </div>

      {/* 1000-Point ATS Scanner & Optimizer Modal */}
      <AtsScoreModal
        data={resumeData}
        isOpen={isAtsModalOpen}
        onClose={() => setIsAtsModalOpen(false)}
      />

      {/* OCR & Smart Importer Modal */}
      <OcrUploaderModal
        isOpen={isOcrModalOpen}
        onClose={() => setIsOcrModalOpen(false)}
        onImportResume={(parsed) => setResumeData(parsed)}
      />
    </div>
  );
}

export default App;
