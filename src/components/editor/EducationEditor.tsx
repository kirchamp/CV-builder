import React from 'react';
import type { Education } from '../../types/resume';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';

interface EducationEditorProps {
  educations: Education[];
  onChange: (educations: Education[]) => void;
}

export const EducationEditor: React.FC<EducationEditorProps> = ({ educations, onChange }) => {
  const addEducation = () => {
    const newEdu: Education = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      fieldOfStudy: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      gpa: '',
      honors: '',
    };
    onChange([...educations, newEdu]);
  };

  const updateEducation = (index: number, updated: Education) => {
    const next = [...educations];
    next[index] = updated;
    onChange(next);
  };

  const removeEducation = (id: string) => {
    onChange(educations.filter((e) => e.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <GraduationCap size={16} className="text-blue-400" />
          Education ({educations.length})
        </h3>
        <button
          type="button"
          onClick={addEducation}
          className="flex items-center gap-1 text-xs bg-blue-600 hover:bg-blue-500 text-white font-medium px-2.5 py-1 rounded-md transition"
        >
          <Plus size={14} /> Add Education
        </button>
      </div>

      {educations.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-700 rounded-lg text-slate-400 text-xs">
          No education history added. Click "Add Education" to add degree or school.
        </div>
      ) : (
        <div className="space-y-3.5">
          {educations.map((edu, index) => (
            <div
              key={edu.id}
              className="bg-slate-800/60 border border-slate-700/80 rounded-lg p-3.5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">
                  #{index + 1} {edu.degree || 'Degree'} {edu.institution ? `@ ${edu.institution}` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => removeEducation(edu.id)}
                  className="text-slate-400 hover:text-red-400 p-1 rounded transition"
                  title="Delete education"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Institution / University</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateEducation(index, { ...edu, institution: e.target.value })}
                    placeholder="e.g. Stanford University"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Degree Type</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, { ...edu, degree: e.target.value })}
                    placeholder="e.g. Bachelor of Science"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Field of Study / Major</label>
                  <input
                    type="text"
                    value={edu.fieldOfStudy}
                    onChange={(e) => updateEducation(index, { ...edu, fieldOfStudy: e.target.value })}
                    placeholder="e.g. Computer Science"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Location</label>
                  <input
                    type="text"
                    value={edu.location}
                    onChange={(e) => updateEducation(index, { ...edu, location: e.target.value })}
                    placeholder="e.g. Stanford, CA"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Start Date</label>
                    <input
                      type="text"
                      value={edu.startDate}
                      onChange={(e) => updateEducation(index, { ...edu, startDate: e.target.value })}
                      placeholder="e.g. 2016-09"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Graduation Date</label>
                    <input
                      type="text"
                      value={edu.endDate}
                      onChange={(e) => updateEducation(index, { ...edu, endDate: e.target.value })}
                      placeholder="e.g. 2020-05"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">GPA (Optional)</label>
                    <input
                      type="text"
                      value={edu.gpa || ''}
                      onChange={(e) => updateEducation(index, { ...edu, gpa: e.target.value })}
                      placeholder="e.g. 3.9 / 4.0"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Honors (Optional)</label>
                    <input
                      type="text"
                      value={edu.honors || ''}
                      onChange={(e) => updateEducation(index, { ...edu, honors: e.target.value })}
                      placeholder="e.g. Summa Cum Laude"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
