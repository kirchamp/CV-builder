import React from 'react';
import type { ResumeData, ThemeConfig } from '../../../types/resume';
import { Mail, Phone, MapPin, Globe, Award, BookOpen, Briefcase, FolderGit2, Star } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../../icons/BrandIcons';

interface TemplateProps {
  data: ResumeData;
  theme: ThemeConfig;
}

export const CreativeTemplate: React.FC<TemplateProps> = ({ data, theme }) => {
  const { personalInfo, experiences, educations, skills, projects, certifications, customSections } = data;
  const { primaryColor, font, showPhoto } = theme;

  return (
    <div className={`font-${font || 'jakarta'} bg-white text-slate-800 h-full flex flex-col md:flex-row min-h-[297mm]`}>
      {/* Left Sidebar (35%) */}
      <aside
        className="w-full md:w-[35%] p-6 md:p-8 text-white flex flex-col justify-between shrink-0"
        style={{
          backgroundColor: primaryColor,
          backgroundImage: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.25) 100%)',
        }}
      >
        <div className="space-y-6">
          {/* Avatar / Initials */}
          {showPhoto && personalInfo.photoUrl ? (
            <div className="w-28 h-28 mx-auto rounded-2xl overflow-hidden border-4 border-white/40 shadow-lg">
              <img src={personalInfo.photoUrl} alt={personalInfo.fullName} className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-20 h-20 mx-auto rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-3xl font-extrabold shadow-inner">
              {personalInfo.fullName ? personalInfo.fullName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'CV'}
            </div>
          )}

          {/* Name & Title */}
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-white leading-tight">
              {personalInfo.fullName || 'Alex Morgan'}
            </h1>
            <p className="text-sm text-white/80 font-medium mt-1">
              {personalInfo.title || 'Creative Technologist'}
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-2.5 text-xs text-white/90 pt-2 border-t border-white/20">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-white/70">Contact Info</h3>
            {personalInfo.email && (
              <div className="flex items-center gap-2">
                <Mail size={13} className="shrink-0 opacity-80" />
                <a href={`mailto:${personalInfo.email}`} className="hover:underline truncate">{personalInfo.email}</a>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2">
                <Phone size={13} className="shrink-0 opacity-80" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <MapPin size={13} className="shrink-0 opacity-80" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center gap-2">
                <Globe size={13} className="shrink-0 opacity-80" />
                <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noreferrer" className="hover:underline truncate">
                  {personalInfo.website.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-2">
                <LinkedinIcon size={13} className="shrink-0 opacity-80" />
                <a href={`https://${personalInfo.linkedin.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="hover:underline truncate">
                  {personalInfo.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, 'in/')}
                </a>
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-center gap-2">
                <GithubIcon size={13} className="shrink-0 opacity-80" />
                <a href={`https://${personalInfo.github.replace(/^https?:\/\//, '')}`} target="_blank" rel="noreferrer" className="hover:underline truncate">
                  {personalInfo.github.replace(/^https?:\/\/(www\.)?github\.com\//, 'github/')}
                </a>
              </div>
            )}
          </div>

          {/* Skills in Sidebar */}
          {skills.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-white/20">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-white/70 flex items-center gap-1.5">
                <Star size={13} />
                <span>Skills</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="bg-white/15 backdrop-blur-xs border border-white/25 px-2 py-0.5 rounded text-[11px] text-white"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education in Sidebar */}
          {educations.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-white/20">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-white/70 flex items-center gap-1.5">
                <BookOpen size={13} />
                <span>Education</span>
              </h3>
              <div className="space-y-2 text-xs">
                {educations.map((edu) => (
                  <div key={edu.id} className="text-white/90">
                    <div className="font-semibold text-white">{edu.institution}</div>
                    <div className="text-white/80">{edu.degree}</div>
                    <div className="text-[11px] text-white/60">
                      {edu.startDate} - {edu.isCurrent ? 'Present' : edu.endDate || 'Present'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Right Content Area (65%) */}
      <main className="w-full md:w-[65%] p-6 md:p-8 space-y-5 flex flex-col justify-between">
        <div className="space-y-5">
          {/* Summary */}
          {personalInfo.summary && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b flex items-center gap-2" style={{ color: primaryColor, borderColor: `${primaryColor}30` }}>
                About Me
              </h2>
              <p className="text-xs text-slate-700 leading-relaxed text-justify">{personalInfo.summary}</p>
            </section>
          )}

          {/* Experience */}
          {experiences.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-3 border-b flex items-center gap-1.5" style={{ color: primaryColor, borderColor: `${primaryColor}30` }}>
                <Briefcase size={13} />
                <span>Experience</span>
              </h2>
              <div className="space-y-3.5">
                {experiences.map((exp) => (
                  <div key={exp.id} className="break-inside-avoid relative pl-3 border-l-2" style={{ borderColor: `${primaryColor}40` }}>
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-slate-900 text-xs md:text-sm">{exp.position}</h3>
                      <span className="text-[11px] font-medium text-slate-500">
                        {exp.startDate} - {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                      </span>
                    </div>
                    <div className="text-xs font-medium mb-1" style={{ color: primaryColor }}>
                      {exp.company} {exp.location ? `• ${exp.location}` : ''}
                    </div>
                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-3.5 space-y-1 text-[11px] text-slate-700">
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

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2.5 border-b flex items-center gap-1.5" style={{ color: primaryColor, borderColor: `${primaryColor}30` }}>
                <FolderGit2 size={13} />
                <span>Key Projects</span>
              </h2>
              <div className="space-y-2.5">
                {projects.map((proj) => (
                  <div key={proj.id} className="break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-slate-900 text-xs">{proj.title}</h3>
                      {proj.startDate && <span className="text-[11px] text-slate-400">{proj.startDate}</span>}
                    </div>
                    {proj.technologies && proj.technologies.length > 0 && (
                      <div className="text-[10px] text-slate-500 font-medium">
                        Tech: {proj.technologies.join(', ')}
                      </div>
                    )}
                    {proj.highlights && proj.highlights.length > 0 && (
                      <ul className="list-disc list-outside ml-3.5 mt-0.5 space-y-0.5 text-[11px] text-slate-700">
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

          {/* Certifications */}
          {certifications.length > 0 && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b flex items-center gap-1.5" style={{ color: primaryColor, borderColor: `${primaryColor}30` }}>
                <Award size={13} />
                <span>Certificates</span>
              </h2>
              <div className="space-y-1 text-xs">
                {certifications.map((cert) => (
                  <div key={cert.id} className="flex justify-between text-[11px]">
                    <span className="font-semibold text-slate-800">{cert.name}</span>
                    <span className="text-slate-500">{cert.issueDate}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Custom Sections */}
          {customSections.map((customSec) => (
            <section key={customSec.id}>
              <h2 className="text-xs font-bold uppercase tracking-wider pb-1 mb-2 border-b" style={{ color: primaryColor, borderColor: `${primaryColor}30` }}>
                {customSec.title}
              </h2>
              <div className="space-y-2">
                {customSec.items.map((item) => (
                  <div key={item.id} className="text-xs">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-slate-900">{item.title}</h3>
                      {item.date && <span className="text-slate-400 text-[11px]">{item.date}</span>}
                    </div>
                    {item.subtitle && <p className="text-slate-600 italic text-[11px]">{item.subtitle}</p>}
                    {item.description && <p className="text-slate-700 mt-0.5 text-[11px]">{item.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
};
