import type { ResumeData, ThemeConfig } from '../types/resume';

export const initialThemeConfig: ThemeConfig = {
  template: 'modern',
  primaryColor: '#2563eb', // Blue-600
  font: 'inter',
  spacing: 'normal',
  showPhoto: false,
  sectionOrder: [
    'summary',
    'experience',
    'skills',
    'projects',
    'education',
    'certifications',
    'custom'
  ]
};

export const sampleResumeData: ResumeData = {
  personalInfo: {
    fullName: 'Alex Morgan',
    title: 'Senior Full-Stack Software Engineer',
    email: 'alex.morgan.dev@example.com',
    phone: '+1 (555) 349-8201',
    location: 'San Francisco, CA',
    website: 'https://alexmorgan.tech',
    linkedin: 'linkedin.com/in/alexmorgandev',
    github: 'github.com/alexmorgandev',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    summary: 'Results-driven Senior Full-Stack Engineer with 7+ years of experience designing, architecting, and scaling high-throughput web applications and cloud-native systems. Proven track record of spearheading distributed microservices, reducing cloud latency by 45%, and leading high-performing agile engineering teams to deliver enterprise SaaS platforms.'
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'TechFlow Solutions',
      position: 'Staff / Lead Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2022-03',
      endDate: '',
      isCurrent: true,
      highlights: [
        'Architected real-time analytics streaming engine utilizing React, TypeScript, Node.js, and Apache Kafka, processing 12M+ events daily with 99.99% uptime.',
        'Migrated monolith backend to containerized Docker & Kubernetes microservices on AWS, reducing deployment cycle times by 60% and compute costs by $80k/yr.',
        'Mentored and coached 8 junior and mid-level software engineers through code reviews, design docs, and pair-programming sessions.'
      ]
    },
    {
      id: 'exp-2',
      company: 'Nexus Scale Inc.',
      position: 'Senior Full Stack Developer',
      location: 'Austin, TX (Remote)',
      startDate: '2019-06',
      endDate: '2022-02',
      isCurrent: false,
      highlights: [
        'Spearheaded the redesign of core customer portal using Next.js, Tailwind CSS, and GraphQL, accelerating page load speeds (LCP) by 55%.',
        'Implemented end-to-end payment billing workflows with Stripe API & Webhooks, handling $4M+ monthly transaction volume with zero loss.',
        'Collaborated closely with UX designers and product managers to define roadmaps and deliver 14 high-impact feature releases ahead of schedule.'
      ]
    },
    {
      id: 'exp-3',
      company: 'Apex Digital Labs',
      position: 'Software Engineer',
      location: 'Seattle, WA',
      startDate: '2017-08',
      endDate: '2019-05',
      isCurrent: false,
      highlights: [
        'Developed robust RESTful APIs in Python (FastAPI/Django) and PostgreSQL, handling user authentication, rate limiting, and data encryption.',
        'Automated CI/CD deployment pipelines using GitHub Actions, decreasing broken builds by 75%.'
      ]
    }
  ],
  educations: [
    {
      id: 'edu-1',
      institution: 'University of Washington',
      degree: 'Bachelor of Science in Computer Science',
      fieldOfStudy: 'Software Engineering & Distributed Systems',
      location: 'Seattle, WA',
      startDate: '2013-09',
      endDate: '2017-06',
      isCurrent: false,
      gpa: '3.85 / 4.0',
      honors: 'Magna Cum Laude, Dean\'s List'
    }
  ],
  skills: [
    { id: 'sk-1', name: 'TypeScript / JavaScript', category: 'Technical', level: 'Expert' },
    { id: 'sk-2', name: 'React / Next.js', category: 'Technical', level: 'Expert' },
    { id: 'sk-3', name: 'Node.js / Express', category: 'Technical', level: 'Expert' },
    { id: 'sk-4', name: 'Python / FastAPI', category: 'Technical', level: 'Advanced' },
    { id: 'sk-5', name: 'PostgreSQL / Redis / MongoDB', category: 'Technical', level: 'Advanced' },
    { id: 'sk-6', name: 'Docker / Kubernetes', category: 'Tools & Frameworks', level: 'Advanced' },
    { id: 'sk-7', name: 'AWS (ECS, Lambda, S3, RDS)', category: 'Tools & Frameworks', level: 'Advanced' },
    { id: 'sk-8', name: 'Tailwind CSS / UI Systems', category: 'Tools & Frameworks', level: 'Expert' },
    { id: 'sk-9', name: 'GraphQL & REST APIs', category: 'Tools & Frameworks', level: 'Expert' },
    { id: 'sk-10', name: 'Agile Leadership & Mentorship', category: 'Soft Skills', level: 'Expert' },
    { id: 'sk-11', name: 'System Architecture Design', category: 'Soft Skills', level: 'Advanced' },
    { id: 'sk-12', name: 'English (Native)', category: 'Languages', level: 'Expert' },
    { id: 'sk-13', name: 'Spanish (Conversational)', category: 'Languages', level: 'Intermediate' }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'CloudPulse - Distributed APM Dashboard',
      role: 'Creator & Lead Developer',
      liveUrl: 'https://cloudpulse-demo.app',
      githubUrl: 'https://github.com/alexmorgandev/cloudpulse',
      startDate: '2023-01',
      endDate: '2023-08',
      technologies: ['React', 'TypeScript', 'Tailwind', 'Go', 'TimescaleDB', 'Prometheus'],
      highlights: [
        'Created open-source application performance monitoring tool tracking server metrics and alerting in real time.',
        'Garnered 1,400+ GitHub stars and over 5,000 monthly active users across developer communities.'
      ]
    },
    {
      id: 'proj-2',
      title: 'DocuSync - Collaborative Markdown Workspace',
      role: 'Full Stack Engineer',
      liveUrl: 'https://docusync.dev',
      githubUrl: 'https://github.com/alexmorgandev/docusync',
      startDate: '2021-04',
      endDate: '2021-11',
      technologies: ['Next.js', 'WebSockets', 'CRDTs', 'Redis', 'Tailwind'],
      highlights: [
        'Built real-time collaborative documentation editor supporting conflict-free text sync across concurrent writers.',
        'Achieved sub-20ms synchronization latency across global server edges.'
      ]
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect – Professional',
      issuer: 'Amazon Web Services',
      issueDate: '2023-05',
      expiryDate: '2026-05',
      credentialUrl: 'https://aws.amazon.com/verification'
    },
    {
      id: 'cert-2',
      name: 'Certified Kubernetes Administrator (CKA)',
      issuer: 'Linux Foundation / CNCF',
      issueDate: '2022-10',
      credentialUrl: 'https://www.cncf.io/certification/cka/'
    }
  ],
  customSections: [
    {
      id: 'cust-1',
      title: 'Publications & Speaking',
      items: [
        {
          id: 'cust-item-1',
          title: 'Scaling Distributed Microservices to 10M QPS',
          subtitle: 'Keynote Speaker at React & Cloud Summit 2023',
          date: '2023-09',
          description: 'Delivered a 45-minute deep dive on event-driven architectures, caching strategies, and telemetry best practices.'
        }
      ]
    }
  ]
};

export const emptyResumeData: ResumeData = {
  personalInfo: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    photoUrl: '',
    summary: ''
  },
  experiences: [],
  educations: [],
  skills: [],
  projects: [],
  certifications: [],
  customSections: []
};
