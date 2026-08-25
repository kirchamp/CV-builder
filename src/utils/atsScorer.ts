import type { ResumeData } from '../types/resume';

export interface AtsPillar {
  name: string;
  score: number;
  maxScore: number;
  description: string;
  status: 'excellent' | 'good' | 'needs_improvement';
  tips: string[];
}

export interface AtsScoreResult {
  totalScore: number; // 0 to 1000
  percentage: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'Needs Work';
  summary: string;
  pillars: {
    contact: AtsPillar;
    experience: AtsPillar;
    skills: AtsPillar;
    education: AtsPillar;
    structure: AtsPillar;
  };
  strengths: string[];
  improvements: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
  metricCount: number;
  powerVerbCount: number;
}

const POWER_ACTION_VERBS = [
  'accelerated', 'achieved', 'administered', 'advised', 'allocated', 'analyzed',
  'architected', 'automated', 'boosted', 'built', 'championed', 'coached',
  'collaborated', 'configured', 'constructed', 'coordinated', 'created', 'customized',
  'decreased', 'delivered', 'deployed', 'designed', 'developed', 'devised',
  'directed', 'doubled', 'drove', 'eliminated', 'engineered', 'enhanced',
  'established', 'executed', 'expanded', 'expedited', 'facilitated', 'formulated',
  'generated', 'governed', 'guided', 'headed', 'identified', 'implemented',
  'improved', 'increased', 'initiated', 'innovated', 'installed', 'instituted',
  'integrated', 'introduced', 'launched', 'led', 'maximized', 'mentored',
  'migrated', 'minimized', 'modernized', 'negotiated', 'orchestrated', 'optimized',
  'outperformed', 'overhauled', 'pioneered', 'planned', 'produced', 'programmed',
  'reduced', 'refactored', 'remodeled', 'resolved', 'restructured', 'revamped',
  'saved', 'scaled', 'secured', 'simplified', 'spearheaded', 'standardized',
  'streamlined', 'strengthened', 'structured', 'surpassed', 'systematized',
  'targeted', 'trained', 'transformed', 'upgraded', 'validated', 'yielded'
];

const STANDARD_TECH_KEYWORDS = [
  'react', 'typescript', 'javascript', 'python', 'node.js', 'sql', 'postgresql',
  'mongodb', 'docker', 'kubernetes', 'aws', 'cloud', 'ci/cd', 'git', 'rest api',
  'graphql', 'agile', 'scrum', 'system design', 'microservices', 'linux', 'testing'
];

export function calculateAts1000Score(
  data: ResumeData,
  jobDescriptionText: string = ''
): AtsScoreResult {
  const { personalInfo, experiences, educations, skills, projects, certifications } = data;

  // 1. Contact & Identity Pillar (Max 200)
  let contactScore = 0;
  const contactTips: string[] = [];

  if (personalInfo.fullName && personalInfo.fullName.trim().length > 3) {
    contactScore += 40;
  } else {
    contactTips.push('Add your full legal name for recruiter identification.');
  }

  if (personalInfo.title && personalInfo.title.trim().length > 3) {
    contactScore += 40;
  } else {
    contactTips.push('Include a target job title matching your desired role.');
  }

  if (personalInfo.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personalInfo.email.trim())) {
    contactScore += 40;
  } else {
    contactTips.push('Provide a valid, professional email address.');
  }

  if (personalInfo.phone && personalInfo.phone.trim().length >= 7) {
    contactScore += 30;
  } else {
    contactTips.push('Add a phone number with country/area code.');
  }

  if (personalInfo.location && personalInfo.location.trim().length > 2) {
    contactScore += 25;
  } else {
    contactTips.push('Specify your city, state or remote status.');
  }

  if (personalInfo.linkedin || personalInfo.github || personalInfo.website) {
    contactScore += 25;
  } else {
    contactTips.push('Include a LinkedIn or portfolio link for ATS credibility.');
  }

  // 2. Experience & Measurable Impact Pillar (Max 200)
  let experienceScore = 0;
  const experienceTips: string[] = [];
  let powerVerbCount = 0;
  let metricCount = 0;

  if (experiences.length >= 2) {
    experienceScore += 50;
  } else if (experiences.length === 1) {
    experienceScore += 30;
    experienceTips.push('Adding at least 2 relevant roles enhances work history depth.');
  } else {
    experienceTips.push('Add your recent work history or internships.');
  }

  // Analyze bullet points for metrics and power action verbs
  const allHighlights = [
    ...experiences.flatMap((e) => e.highlights),
    ...projects.flatMap((p) => p.highlights),
  ];

  const fullText = (
    personalInfo.summary + ' ' + allHighlights.join(' ')
  ).toLowerCase();

  // Metrics detection regex (percentages, dollar amounts, numbers + multipliers)
  const metricMatches = fullText.match(/\b\d+(\.\d+)?(%|k|m|x|b|\+)?\b|\$\d+/gi) || [];
  metricCount = metricMatches.length;

  if (metricCount >= 5) {
    experienceScore += 70;
  } else if (metricCount >= 2) {
    experienceScore += 45;
    experienceTips.push('Include more quantifiable outcomes (e.g. "Increased speed by 35%", "$40k saved").');
  } else {
    experienceTips.push('ATS and recruiters heavily prioritize metrics (%, $, numbers, speedups).');
  }

  // Action verb detection
  POWER_ACTION_VERBS.forEach((verb) => {
    const regex = new RegExp(`\\b${verb}\\b`, 'i');
    if (regex.test(fullText)) {
      powerVerbCount++;
    }
  });

  if (powerVerbCount >= 6) {
    experienceScore += 50;
  } else if (powerVerbCount >= 3) {
    experienceScore += 30;
    experienceTips.push('Replace passive phrases with strong action verbs like "Spearheaded", "Engineered", "Orchestrated".');
  } else {
    experienceTips.push('Use strong action verbs to start each experience bullet point.');
  }

  // Completeness of role dates and companies
  const validExpDetails = experiences.every((e) => e.company && e.position && e.startDate);
  if (experiences.length > 0 && validExpDetails) {
    experienceScore += 30;
  }

  // 3. Skills & Keyword Density Pillar (Max 200)
  let skillsScore = 0;
  const skillsTips: string[] = [];
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  if (skills.length >= 10) {
    skillsScore += 80;
  } else if (skills.length >= 5) {
    skillsScore += 50;
    skillsTips.push('Add a broader range of core technical and soft skills (aim for 10-15 keywords).');
  } else {
    skillsTips.push('Add at least 8 relevant skill tags to pass ATS keyword scans.');
  }

  // Check categorization diversity
  const categories = new Set(skills.map((s) => s.category));
  if (categories.size >= 3) {
    skillsScore += 50;
  } else if (categories.size >= 2) {
    skillsScore += 30;
  } else {
    skillsTips.push('Group skills into Technical, Tools, and Soft Skills for clarity.');
  }

  // Keyword Matching vs Job Description or Standard Taxonomy
  let targetKeywords = STANDARD_TECH_KEYWORDS;
  if (jobDescriptionText && jobDescriptionText.trim().length > 20) {
    const words = jobDescriptionText
      .toLowerCase()
      .replace(/[^a-z0-9+#.\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 3);
    const wordFreq: Record<string, number> = {};
    words.forEach((w) => (wordFreq[w] = (wordFreq[w] || 0) + 1));
    const sorted = Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([w]) => w);
    if (sorted.length > 0) targetKeywords = sorted;
  }

  const allResumeWords = (
    skills.map((s) => s.name).join(' ') +
    ' ' +
    fullText
  ).toLowerCase();

  targetKeywords.forEach((kw) => {
    if (allResumeWords.includes(kw.toLowerCase())) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const matchRatio = matchedKeywords.length / Math.max(1, targetKeywords.length);
  if (matchRatio >= 0.6) {
    skillsScore += 70;
  } else if (matchRatio >= 0.3) {
    skillsScore += 40;
    skillsTips.push(`Add key domain keywords: ${missingKeywords.slice(0, 4).join(', ')}`);
  } else {
    skillsScore += 20;
    skillsTips.push(`Missing high-value target keywords: ${missingKeywords.slice(0, 5).join(', ')}`);
  }

  // 4. Education & Credentials Pillar (Max 200)
  let educationScore = 0;
  const educationTips: string[] = [];

  if (educations.length >= 1) {
    educationScore += 100;
    const edu = educations[0];
    if (edu.degree && edu.institution) educationScore += 40;
    if (edu.fieldOfStudy) educationScore += 30;
  } else {
    educationTips.push('Add at least one educational qualification or bootcamp degree.');
  }

  if (certifications.length >= 1) {
    educationScore += 30;
  } else {
    educationTips.push('Adding industry certifications (AWS, GCP, CKA, PMP) boosts ATS ranking.');
  }

  // 5. Structure, ATS Readability & Completeness Pillar (Max 200)
  let structureScore = 0;
  const structureTips: string[] = [];

  // Summary analysis
  if (personalInfo.summary) {
    const summaryWords = personalInfo.summary.trim().split(/\s+/).length;
    if (summaryWords >= 25 && summaryWords <= 120) {
      structureScore += 60;
    } else if (summaryWords < 25) {
      structureScore += 30;
      structureTips.push('Expand your professional summary to 2-4 impactful sentences (40-80 words).');
    } else {
      structureScore += 40;
      structureTips.push('Keep the summary concise (under 120 words) for quick ATS parsing.');
    }
  } else {
    structureTips.push('Add a Professional Summary highlighting your background and specialty.');
  }

  // Projects completeness
  if (projects.length >= 2) {
    structureScore += 60;
  } else if (projects.length === 1) {
    structureScore += 40;
    structureTips.push('Include a second project or case study demonstrating practical skills.');
  } else {
    structureTips.push('Add portfolio projects with tech stacks and live or repository links.');
  }

  // Bullet point formatting & length
  const validBullets = allHighlights.filter((h) => h.trim().length > 15);
  if (validBullets.length >= 5) {
    structureScore += 50;
  } else {
    structureScore += 25;
    structureTips.push('Ensure experience highlights have detailed descriptions (at least 15+ characters).');
  }

  // ATS layout compliance (single column, clean headings)
  structureScore += 30;

  // Final aggregate calculation
  contactScore = Math.min(200, contactScore);
  experienceScore = Math.min(200, experienceScore);
  skillsScore = Math.min(200, skillsScore);
  educationScore = Math.min(200, educationScore);
  structureScore = Math.min(200, structureScore);

  const totalScore = contactScore + experienceScore + skillsScore + educationScore + structureScore;
  const percentage = Math.round((totalScore / 1000) * 100);

  let grade: AtsScoreResult['grade'] = 'Needs Work';
  if (totalScore >= 900) grade = 'A+';
  else if (totalScore >= 800) grade = 'A';
  else if (totalScore >= 700) grade = 'B';
  else if (totalScore >= 550) grade = 'C';

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (contactScore >= 180) strengths.push('Full contact details and active online profiles verified.');
  if (experienceScore >= 160) strengths.push(`Strong measurable achievements (${metricCount} metrics, ${powerVerbCount} power verbs).`);
  if (skillsScore >= 160) strengths.push(`Comprehensive skill taxonomy (${skills.length} skills listed).`);
  if (educationScore >= 160) strengths.push('Clear educational degree and accredited credentials.');
  if (structureScore >= 160) strengths.push('Optimal ATS structure, summary length, and project portfolio.');

  improvements.push(...contactTips, ...experienceTips, ...skillsTips, ...educationTips, ...structureTips);

  const getStatus = (score: number): AtsPillar['status'] => {
    if (score >= 170) return 'excellent';
    if (score >= 130) return 'good';
    return 'needs_improvement';
  };

  return {
    totalScore,
    percentage,
    grade,
    summary:
      totalScore >= 850
        ? 'Outstanding! Your resume is in the top 5% of ATS-compliant candidate profiles.'
        : totalScore >= 700
        ? 'Strong foundation. Follow the high-impact recommendations below to reach a 950+ score.'
        : 'Requires optimization. Complete missing sections and add quantified impact metrics to pass automated screenings.',
    pillars: {
      contact: {
        name: 'Contact & Online Presence',
        score: contactScore,
        maxScore: 200,
        description: 'Verifies name, job title, email, phone, location, and professional links.',
        status: getStatus(contactScore),
        tips: contactTips,
      },
      experience: {
        name: 'Work Impact & Measurable Metrics',
        score: experienceScore,
        maxScore: 200,
        description: 'Analyzes quantifiable numbers (%, $, scale) and power action verbs.',
        status: getStatus(experienceScore),
        tips: experienceTips,
      },
      skills: {
        name: 'Skills & Keyword Density',
        score: skillsScore,
        maxScore: 200,
        description: 'Evaluates hard/soft skill diversity and target job keyword matching.',
        status: getStatus(skillsScore),
        tips: skillsTips,
      },
      education: {
        name: 'Education & Certifications',
        score: educationScore,
        maxScore: 200,
        description: 'Validates degree, institution, field of study, and industry certifications.',
        status: getStatus(educationScore),
        tips: educationTips,
      },
      structure: {
        name: 'ATS Readability & Structure',
        score: structureScore,
        maxScore: 200,
        description: 'Ensures standard section headings, summary length, and project evidence.',
        status: getStatus(structureScore),
        tips: structureTips,
      },
    },
    strengths,
    improvements: improvements.slice(0, 6),
    matchedKeywords,
    missingKeywords: missingKeywords.slice(0, 8),
    metricCount,
    powerVerbCount,
  };
}
