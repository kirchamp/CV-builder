import React from 'react';
import type { Project } from '../../types/resume';
import { FolderGit2, Plus, Trash2, Globe } from 'lucide-react';
import { GithubIcon } from '../icons/BrandIcons';

interface ProjectsEditorProps {
  projects: Project[];
  onChange: (projects: Project[]) => void;
}

export const ProjectsEditor: React.FC<ProjectsEditorProps> = ({ projects, onChange }) => {
  const addProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      title: '',
      role: '',
      liveUrl: '',
      githubUrl: '',
      startDate: '',
      endDate: '',
      technologies: [],
      highlights: [''],
    };
    onChange([...projects, newProj]);
  };

  const updateProject = (index: number, updated: Project) => {
    const next = [...projects];
    next[index] = updated;
    onChange(next);
  };

  const removeProject = (id: string) => {
    onChange(projects.filter((p) => p.id !== id));
  };

  const addHighlight = (projIndex: number) => {
    const proj = projects[projIndex];
    updateProject(projIndex, {
      ...proj,
      highlights: [...proj.highlights, ''],
    });
  };

  const updateHighlight = (projIndex: number, hIndex: number, text: string) => {
    const proj = projects[projIndex];
    const newHighlights = [...proj.highlights];
    newHighlights[hIndex] = text;
    updateProject(projIndex, {
      ...proj,
      highlights: newHighlights,
    });
  };

  const removeHighlight = (projIndex: number, hIndex: number) => {
    const proj = projects[projIndex];
    updateProject(projIndex, {
      ...proj,
      highlights: proj.highlights.filter((_, i) => i !== hIndex),
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-700/60">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <FolderGit2 size={16} className="text-blue-400" />
          Projects & Portfolio ({projects.length})
        </h3>
        <button
          type="button"
          onClick={addProject}
          className="flex items-center gap-1 text-xs bg-blue-600 hover:bg-blue-500 text-white font-medium px-2.5 py-1 rounded-md transition"
        >
          <Plus size={14} /> Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-6 border border-dashed border-slate-700 rounded-lg text-slate-400 text-xs">
          No projects added. Showcase side projects, open-source work, or case studies.
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((proj, index) => (
            <div
              key={proj.id}
              className="bg-slate-800/60 border border-slate-700/80 rounded-lg p-3.5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">
                  #{index + 1} {proj.title || 'Untitled Project'}
                </span>
                <button
                  type="button"
                  onClick={() => removeProject(proj.id)}
                  className="text-slate-400 hover:text-red-400 p-1 rounded transition"
                  title="Delete project"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Project Name</label>
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => updateProject(index, { ...proj, title: e.target.value })}
                    placeholder="e.g. CloudPulse Monitoring"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Your Role / Scope</label>
                  <input
                    type="text"
                    value={proj.role || ''}
                    onChange={(e) => updateProject(index, { ...proj, role: e.target.value })}
                    placeholder="e.g. Lead Developer, Solo Creator"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1 flex items-center gap-1">
                    <Globe size={11} className="text-slate-500" /> Live Demo URL
                  </label>
                  <input
                    type="url"
                    value={proj.liveUrl || ''}
                    onChange={(e) => updateProject(index, { ...proj, liveUrl: e.target.value })}
                    placeholder="https://myproject.com"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1 flex items-center gap-1">
                    <GithubIcon size={11} className="text-slate-500" /> GitHub Repository
                  </label>
                  <input
                    type="text"
                    value={proj.githubUrl || ''}
                    onChange={(e) => updateProject(index, { ...proj, githubUrl: e.target.value })}
                    placeholder="github.com/user/repo"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Technologies Used (comma separated)
                  </label>
                  <input
                    type="text"
                    value={proj.technologies.join(', ')}
                    onChange={(e) =>
                      updateProject(index, {
                        ...proj,
                        technologies: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="e.g. React, TypeScript, Node.js, PostgreSQL"
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Project Highlights / Bullets */}
              <div className="space-y-1.5 pt-2 border-t border-slate-700/40">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Project Highlights & Metrics:</span>
                  <button
                    type="button"
                    onClick={() => addHighlight(index)}
                    className="text-blue-400 hover:text-blue-300 flex items-center gap-0.5"
                  >
                    <Plus size={12} /> Add Point
                  </button>
                </div>
                {proj.highlights.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-1.5">
                    <span className="text-slate-500 mt-1.5 text-xs">•</span>
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => updateHighlight(index, bIdx, e.target.value)}
                      placeholder="e.g. Integrated Stripe payments generating $15k MRR..."
                      className="flex-1 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => removeHighlight(index, bIdx)}
                      className="text-slate-500 hover:text-red-400 p-1"
                      title="Remove point"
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
