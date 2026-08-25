import React from 'react';
import type { ThemeConfig, TemplateId, FontFamily, DensitySpacing } from '../../types/resume';
import { Palette, Type, Layout, Check, Sparkles } from 'lucide-react';

interface DesignCustomizerProps {
  theme: ThemeConfig;
  onChange: (theme: ThemeConfig) => void;
}

export const DesignCustomizer: React.FC<DesignCustomizerProps> = ({ theme, onChange }) => {
  const colorPresets = [
    { name: 'Sapphire Blue', value: '#2563eb' },
    { name: 'Emerald Green', value: '#059669' },
    { name: 'Royal Violet', value: '#7c3aed' },
    { name: 'Teal Cyan', value: '#0d9488' },
    { name: 'Crimson Ruby', value: '#dc2626' },
    { name: 'Amber Gold', value: '#d97706' },
    { name: 'Slate Graphite', value: '#334155' },
    { name: 'Midnight Charcoal', value: '#0f172a' },
  ];

  const templates: { id: TemplateId; name: string; desc: string; tag: string }[] = [
    {
      id: 'modern',
      name: 'Modern Clean',
      desc: 'Top accented header with balanced two-column sections and crisp badges.',
      tag: 'Most Popular',
    },
    {
      id: 'classic',
      name: 'Executive Classic',
      desc: 'Traditional serif formatting optimized for executive roles and ATS parsers.',
      tag: 'ATS Optimized',
    },
    {
      id: 'tech',
      name: 'Tech Minimalist',
      desc: 'Monospace touches, dedicated technical taxonomy, and live repo links.',
      tag: 'Developer Pick',
    },
    {
      id: 'creative',
      name: 'Creative Sidebar',
      desc: 'High-contrast split sidebar with vibrant accent background and avatar.',
      tag: 'Stand Out',
    },
  ];

  const fontOptions: { id: FontFamily; name: string; previewClass: string }[] = [
    { id: 'inter', name: 'Inter (Clean & Modern)', previewClass: 'font-inter' },
    { id: 'jakarta', name: 'Plus Jakarta Sans (Geometric)', previewClass: 'font-jakarta' },
    { id: 'roboto', name: 'Roboto (Standard Crisp)', previewClass: 'font-roboto' },
    { id: 'merriweather', name: 'Merriweather (Classic Serif)', previewClass: 'font-merriweather' },
    { id: 'mono', name: 'JetBrains Mono (Developer)', previewClass: 'font-mono' },
  ];

  const spacingOptions: { id: DensitySpacing; label: string; desc: string }[] = [
    { id: 'compact', label: 'Compact', desc: 'Fits more content on a single page' },
    { id: 'normal', label: 'Normal', desc: 'Optimal standard line height & margins' },
    { id: 'spacious', label: 'Spacious', desc: 'Generous whitespace for readability' },
  ];

  return (
    <div className="space-y-6">
      {/* Template Selection */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Layout size={16} className="text-blue-400" />
          <span>Resume Template Layout</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {templates.map((tpl) => {
            const isSelected = theme.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onChange({ ...theme, template: tpl.id })}
                className={`text-left p-3.5 rounded-xl border transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-blue-950/40 border-blue-500 ring-2 ring-blue-500/30'
                    : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-white">{tpl.name}</span>
                    <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded font-medium">
                      {tpl.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{tpl.desc}</p>
                </div>
                {isSelected && (
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-blue-400 mt-2">
                    <Check size={12} /> Selected Template
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accent Color Customizer */}
      <div className="space-y-3 pt-3 border-t border-slate-700/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Palette size={16} className="text-blue-400" />
            <span>Theme Accent Color</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
              style={{ backgroundColor: theme.primaryColor }}
            />
            <input
              type="text"
              value={theme.primaryColor}
              onChange={(e) => onChange({ ...theme, primaryColor: e.target.value })}
              className="w-20 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs font-mono text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {colorPresets.map((color) => {
            const isSelected = theme.primaryColor.toLowerCase() === color.value.toLowerCase();
            return (
              <button
                key={color.value}
                type="button"
                onClick={() => onChange({ ...theme, primaryColor: color.value })}
                title={color.name}
                className={`h-9 rounded-lg transition-transform flex items-center justify-center border ${
                  isSelected
                    ? 'ring-2 ring-white scale-105 border-white'
                    : 'border-transparent hover:scale-105 opacity-85 hover:opacity-100'
                }`}
                style={{ backgroundColor: color.value }}
              >
                {isSelected && <Check size={14} className="text-white drop-shadow" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Font Family Selector */}
      <div className="space-y-3 pt-3 border-t border-slate-700/60">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Type size={16} className="text-blue-400" />
          <span>Typography & Font Family</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {fontOptions.map((font) => {
            const isSelected = theme.font === font.id;
            return (
              <button
                key={font.id}
                type="button"
                onClick={() => onChange({ ...theme, font: font.id })}
                className={`text-left p-2.5 rounded-lg border text-xs transition ${
                  isSelected
                    ? 'bg-blue-950/40 border-blue-500 text-white ring-1 ring-blue-500/30'
                    : 'bg-slate-800/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className={`font-semibold ${font.previewClass}`}>{font.name}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">The quick brown fox jumps</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Density & Spacing */}
      <div className="space-y-3 pt-3 border-t border-slate-700/60">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Sparkles size={16} className="text-blue-400" />
          <span>Layout Density & Margins</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {spacingOptions.map((sp) => {
            const isSelected = theme.spacing === sp.id;
            return (
              <button
                key={sp.id}
                type="button"
                onClick={() => onChange({ ...theme, spacing: sp.id })}
                className={`text-center p-2 rounded-lg border text-xs transition ${
                  isSelected
                    ? 'bg-blue-950/40 border-blue-500 text-blue-300 ring-1 ring-blue-500/30 font-semibold'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div>{sp.label}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
