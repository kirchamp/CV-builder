import React from 'react';
import type { ResumeData, ThemeConfig } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Calendar, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../icons/BrandIcons';

interface TemplateProps {
  data: ResumeData;
  theme: ThemeConfig;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data, theme }) => {
  const { personalInfo, experiences, educations, skills, projects, certifications, customSections } = data;
  const { primaryColor, spacing, font, showPhoto } = theme;

  const spacingClasses = {
    compact: 'space-y-3 text-xs leading-relaxed',
    normal: 'space-y-4 text-sm leading-normal',
    spacious: 'space-y-6 text-base leading-relaxed',
  }[spacing];

  const sectionHeadingClass = "text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b flex items-center gap-2";

  return (
    <div className={`p-8 md:p-10 font-${font} bg-white text-slate-800 h-full flex flex-col justify-between`}>
      <div>
        {/* Header */}
        <header className="border-b pb-4 mb-5" style={{ borderColor: `${primaryColor}30` }}>
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: primaryColor }}>
                {personalInfo.fullName || 'Your Full Name'}
              </h1>
              <p className="text-lg font-medium text-slate-600 mt-0.5">
                {personalInfo.title || 'Professional Title'}
              </p>

              {/* Contact Icons Grid */}
              <div className="flex flex-wrap gap-y-1.5 gap-x-4 mt-3 text-xs text-slate-600">
                {personalInfo.email && (
                  <div className="flex items-center gap-1.5">
                    <Mail size={13} style={{ color: primaryColor }} />
                    <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center gap-1.5">
                    <Phone size={13} style={{ color: primaryColor }} />
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} style={{ color: primaryColor }} />
                    <span>{personalInfo.location}</span>
                  </div>
                )}
                {personalInfo.website && (
                  <div className="flex items-center gap-1.5">
                    <Globe size={13} style={{ color: primaryColor }} />
                    <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noreferrer" className="hover:underline">
                      {personalInfo.website.replace(/^https?:\/\//, '')}
                    </a>
                  </div>
                )}
                {personalInfo.linkedin && (
                  <div className="flex items-center gap-1.5">
                    <LinkedinIcon size={13} style={{ color: primaryColor }} />
                    <a href={`https://${personalInfo.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="hover:underline">
                      {personalInfo.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, 'in/')}
                    </a>
                  </div>
                )}
                {personalInfo.github && (
                  <div className="flex items-center gap-1.5">
                    <GithubIcon size={13} style={{ color: primaryColor }} />
                    <a href={`https://${personalInfo.github.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="hover:underline">
                      {personalInfo.github.replace(/^https?:\/\/(www\.)?github\.com\//, 'github/')}
                    </a>
                  </div>
                )}
              </div>
            </div>

            {showPhoto && personalInfo.photoUrl && (
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 shadow-sm shrink-0" style={{ borderColor: primaryColor }}>
                <img src={personalInfo.photoUrl} alt={personalInfo.fullName} className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </header>

        {/* Dynamic Sections */}
        <div className={spacingClasses}>
          {/* Summary */}
          {personalInfo.summary && (
            <section>
              <h2 className={sectionHeadingClass} style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
                Professional Summary
              </h2>
              <p className="text-slate-700 whitespace-pre-line text-justify">{personalInfo.summary}</p>
            </section>
          )}

          {/* Work Experience */}
          {experiences.length > 0 && (
            <section>
              <h2 className={sectionHeadingClass} style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
                Work Experience
              </h2>
              <div className="space-y-3.5">
                {experiences.map((exp) => (
                  <div key={exp.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline flex-wrap">
                      <h3 className="font-bold text-slate-900 text-sm">{exp.position}</h3>
                      <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                        <Calendar size={11} />
                        {exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-600 mb-1.5 font-medium">
                      <span style={{ color: primaryColor }}>{exp.company}</span>
                      {exp.location && <span>{exp.location}</span>}
                    </div>
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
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

          {/* Skills */}
          {skills.length > 0 && (
            <section>
              <h2 className={sectionHeadingClass} style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
                Skills & Competencies
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border"
                    style={{
                      backgroundColor: `${primaryColor}0d`,
                      borderColor: `${primaryColor}30`,
                      color: primaryColor,
                    }}
                  >
                    {skill.name}
                    {skill.level && (
                      <span className="ml-1 opacity-70 text-[10px]">({skill.level})</span>
                    )}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className={sectionHeadingClass} style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
                Key Projects
              </h2>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-900 text-sm">{project.title}</h3>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl.startsWith('http') ? project.liveUrl : `https://${project.liveUrl}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs inline-flex items-center gap-0.5 hover:underline"
                            style={{ color: primaryColor }}
                          >
                            <ExternalLink size={11} /> Live Demo
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl.startsWith('http') ? project.githubUrl : `https://${project.githubUrl}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs inline-flex items-center gap-0.5 text-slate-600 hover:underline"
                          >
                            <GithubIcon size={11} /> Code
                          </a>
                        )}
                      </div>
                      {project.startDate && (
                        <span className="text-xs text-slate-500 font-medium">
                          {project.startDate} {project.endDate ? `- ${project.endDate}` : ''}
                        </span>
                      )}
                    </div>
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="text-[11px] text-slate-500 mb-1 font-mono">
                        Stack: {project.technologies.join(' • ')}
                      </div>
                    )}
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                        {project.highlights.filter(h => h.trim()).map((highlight, idx) => (
                          <li key={idx}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {educations.length > 0 && (
            <section>
              <h2 className={sectionHeadingClass} style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
                Education
              </h2>
              <div className="space-y-2.5">
                {educations.map((edu) => (
                  <div key={edu.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-slate-900 text-sm">
                        {edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}
                      </h3>
                      <span className="text-xs text-slate-500 font-medium">
                        {edu.startDate} - {edu.isCurrent ? 'Present' : edu.endDate || 'Present'}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-600 font-medium">
                      <span style={{ color: primaryColor }}>{edu.institution}</span>
                      {edu.location && <span>{edu.location}</span>}
                    </div>
                    {(edu.gpa || edu.honors) && (
                      <p className="text-xs text-slate-500 mt-0.5">
                        {edu.gpa && <span>GPA: {edu.gpa} </span>}
                        {edu.honors && <span className="italic">• {edu.honors}</span>}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <section>
              <h2 className={sectionHeadingClass} style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
                Certifications & Accreditations
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {certifications.map((cert) => (
                  <div key={cert.id} className="border rounded p-2 bg-slate-50/70" style={{ borderColor: `${primaryColor}20` }}>
                    <div className="font-bold text-slate-900">{cert.name}</div>
                    <div className="text-slate-600 flex justify-between text-[11px] mt-0.5">
                      <span>{cert.issuer}</span>
                      <span className="text-slate-400">{cert.issueDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Custom Sections */}
          {customSections.map((customSec) => (
            <section key={customSec.id}>
              <h2 className={sectionHeadingClass} style={{ color: primaryColor, borderColor: `${primaryColor}40` }}>
                {customSec.title}
              </h2>
              <div className="space-y-2">
                {customSec.items.map((item) => (
                  <div key={item.id} className="text-xs">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-slate-900">{item.title}</h3>
                      {item.date && <span className="text-slate-500">{item.date}</span>}
                    </div>
                    {item.subtitle && <p className="text-slate-600 italic">{item.subtitle}</p>}
                    {item.description && <p className="text-slate-700 mt-1">{item.description}</p>}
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
