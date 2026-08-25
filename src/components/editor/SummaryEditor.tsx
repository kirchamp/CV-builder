import React from 'react';
import { AlignLeft, Sparkles } from 'lucide-react';

interface SummaryEditorProps {
  summary: string;
  onChange: (summary: string) => void;
}

export const SummaryEditor: React.FC<SummaryEditorProps> = ({ summary, onChange }) => {
  const templates = [
    "Results-driven Senior Engineer with 6+ years of experience designing and scaling web systems. Proven success improving application throughput by 40% and leading cross-functional teams.",
    "Detail-oriented Full-Stack Developer with expertise in React, TypeScript, Node.js, and cloud architectures. Passionate about building intuitive user interfaces and robust backend APIs.",
    "Accomplished Technical Lead with extensive background in architecting microservices, optimizing CI/CD workflows, and delivering resilient enterprise software products."
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <AlignLeft size={16} className="text-blue-400" />
          Professional Summary
        </h3>
        <span className="text-xs text-slate-400">
          {summary.length} characters
        </span>
      </div>

      <p className="text-xs text-slate-400">
        Write a concise, high-impact 2-4 sentence overview of your key expertise, accomplishments, and value proposition.
      </p>

      <textarea
        rows={4}
        value={summary}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter your professional summary here..."
        className="w-full bg-slate-800/80 border border-slate-700 rounded-lg p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 leading-relaxed transition"
      />

      {/* Suggested Inspiration snippets */}
      <div className="pt-2">
        <div className="text-[11px] font-medium text-slate-400 flex items-center gap-1 mb-1.5">
          <Sparkles size={12} className="text-amber-400" />
          <span>Quick Inspiration Templates (Click to apply)</span>
        </div>
        <div className="space-y-1.5">
          {templates.map((tpl, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onChange(tpl)}
              className="text-left w-full text-[11px] text-slate-300 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 hover:border-slate-600 rounded p-2 transition truncate block"
            >
              💡 {tpl}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
