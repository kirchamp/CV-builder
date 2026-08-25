import React, { useState } from 'react';
import type { Skill } from '../../types/resume';
import { Wrench, Plus, Trash2, Tag } from 'lucide-react';

interface SkillsEditorProps {
  skills: Skill[];
  onChange: (skills: Skill[]) => void;
}

export const SkillsEditor: React.FC<SkillsEditorProps> = ({ skills, onChange }) => {
  const [skillName, setSkillName] = useState('');
  const [category, setCategory] = useState<Skill['category']>('Technical');
  const [level, setLevel] = useState<Skill['level']>('Advanced');

  const addSkill = (nameToAdd?: string) => {
    const finalName = (nameToAdd || skillName).trim();
    if (!finalName) return;

    // Check duplicate
    if (skills.some((s) => s.name.toLowerCase() === finalName.toLowerCase())) {
      return;
    }

    const newSkill: Skill = {
      id: `sk-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: finalName,
      category: category,
      level: level,
    };
    onChange([...skills, newSkill]);
    setSkillName('');
  };

  const removeSkill = (id: string) => {
    onChange(skills.filter((s) => s.id !== id));
  };

  const commonPresets = [
    'TypeScript', 'React', 'Next.js', 'Node.js', 'Python', 'Docker',
    'AWS', 'PostgreSQL', 'Tailwind CSS', 'GraphQL', 'Git', 'Agile Leadership'
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <Wrench size={16} className="text-blue-400" />
          Skills & Proficiencies ({skills.length})
        </h3>
      </div>

      {/* Add New Skill Input Row */}
      <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 space-y-2.5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          <div className="md:col-span-1">
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Skill Name</label>
            <input
              type="text"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addSkill();
                }
              }}
              placeholder="e.g. React.js, Python, Leadership"
              className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Skill['category'])}
              className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="Technical">Technical</option>
              <option value="Tools & Frameworks">Tools & Frameworks</option>
              <option value="Soft Skills">Soft Skills</option>
              <option value="Languages">Languages</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-medium text-slate-400 mb-1">Proficiency Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as Skill['level'])}
              className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="Expert">Expert</option>
              <option value="Advanced">Advanced</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Beginner">Beginner</option>
              <option value="">None / Hidden</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={() => addSkill()}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-1.5 rounded flex items-center justify-center gap-1 transition shadow-sm"
        >
          <Plus size={14} /> Add Skill Tag
        </button>
      </div>

      {/* Suggested Quick Add Chips */}
      <div>
        <span className="text-[11px] text-slate-400 block mb-1.5">⚡ Popular Quick Add:</span>
        <div className="flex flex-wrap gap-1.5">
          {commonPresets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => addSkill(preset)}
              className="text-[11px] px-2 py-0.5 bg-slate-800 hover:bg-slate-700 border border-slate-700/80 rounded text-slate-300 transition"
            >
              + {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Existing Skills List / Chips */}
      <div className="pt-2">
        <label className="block text-xs font-medium text-slate-300 mb-2">Configured Skills:</label>
        {skills.length === 0 ? (
          <p className="text-xs text-slate-500 italic">No skills added yet.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs bg-slate-800 border border-slate-700 text-slate-200"
              >
                <Tag size={10} className="text-blue-400" />
                <span className="font-medium">{skill.name}</span>
                {skill.level && (
                  <span className="text-[10px] text-slate-400">({skill.level})</span>
                )}
                <button
                  type="button"
                  onClick={() => removeSkill(skill.id)}
                  className="text-slate-400 hover:text-red-400 ml-1"
                  title="Remove skill"
                >
                  <Trash2 size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
