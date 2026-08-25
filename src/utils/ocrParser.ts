import type { ResumeData, Experience, Education, Project } from '../types/resume';
import { emptyResumeData } from '../data/sampleResume';

export async function extractTextFromFile(file: File): Promise<string> {
  const extension = file.name.split('.').pop()?.toLowerCase();

  if (extension === 'txt' || extension === 'md' || extension === 'json') {
    return await file.text();
  }

  // Fallback / standard text reader for raw text files
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      resolve((e.target?.result as string) || '');
    };
    reader.onerror = (e) => reject(e);
    reader.readAsText(file);
  });
}

export function parseResumeRawText(rawText: string): ResumeData {
  const resume: ResumeData = JSON.parse(JSON.stringify(emptyResumeData));
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  if (lines.length === 0) return resume;

  // 1. Extract Name (often first non-empty line)
  if (lines.length > 0 && lines[0].length < 40 && !lines[0].includes('@')) {
    resume.personalInfo.fullName = lines[0];
  }

  // 2. Extract Email
  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) {
    resume.personalInfo.email = emailMatch[0];
  }

  // 3. Extract Phone
  const phoneMatch = rawText.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  if (phoneMatch) {
    resume.personalInfo.phone = phoneMatch[0];
  }

  // 4. Extract LinkedIn / GitHub / Links
  const linkedinMatch = rawText.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/([a-zA-Z0-9_-]+)/i);
  if (linkedinMatch) {
    resume.personalInfo.linkedin = linkedinMatch[0];
  }

  const githubMatch = rawText.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/([a-zA-Z0-9_-]+)/i);
  if (githubMatch) {
    resume.personalInfo.github = githubMatch[0];
  }

  // 5. Section Partitioning
  const sections: { title: string; content: string[] }[] = [];
  let currentSection = { title: 'header', content: [] as string[] };

  const sectionKeywords: Record<string, string> = {
    summary: 'summary',
    profile: 'summary',
    about: 'summary',
    experience: 'experience',
    employment: 'experience',
    work: 'experience',
    history: 'experience',
    education: 'education',
    academic: 'education',
    university: 'education',
    skills: 'skills',
    competencies: 'skills',
    technologies: 'skills',
    projects: 'projects',
    certifications: 'certifications',
    certificates: 'certifications',
  };

  lines.forEach((line) => {
    const lower = line.toLowerCase().replace(/[^a-z]/g, '');
    let matchedSectionKey = '';

    for (const [kw, standardKey] of Object.entries(sectionKeywords)) {
      if (lower === kw || (lower.startsWith(kw) && line.length < 30)) {
        matchedSectionKey = standardKey;
        break;
      }
    }

    if (matchedSectionKey) {
      if (currentSection.content.length > 0) {
        sections.push(currentSection);
      }
      currentSection = { title: matchedSectionKey, content: [] };
    } else {
      currentSection.content.push(line);
    }
  });

  if (currentSection.content.length > 0) {
    sections.push(currentSection);
  }

  // Process Partitioned Sections
  sections.forEach((sec) => {
    if (sec.title === 'summary') {
      resume.personalInfo.summary = sec.content.join(' ');
    } else if (sec.title === 'skills') {
      const allSkillsText = sec.content.join(', ');
      const rawSkillTokens = allSkillsText
        .split(/[,•|·\n]/)
        .map((s) => s.trim())
        .filter((s) => s.length > 1 && s.length < 35);

      const uniqueSkills = Array.from(new Set(rawSkillTokens));
      resume.skills = uniqueSkills.map((name, i) => ({
        id: `sk-ocr-${i}`,
        name,
        category: 'Technical',
        level: 'Advanced',
      }));
    } else if (sec.title === 'experience') {
      let currentExp: Experience | null = null;

      sec.content.forEach((line) => {
        const isBullet = line.startsWith('•') || line.startsWith('-') || line.startsWith('*');
        if (!isBullet && line.length < 60 && !currentExp) {
          currentExp = {
            id: `exp-ocr-${Date.now()}-${Math.random()}`,
            position: line,
            company: 'Company',
            location: '',
            startDate: '',
            endDate: '',
            isCurrent: false,
            highlights: [],
          };
        } else if (isBullet && currentExp) {
          currentExp.highlights.push(line.replace(/^[•\-*]\s*/, ''));
        } else if (currentExp && line.length > 0) {
          if (currentExp.highlights.length === 0) {
            currentExp.company = line;
          } else {
            currentExp.highlights.push(line);
          }
        }
      });

      if (currentExp) {
        resume.experiences.push(currentExp);
      }
    } else if (sec.title === 'education') {
      const eduLines = sec.content;
      if (eduLines.length > 0) {
        const newEdu: Education = {
          id: `edu-ocr-${Date.now()}`,
          institution: eduLines[0] || 'University',
          degree: eduLines[1] || 'Bachelor of Science',
          fieldOfStudy: '',
          location: '',
          startDate: '',
          endDate: '',
          isCurrent: false,
        };
        resume.educations.push(newEdu);
      }
    } else if (sec.title === 'projects') {
      const projLines = sec.content;
      if (projLines.length > 0) {
        const newProj: Project = {
          id: `proj-ocr-${Date.now()}`,
          title: projLines[0] || 'Key Project',
          role: 'Contributor',
          technologies: [],
          highlights: projLines.slice(1).map((l) => l.replace(/^[•\-*]\s*/, '')),
        };
        resume.projects.push(newProj);
      }
    }
  });

  return resume;
}
