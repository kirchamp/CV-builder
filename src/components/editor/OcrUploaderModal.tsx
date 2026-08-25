import React, { useState } from 'react';
import type { ResumeData } from '../../types/resume';
import { extractTextFromFile, parseResumeRawText } from '../../utils/ocrParser';
import { X, Upload, FileText, Sparkles, Check } from 'lucide-react';

interface OcrUploaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportResume: (parsedData: ResumeData) => void;
}

export const OcrUploaderModal: React.FC<OcrUploaderModalProps> = ({
  isOpen,
  onClose,
  onImportResume,
}) => {
  const [rawText, setRawText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedPreview, setParsedPreview] = useState<ResumeData | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    try {
      const text = await extractTextFromFile(file);
      setRawText(text);
      const parsed = parseResumeRawText(text);
      setParsedPreview(parsed);
    } catch (err) {
      alert('Failed to read file. Please try pasting raw text directly.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleParseText = () => {
    if (!rawText.trim()) return;
    setIsProcessing(true);
    const parsed = parseResumeRawText(rawText);
    setParsedPreview(parsed);
    setIsProcessing(false);
  };

  const handleApply = () => {
    if (parsedPreview) {
      onImportResume(parsedPreview);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <FileText size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white font-jakarta">
                Resume OCR & Smart Importer
              </h2>
              <p className="text-xs text-slate-400">
                Upload or paste your existing resume to extract and auto-populate all sections
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* File Dropzone */}
          <div className="border-2 border-dashed border-slate-700 hover:border-blue-500/60 rounded-xl p-5 text-center bg-slate-950/50 transition relative group">
            <input
              type="file"
              accept=".txt,.pdf,.docx,.doc,.json"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <div className="flex flex-col items-center justify-center gap-1.5 pointer-events-none">
              <Upload size={22} className="text-blue-400 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-semibold text-slate-200">
                Drop your existing resume file here or click to browse
              </div>
              <p className="text-[11px] text-slate-500">Supports .TXT, .MD, .JSON, and text extracts</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Or Paste Resume Text</span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          {/* Raw Text Input */}
          <div>
            <textarea
              rows={5}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste your raw resume text here (e.g. John Doe, Senior Engineer, alex@email.com, Experience, Education, Skills...)"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
            />
            <button
              onClick={handleParseText}
              disabled={!rawText.trim() || isProcessing}
              className="mt-2 w-full py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white rounded-lg text-xs font-semibold border border-slate-700 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles size={13} className="text-indigo-400" />
              <span>{isProcessing ? 'Analyzing Content...' : 'Run Smart Resume Extraction'}</span>
            </button>
          </div>

          {/* Parsed Preview Summary */}
          {parsedPreview && (
            <div className="bg-slate-950/80 border border-emerald-900/60 rounded-xl p-4 space-y-2.5 animate-in fade-in">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <Check size={14} />
                <span>Extracted Entities Successfully</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-slate-300">
                <div>
                  <span className="text-[11px] text-slate-500 block">Candidate Name:</span>
                  <span className="font-semibold text-white">{parsedPreview.personalInfo.fullName || 'Not Found'}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">Email:</span>
                  <span className="font-semibold text-white">{parsedPreview.personalInfo.email || 'Not Found'}</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">Skills Extracted:</span>
                  <span className="font-semibold text-white">{parsedPreview.skills.length} skills</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">Roles Detected:</span>
                  <span className="font-semibold text-white">{parsedPreview.experiences.length} roles</span>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 block">Education:</span>
                  <span className="font-semibold text-white">{parsedPreview.educations.length} records</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between shrink-0">
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            disabled={!parsedPreview}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-lg text-xs font-bold transition cursor-pointer"
          >
            Import Into Editor
          </button>
        </div>
      </div>
    </div>
  );
};
