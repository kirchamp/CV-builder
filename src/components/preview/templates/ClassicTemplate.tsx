import React from 'react';
import type { ResumeData, ThemeConfig } from '../../../types/resume';

interface TemplateProps {
  data: ResumeData;
  theme: ThemeConfig;
}

export const ClassicTemplate: React.FC<TemplateProps> = ({ data, theme }) => {
  const { personalInfo, experiences, educations, skills, projects, certifications, customSections } = data;
  const { primaryColor, spacing, font } = theme;

  const spacingClasses = {
    compact: 'space-y-3.5 text-xs',
    normal: 'space-y-4 text-sm',
    spacious: 'space-y-6 text-base',
  }[spacing];

  return (
    <div className={`p-8 md:p-12 font-${font || 'merriweather'} bg-white text-gray-900 h-full flex flex-col justify-between`}>
      <div>
        {/* Centered Classic Header */}
        <header className="text-center border-b-2 pb-4 mb-5" style={{ borderColor: primaryColor }}>
          <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-widest" style={{ color: primaryColor }}>
            {personalInfo.fullName || 'YOUR FULL NAME'}
          </h1>
          <p className="text-sm font-semibold tracking-wide text-gray-700 mt-1 uppercase">
            {personalInfo.title || 'Professional Title'}
          </p>

          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 mt-2.5 text-xs text-gray-600">
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.phone && <span>• {personalInfo.phone}</span>}
            {personalInfo.email && (
              <span>
                • <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
              </span>
            )}
            {personalInfo.linkedin && (
              <span>
                • <a href={`https://${personalInfo.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="hover:underline">
                  LinkedIn
                </a>
              </span>
            )}
            {personalInfo.website && (
              <span>
                • <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noreferrer" className="hover:underline">
                  Portfolio
                </a>
              </span>
            )}
            {personalInfo.github && (
              <span>
                • <a href={`https://${personalInfo.github.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="hover:underline">
                  GitHub
                </a>
              </span>
            )}
          </div>
        </header>

        {/* Content Body */}
        <div className={spacingClasses}>
          {/* Summary */}
          {personalInfo.summary && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 text-gray-800" style={{ color: primaryColor }}>
                Professional Profile
              </h2>
              <p className="text-gray-700 text-justify leading-relaxed">{personalInfo.summary}</p>
            </section>
          )}

          {/* Work Experience */}
          {experiences.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2.5 text-gray-800" style={{ color: primaryColor }}>
                Experience
              </h2>
              <div className="space-y-4">
                {experiences.map((exp) => (
                  <div key={exp.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-gray-900 text-sm">{exp.position}</h3>
                      <span className="text-xs font-semibold text-gray-600">
                        {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline text-xs text-gray-700 italic mb-1.5">
                      <span className="font-medium">{exp.company}</span>
                      {exp.location && <span>{exp.location}</span>}
                    </div>
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-5 space-y-1 text-gray-700 text-xs">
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

          {/* Education */}
          {educations.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2.5 text-gray-800" style={{ color: primaryColor }}>
                Education
              </h2>
              <div className="space-y-3">
                {educations.map((edu) => (
                  <div key={edu.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-gray-900 text-sm">
                        {edu.institution}
                      </h3>
                      <span className="text-xs font-semibold text-gray-600">
                        {edu.startDate} – {edu.isCurrent ? 'Present' : edu.endDate || 'Present'}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-700 italic">
                      <span>{edu.degree}{edu.fieldOfStudy ? `, ${edu.fieldOfStudy}` : ''}</span>
                      {edu.location && <span>{edu.location}</span>}
                    </div>
                    {(edu.gpa || edu.honors) && (
                      <p className="text-xs text-gray-600 mt-0.5">
                        {edu.gpa && <span>GPA: {edu.gpa} </span>}
                        {edu.honors && <span>• {edu.honors}</span>}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Key Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2.5 text-gray-800" style={{ color: primaryColor }}>
                Selected Projects
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-gray-900 text-sm">
                        {proj.title} {proj.role ? `(${proj.role})` : ''}
                      </h3>
                      {proj.startDate && (
                        <span className="text-xs text-gray-600">
                          {proj.startDate} {proj.endDate ? `– ${proj.endDate}` : ''}
                        </span>
                      )}
                    </div>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="text-xs text-gray-600 italic mb-1">
                        Tools: {proj.technologies.join(', ')}
                      </div>
                    )}
                    {proj.highlights && proj.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-5 space-y-1 text-gray-700 text-xs">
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

          {/* Skills */}
          {skills.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 text-gray-800" style={{ color: primaryColor }}>
                Areas of Expertise
              </h2>
              <p className="text-xs text-gray-800 leading-relaxed">
                {skills.map(s => s.name).join(' • ')}
              </p>
            </section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 text-gray-800" style={{ color: primaryColor }}>
                Certifications
              </h2>
              <div className="space-y-1.5 text-xs">
                {certifications.map((c) => (
                  <div key={c.id} className="flex justify-between text-gray-800">
                    <span className="font-medium">{c.name} — <span className="text-gray-600 italic">{c.issuer}</span></span>
                    <span className="text-gray-500">{c.issueDate}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Custom Sections */}
          {customSections.map((customSec) => (
            <section key={customSec.id}>
              <h2 className="text-xs font-bold uppercase tracking-wider border-b border-gray-300 pb-1 mb-2 text-gray-800" style={{ color: primaryColor }}>
                {customSec.title}
              </h2>
              <div className="space-y-2">
                {customSec.items.map((item) => (
                  <div key={item.id} className="text-xs">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-gray-900">{item.title}</h3>
                      {item.date && <span className="text-gray-500">{item.date}</span>}
                    </div>
                    {item.subtitle && <p className="text-gray-600 italic">{item.subtitle}</p>}
                    {item.description && <p className="text-gray-700 mt-0.5">{item.description}</p>}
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
