import React, { useState } from 'react';
import type { ResumeData } from '../../types/resume';
import { calculateAts1000Score } from '../../utils/atsScorer';
import { X, CheckCircle2, AlertTriangle, Sparkles, Target, Zap, ShieldCheck, Award } from 'lucide-react';

interface AtsScoreModalProps {
  data: ResumeData;
  isOpen: boolean;
  onClose: () => void;
  onApplySampleKeywords?: (keywords: string[]) => void;
}

export const AtsScoreModal: React.FC<AtsScoreModalProps> = ({
  data,
  isOpen,
  onClose,
}) => {
  const [jobDescription, setJobDescription] = useState('');
  const result = calculateAts1000Score(data, jobDescription);

  if (!isOpen) return null;

  const getScoreColor = (score: number) => {
    if (score >= 900) return 'text-emerald-400 border-emerald-500 bg-emerald-950/40';
    if (score >= 800) return 'text-blue-400 border-blue-500 bg-blue-950/40';
    if (score >= 700) return 'text-amber-400 border-amber-500 bg-amber-950/40';
    return 'text-rose-400 border-rose-500 bg-rose-950/40';
  };

  const getPillarColor = (score: number) => {
    if (score >= 170) return 'bg-emerald-500 text-emerald-400';
    if (score >= 130) return 'bg-blue-500 text-blue-400';
    return 'bg-amber-500 text-amber-400';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <ShieldCheck size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white font-jakarta">
                  1000-Point ATS Resume Scanner & Optimizer
                </h2>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-semibold px-2 py-0.5 rounded border border-emerald-500/30">
                  ATS Verified
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Industry benchmarked against top Applicant Tracking Systems (Workday, Greenhouse, Lever, Taleo)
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
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Top Score Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-slate-950/60 border border-slate-800 rounded-xl p-5">
            {/* Total Score Dial */}
            <div className="flex flex-col items-center justify-center text-center">
              <div
                className={`w-28 h-28 rounded-full border-4 flex flex-col items-center justify-center shadow-lg transition-all ${getScoreColor(
                  result.totalScore
                )}`}
              >
                <span className="text-3xl font-black tracking-tight">{result.totalScore}</span>
                <span className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                  / 1000 PTS
                </span>
              </div>
              <div className="mt-2 text-xs font-bold text-slate-300">
                Grade: <span className="text-blue-400 font-extrabold">{result.grade}</span> ({result.percentage}%)
              </div>
            </div>

            {/* Assessment & Metrics Breakdown */}
            <div className="md:col-span-2 space-y-3">
              <div className="text-xs font-medium text-slate-200 leading-relaxed bg-slate-900/90 border border-slate-800 p-3 rounded-lg">
                💡 <span className="font-semibold">{result.summary}</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div className="bg-slate-900/60 border border-slate-800 p-2.5 rounded-lg">
                  <div className="text-[11px] text-slate-400">Quantified Metrics</div>
                  <div className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                    <Zap size={13} className="text-amber-400" />
                    <span>{result.metricCount} Found</span>
                  </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-2.5 rounded-lg">
                  <div className="text-[11px] text-slate-400">Power Action Verbs</div>
                  <div className="text-sm font-bold text-white flex items-center gap-1 mt-0.5">
                    <Sparkles size={13} className="text-blue-400" />
                    <span>{result.powerVerbCount} Used</span>
                  </div>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-2.5 rounded-lg col-span-2 sm:col-span-1">
                  <div className="text-[11px] text-slate-400">Target Keyword Match</div>
                  <div className="text-sm font-bold text-emerald-400 flex items-center gap-1 mt-0.5">
                    <Award size={13} />
                    <span>{result.matchedKeywords.length} Matched</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Core Pillars Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Target size={14} className="text-blue-400" />
              <span>5 Core ATS Evaluation Pillars (200 Pts Each)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {Object.values(result.pillars).map((pillar) => (
                <div
                  key={pillar.name}
                  className="bg-slate-950/50 border border-slate-800 rounded-xl p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{pillar.name}</span>
                    <span className="text-xs font-mono font-bold text-slate-300">
                      {pillar.score} / {pillar.maxScore}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        getPillarColor(pillar.score).split(' ')[0]
                      }`}
                      style={{ width: `${(pillar.score / pillar.maxScore) * 100}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-400 leading-snug">{pillar.description}</p>

                  {pillar.tips.length > 0 && (
                    <div className="space-y-1 pt-1 border-t border-slate-800/60">
                      {pillar.tips.slice(0, 2).map((tip, idx) => (
                        <div key={idx} className="text-[11px] text-amber-300/90 flex items-start gap-1">
                          <AlertTriangle size={11} className="shrink-0 mt-0.5 text-amber-400" />
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Target Job Description Matcher */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target size={15} className="text-blue-400" />
                <span className="text-xs font-bold text-white">Target Job Description Matcher</span>
              </div>
              <span className="text-[11px] text-slate-400">Paste job post text below for instant gap analysis</span>
            </div>

            <textarea
              rows={3}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job description requirements, qualifications, or key responsibilities here..."
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />

            {/* Matched vs Missing Keywords */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div>
                <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1 mb-1.5">
                  <CheckCircle2 size={12} /> Matched Resume Keywords ({result.matchedKeywords.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {result.matchedKeywords.length > 0 ? (
                    result.matchedKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="bg-emerald-950/60 text-emerald-300 border border-emerald-800/60 text-[11px] px-2 py-0.5 rounded font-mono"
                      >
                        ✓ {kw}
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] text-slate-500 italic">No keyword matches detected yet.</span>
                  )}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1 mb-1.5">
                  <AlertTriangle size={12} /> Recommended Missing Keywords ({result.missingKeywords.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {result.missingKeywords.length > 0 ? (
                    result.missingKeywords.map((kw) => (
                      <span
                        key={kw}
                        className="bg-amber-950/40 text-amber-300 border border-amber-800/50 text-[11px] px-2 py-0.5 rounded font-mono"
                      >
                        + {kw}
                      </span>
                    ))
                  ) : (
                    <span className="text-[11px] text-slate-500 italic">All major keywords covered!</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400">
            Current Score: <strong className="text-white">{result.totalScore}</strong> / 1000
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold transition cursor-pointer"
          >
            Done & Optimize
          </button>
        </div>
      </div>
    </div>
  );
};
