import React, { useRef } from 'react';
import type { ResumeData, ThemeConfig } from '../types/resume';
import {
  FileText,
  Download,
  Printer,
  Upload,
  RotateCcw,
  Sparkles,
  FileJson,
  Palette,
  FileCode,
  ScanText,
  Sparkle,
} from 'lucide-react';
import { sampleResumeData, emptyResumeData } from '../data/sampleResume';
import { exportToJsonFile, importFromJsonFile } from '../utils/storage';
import { triggerPrintDialog, downloadPdfFromElement } from '../utils/exportPdf';
import { exportToDocx } from '../utils/exportDocx';

interface NavbarProps {
  data: ResumeData;
  theme: ThemeConfig;
  onUpdateData: (data: ResumeData) => void;
  onUpdateTheme: (theme: ThemeConfig) => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  mobileView: 'editor' | 'preview';
  onToggleMobileView: (view: 'editor' | 'preview') => void;
  onOpenAtsModal: () => void;
  onOpenOcrModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  data,
  theme,
  onUpdateData,
  onUpdateTheme,
  activeTab,
  onSelectTab,
  mobileView,
  onToggleMobileView,
  onOpenAtsModal,
  onOpenOcrModal,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLoadSample = () => {
    if (window.confirm('Load sample resume data? This will overwrite existing fields.')) {
      onUpdateData(sampleResumeData);
    }
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the entire resume?')) {
      onUpdateData(emptyResumeData);
    }
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const imported = await importFromJsonFile(file);
      onUpdateData(imported.data);
      if (imported.theme) {
        onUpdateTheme(imported.theme);
      }
      alert('Resume data successfully imported!');
    } catch (err) {
      alert('Failed to import JSON file. Please make sure the format is valid.');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <header className="no-print h-16 bg-slate-900 border-b border-slate-800 px-4 md:px-6 flex items-center justify-between z-20 shrink-0">
      {/* Brand & Clean Logo */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
            <FileText size={19} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-white font-jakarta">ProCV</span>
              <span className="bg-blue-500/10 text-blue-400 text-[10px] font-semibold px-1.5 py-0.5 rounded border border-blue-500/20">
                Builder
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block">Professional Resume Creator</p>
          </div>
        </div>

        {/* Clean ATS Optimizer Trigger Button */}
        <button
          onClick={onOpenAtsModal}
          className="ml-2 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700/90 text-blue-300 border border-blue-500/30 transition shadow-sm cursor-pointer"
          title="Open ATS Keyword Matcher & Optimization Insights"
        >
          <Sparkle size={13} className="text-blue-400" />
          <span>ATS Optimizer</span>
        </button>

        {/* Quick Design Switcher Button */}
        <button
          onClick={() => onSelectTab('design')}
          className={`hidden xl:flex ml-1 px-2.5 py-1.5 rounded-lg text-xs font-medium items-center gap-1.5 border transition cursor-pointer ${
            activeTab === 'design'
              ? 'bg-blue-600/20 border-blue-500 text-blue-300'
              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
          }`}
        >
          <Palette size={13} className="text-blue-400" />
          <span>Templates</span>
        </button>
      </div>

      {/* Action Buttons Toolbar */}
      <div className="flex items-center gap-2">
        {/* OCR / Smart Import Button */}
        <button
          onClick={onOpenOcrModal}
          className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-800/80 hover:bg-slate-800 text-indigo-300 hover:text-indigo-200 rounded-lg text-xs font-medium border border-indigo-500/30 transition cursor-pointer"
          title="Import and parse existing resume with OCR"
        >
          <ScanText size={13} />
          <span>Import Resume</span>
        </button>

        {/* Sample Data Loader */}
        <button
          onClick={handleLoadSample}
          className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-medium border border-slate-700/60 transition cursor-pointer"
          title="Load pre-filled example resume"
        >
          <Sparkles size={13} className="text-amber-400" />
          <span>Sample</span>
        </button>

        {/* Clear Data */}
        <button
          onClick={handleClear}
          className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-red-300 rounded-lg text-xs font-medium border border-slate-700/60 transition cursor-pointer"
          title="Reset to blank resume"
        >
          <RotateCcw size={13} />
          <span>Clear</span>
        </button>

        {/* JSON Export */}
        <button
          onClick={() => exportToJsonFile(data, theme)}
          className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-800/80 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-medium border border-slate-700/60 transition cursor-pointer"
          title="Save resume data as JSON backup"
        >
          <FileJson size={13} className="text-emerald-400" />
          <span>JSON</span>
        </button>

        {/* JSON Import Hidden Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleImportJson}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-800/80 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-medium border border-slate-700/60 transition cursor-pointer"
          title="Restore resume from JSON file"
        >
          <Upload size={13} className="text-blue-400" />
          <span>Import</span>
        </button>

        {/* Native Microsoft Word DOCX Export */}
        <button
          onClick={() => exportToDocx(data, theme)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-blue-300 hover:text-blue-200 rounded-lg text-xs font-medium border border-blue-500/30 transition shadow-sm cursor-pointer"
          title="Download ATS-compliant Microsoft Word .DOCX"
        >
          <FileCode size={14} className="text-blue-400" />
          <span className="hidden sm:inline">DOCX</span>
        </button>

        {/* Print / Vector PDF Button */}
        <button
          onClick={triggerPrintDialog}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium border border-slate-700 transition cursor-pointer"
          title="Print vector PDF with clickable hyperlinks"
        >
          <Printer size={14} />
          <span className="hidden md:inline">Print</span>
        </button>

        {/* Direct PDF Download */}
        <button
          onClick={() => {
            const fileName = `${(data.personalInfo.fullName || 'Resume').replace(/\s+/g, '_')}_CV`;
            downloadPdfFromElement('resume-preview-sheet', fileName);
          }}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition shadow-lg shadow-blue-600/30 cursor-pointer"
        >
          <Download size={14} />
          <span>PDF</span>
        </button>

        {/* Mobile View Toggle */}
        <div className="flex md:hidden bg-slate-800 rounded-lg p-0.5 border border-slate-700 ml-1">
          <button
            onClick={() => onToggleMobileView('editor')}
            className={`px-2.5 py-1 text-xs rounded font-medium transition cursor-pointer ${
              mobileView === 'editor' ? 'bg-blue-600 text-white' : 'text-slate-400'
            }`}
          >
            Editor
          </button>
          <button
            onClick={() => onToggleMobileView('preview')}
            className={`px-2.5 py-1 text-xs rounded font-medium transition cursor-pointer ${
              mobileView === 'preview' ? 'bg-blue-600 text-white' : 'text-slate-400'
            }`}
          >
            Canvas
          </button>
        </div>
      </div>
    </header>
  );
};
