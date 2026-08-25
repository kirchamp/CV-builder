import React, { useState } from 'react';
import type { ResumeData, ThemeConfig } from '../../types/resume';
import { ModernTemplate } from './templates/ModernTemplate';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { TechTemplate } from './templates/TechTemplate';
import { CreativeTemplate } from './templates/CreativeTemplate';
import { ZoomIn, ZoomOut, RotateCcw, Download, Printer, Eye } from 'lucide-react';
import { downloadPdfFromElement, triggerPrintDialog } from '../../utils/exportPdf';

interface ResumePreviewProps {
  data: ResumeData;
  theme: ThemeConfig;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, theme }) => {
  const [zoomLevel, setZoomLevel] = useState<number>(0.9);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const renderTemplate = () => {
    switch (theme.template) {
      case 'classic':
        return <ClassicTemplate data={data} theme={theme} />;
      case 'tech':
        return <TechTemplate data={data} theme={theme} />;
      case 'creative':
        return <CreativeTemplate data={data} theme={theme} />;
      case 'modern':
      default:
        return <ModernTemplate data={data} theme={theme} />;
    }
  };

  const handleDownloadPdf = async () => {
    setIsExporting(true);
    const fileName = `${(data.personalInfo.fullName || 'Resume').replace(/\s+/g, '_')}_CV`;
    await downloadPdfFromElement('resume-preview-sheet', fileName);
    setIsExporting(false);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-950 overflow-hidden h-full">
      {/* Top Preview Action Controls Bar */}
      <div className="no-print h-14 bg-slate-900/90 border-b border-slate-800 px-4 flex items-center justify-between z-10 backdrop-blur-sm shrink-0">
        <div className="flex items-center gap-2 text-slate-300 text-xs font-medium">
          <Eye size={16} className="text-blue-400" />
          <span className="hidden sm:inline">Live Canvas Preview</span>
          <span className="bg-slate-800 text-slate-400 px-2 py-0.5 rounded text-[11px] uppercase tracking-wider">
            {theme.template} • A4 Sheet
          </span>
        </div>

        {/* Zoom & Export Actions */}
        <div className="flex items-center gap-2">
          {/* Zoom controls */}
          <div className="flex items-center bg-slate-800/80 rounded-lg p-0.5 border border-slate-700/60">
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.4, z - 0.1))}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700/60 rounded transition cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut size={14} />
            </button>
            <span className="text-[11px] font-mono px-2 text-slate-300 min-w-[42px] text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(1.4, z + 0.1))}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700/60 rounded transition cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn size={14} />
            </button>
            <button
              onClick={() => setZoomLevel(0.9)}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-700/60 rounded transition cursor-pointer"
              title="Reset Zoom"
            >
              <RotateCcw size={13} />
            </button>
          </div>

          {/* Quick Print Button */}
          <button
            onClick={triggerPrintDialog}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium border border-slate-700 transition shadow-sm cursor-pointer"
            title="Browser Print / Save as PDF (Crisp Vector Output)"
          >
            <Printer size={14} />
            <span className="hidden md:inline">Print / Vector PDF</span>
          </button>

          {/* Download Direct PDF */}
          <button
            onClick={handleDownloadPdf}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg text-xs font-semibold transition shadow-md shadow-blue-600/20 cursor-pointer"
          >
            <Download size={14} />
            <span>{isExporting ? 'Generating...' : 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Sheet Canvas Viewport */}
      <div className="flex-1 overflow-auto p-4 md:p-8 flex justify-center items-start preview-wrapper">
        <div
          style={{
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="my-2 shadow-2xl rounded-sm"
        >
          <div
            id="resume-preview-sheet"
            className="resume-page-sheet overflow-hidden"
          >
            {renderTemplate()}
          </div>
        </div>
      </div>
    </div>
  );
};
