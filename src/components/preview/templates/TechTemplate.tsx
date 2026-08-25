import React from 'react';
import type { ResumeData, ThemeConfig } from '../../../types/resume';
import { Terminal, Code, Cpu, Globe, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../icons/BrandIcons';

interface TemplateProps {
  data: ResumeData;
  theme: ThemeConfig;
}

export const TechTemplate: React.FC<TemplateProps> = ({ data, theme }) => {
  const { personalInfo, experiences, educations, skills, projects, certifications, customSections } = data;
  const { primaryColor, spacing, font } = theme;

  const spacingClasses = {
    compact: 'space-y-3 text-xs',
    normal: 'space-y-4 text-xs md:text-sm',
    spacious: 'space-y-5 text-sm',
  }[spacing];

  // Group skills by category
  const skillsByCategory = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <div className={`p-8 font-${font || 'mono'} bg-white text-slate-800 h-full flex flex-col justify-between`}>
      <div>
        {/* Terminal-inspired Header */}
        <header className="border-l-4 pl-4 pb-1 mb-5" style={{ borderColor: primaryColor }}>
          <div className="flex items-center gap-2 text-xs font-mono mb-1 text-slate-500">
            <Terminal size={14} style={{ color: primaryColor }} />
            <span>developer.profile /</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold font-mono text-slate-900 tracking-tight">
            {personalInfo.fullName || 'Alex Developer'}
          </h1>
          <p className="text-sm font-medium mt-0.5" style={{ color: primaryColor }}>
            $ {personalInfo.title || 'Senior Software Engineer'}
          </p>

          {/* Quick links & Contact */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-slate-600 font-mono">
            {personalInfo.email && (
              <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-1 hover:underline">
                <Mail size={12} style={{ color: primaryColor }} />
                <span>{personalInfo.email}</span>
              </a>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-1">
                <Phone size={12} style={{ color: primaryColor }} />
                <span>{personalInfo.phone}</span>
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1">
                <MapPin size={12} style={{ color: primaryColor }} />
                <span>{personalInfo.location}</span>
              </span>
            )}
            {personalInfo.github && (
              <a href={`https://${personalInfo.github.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
                <GithubIcon size={12} style={{ color: primaryColor }} />
                <span>{personalInfo.github.replace(/^https?:\/\/(www\.)?github\.com\//, '')}</span>
              </a>
            )}
            {personalInfo.linkedin && (
              <a href={`https://${personalInfo.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
                <LinkedinIcon size={12} style={{ color: primaryColor }} />
                <span>{personalInfo.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, '')}</span>
              </a>
            )}
            {personalInfo.website && (
              <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
                <Globe size={12} style={{ color: primaryColor }} />
                <span>{personalInfo.website.replace(/^https?:\/\//, '')}</span>
              </a>
            )}
          </div>
        </header>

        {/* Content */}
        <div className={spacingClasses}>
          {/* Summary */}
          {personalInfo.summary && (
            <section className="bg-slate-50 border border-slate-200 rounded p-3 text-xs leading-relaxed text-slate-700">
              <span className="font-bold text-slate-900 block mb-1 font-mono text-[11px] uppercase tracking-wider" style={{ color: primaryColor }}>
                // About
              </span>
              {personalInfo.summary}
            </section>
          )}

          {/* Technical Skills Matrix */}
          {skills.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider font-mono flex items-center gap-1.5 border-b pb-1 mb-2" style={{ color: primaryColor }}>
                <Cpu size={13} />
                <span>Technical Stack</span>
              </h2>
              <div className="space-y-1.5 text-xs">
                {Object.entries(skillsByCategory).map(([category, catSkills]) => (
                  <div key={category} className="flex items-start gap-2">
                    <span className="w-32 shrink-0 font-medium text-slate-600 font-mono text-[11px]">
                      {category}:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {catSkills.map((s) => (
                        <span
                          key={s.id}
                          className="bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-[11px] text-slate-800 font-mono"
                        >
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Work Experience */}
          {experiences.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider font-mono flex items-center gap-1.5 border-b pb-1 mb-2" style={{ color: primaryColor }}>
                <Code size={13} />
                <span>Experience</span>
              </h2>
              <div className="space-y-3.5">
                {experiences.map((exp) => (
                  <div key={exp.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <div className="font-bold text-slate-900 text-xs md:text-sm">
                        {exp.position} <span className="font-normal text-slate-500">@</span>{' '}
                        <span style={{ color: primaryColor }}>{exp.company}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-500">
                        [{exp.startDate} ~ {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}]
                      </span>
                    </div>
                    {exp.location && (
                      <div className="text-[11px] text-slate-500 font-mono">{exp.location}</div>
                    )}
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-4 mt-1 space-y-1 text-xs text-slate-700">
                        {exp.highlights.filter(h => h.trim()).map((highlight, idx) => (
                          <li key={idx}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Featured Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider font-mono flex items-center gap-1.5 border-b pb-1 mb-2" style={{ color: primaryColor }}>
                <Terminal size={13} />
                <span>Featured Open Source & Projects</span>
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="break-inside-avoid border-l-2 pl-2.5" style={{ borderColor: `${primaryColor}60` }}>
                    <div className="flex justify-between items-baseline">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-xs md:text-sm">{proj.title}</span>
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl.startsWith('http') ? proj.liveUrl : `https://${proj.liveUrl}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs inline-flex items-center gap-0.5 hover:underline"
                            style={{ color: primaryColor }}
                          >
                            <ExternalLink size={10} /> live
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl.startsWith('http') ? proj.githubUrl : `https://${proj.githubUrl}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs inline-flex items-center gap-0.5 text-slate-600 hover:underline"
                          >
                            <GithubIcon size={10} /> repo
                          </a>
                        )}
                      </div>
                      {proj.startDate && (
                        <span className="text-[11px] font-mono text-slate-400">
                          {proj.startDate} {proj.endDate ? `- ${proj.endDate}` : ''}
                        </span>
                      )}
                    </div>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 my-1">
                        {proj.technologies.map((t, idx) => (
                          <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-mono px-1 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                    {proj.highlights && proj.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-4 space-y-0.5 text-xs text-slate-700">
                        {proj.highlights.filter(h => h.trim()).map((highlight, idx) => (
                          <li key={idx}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education & Certs */}
          {(educations.length > 0 || certifications.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {educations.length > 0 && (
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider font-mono border-b pb-1 mb-2" style={{ color: primaryColor }}>
                    Education
                  </h2>
                  <div className="space-y-2">
                    {educations.map((edu) => (
                      <div key={edu.id} className="text-xs">
                        <div className="font-bold text-slate-900">{edu.institution}</div>
                        <div className="text-slate-600">{edu.degree}</div>
                        <div className="text-[11px] font-mono text-slate-400">
                          {edu.startDate} - {edu.isCurrent ? 'Present' : edu.endDate || 'Present'}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {certifications.length > 0 && (
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider font-mono border-b pb-1 mb-2" style={{ color: primaryColor }}>
                    Certifications
                  </h2>
                  <div className="space-y-2">
                    {certifications.map((cert) => (
                      <div key={cert.id} className="text-xs">
                        <div className="font-bold text-slate-900">{cert.name}</div>
                        <div className="text-slate-600 text-[11px] flex justify-between">
                          <span>{cert.issuer}</span>
                          <span className="font-mono text-slate-400">{cert.issueDate}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {/* Custom Sections */}
          {customSections.map((customSec) => (
            <section key={customSec.id}>
              <h2 className="text-xs font-bold uppercase tracking-wider font-mono border-b pb-1 mb-2" style={{ color: primaryColor }}>
                {customSec.title}
              </h2>
              <div className="space-y-2">
                {customSec.items.map((item) => (
                  <div key={item.id} className="text-xs">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-slate-900">{item.title}</h3>
                      {item.date && <span className="font-mono text-slate-400 text-[11px]">{item.date}</span>}
                    </div>
                    {item.subtitle && <p className="text-slate-600">{item.subtitle}</p>}
                    {item.description && <p className="text-slate-700 mt-0.5">{item.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
