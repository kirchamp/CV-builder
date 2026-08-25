import React from 'react';
import type { Experience } from '../../types/resume';
import { Briefcase, Plus, Trash2 } from 'lucide-react';

interface ExperienceEditorProps {
  experiences: Experience[];
  onChange: (experiences: Experience[]) => void;
}

export const ExperienceEditor: React.FC<ExperienceEditorProps> = ({ experiences, onChange }) => {
  const addExperience = () => {
    const newExp: Experience = {
      id: `exp-${Date.now()}`,
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      highlights: [''],
    };
    onChange([...experiences, newExp]);
  };

  const updateExperience = (index: number, updated: Experience) => {
    const next = [...experiences];
    next[index] = updated;
    onChange(next);
  };

  const removeExperience = (id: string) => {
    onChange(experiences.filter((e) => e.id !== id));
  };

  const addHighlight = (expIndex: number) => {
    const exp = experiences[expIndex];
    updateExperience(expIndex, {
      ...exp,
      highlights: [...exp.highlights, ''],
    });
  };

  const updateHighlight = (expIndex: number, hIndex: number, text: string) => {
    const exp = experiences[expIndex];
    const newHighlights = [...exp.highlights];
    newHighlights[hIndex] = text;
    updateExperience(expIndex, {
      ...exp,
      highlights: newHighlights,
    });
  };

  const removeHighlight = (expIndex: number, hIndex: number) => {
    const exp = experiences[expIndex];
    updateExperience(expIndex, {
      ...exp,
      highlights: exp.highlights.filter((_, i) => i !== hIndex),
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <Briefcase size={16} className="text-blue-400" />
          Work Experience ({experiences.length})
        </h3>
        <button
          type="button"
          onClick={addExperience}
          className="flex items-center gap-1 text-xs bg-blue-600 hover:bg-blue-500 text-white font-medium px-2.5 py-1 rounded-md transition"
        >
          <Plus size={14} /> Add Role
        </button>
      </div>

      {experiences.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-700 rounded-lg text-slate-400 text-xs">
          No experience records added yet. Click "Add Role" to get started.
        </div>
      ) : (
        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className="bg-slate-800/60 border border-slate-700/80 rounded-lg p-3.5 space-y-3 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">
                  #{index + 1} {exp.position || 'Untitled Position'} {exp.company ? `@ ${exp.company}` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  className="text-slate-400 hover:text-red-400 p-1 rounded transition"
                  title="Delete role"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Job Title / Role</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => updateExperience(index, { ...exp, position: e.target.value })}
                    placeholder="e.g. Lead Software Engineer"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Company / Organization</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(index, { ...exp, company: e.target.value })}
                    placeholder="e.g. Tech Corp"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Location</label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => updateExperience(index, { ...exp, location: e.target.value })}
                    placeholder="e.g. San Francisco, CA (or Remote)"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Start Date</label>
                    <input
                      type="text"
                      value={exp.startDate}
                      onChange={(e) => updateExperience(index, { ...exp, startDate: e.target.value })}
                      placeholder="e.g. 2021-03 or Mar 2021"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">End Date</label>
                    <input
                      type="text"
                      disabled={exp.isCurrent}
                      value={exp.isCurrent ? 'Present' : exp.endDate}
                      onChange={(e) => updateExperience(index, { ...exp, endDate: e.target.value })}
                      placeholder="e.g. 2023-08"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 disabled:opacity-40"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <label className="flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={exp.isCurrent}
                    onChange={(e) =>
                      updateExperience(index, {
                        ...exp,
                        isCurrent: e.target.checked,
                        endDate: e.target.checked ? '' : exp.endDate,
                      })
                    }
                    className="rounded border-slate-700 bg-slate-900 text-blue-500 cursor-pointer"
                  />
                  <span>I currently work here</span>
                </label>
              </div>

              {/* Bullet Points / Achievements */}
              <div className="space-y-1.5 pt-2 border-t border-slate-700/40">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Key Responsibilities & Measurable Achievements:</span>
                  <button
                    type="button"
                    onClick={() => addHighlight(index)}
                    className="text-blue-400 hover:text-blue-300 flex items-center gap-0.5"
                  >
                    <Plus size={12} /> Add Bullet
                  </button>
                </div>
                {exp.highlights.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-1.5">
                    <span className="text-slate-500 mt-1.5 text-xs">•</span>
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => updateHighlight(index, bIdx, e.target.value)}
                      placeholder="e.g. Boosted application speed by 35% through Redis caching..."
                      className="flex-1 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeHighlight(index, bIdx)}
                      className="text-slate-500 hover:text-red-400 p-1"
                      title="Remove bullet"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
