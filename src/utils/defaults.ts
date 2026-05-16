import { nanoid } from 'nanoid'
import type { ResumeData } from '../types/resume'

export const defaultResumeData: ResumeData = {
  personal: {
    firstName: 'Alex',
    lastName:  'Johnson',
    title:     'Senior Full-Stack Developer',
    email:     'alex.johnson@example.com',
    phone:     '+1 (555) 123-4567',
    location:  'San Francisco, CA',
    website:   'alexjohnson.dev',
    linkedin:  'linkedin.com/in/alexjohnson',
    github:    'github.com/alexjohnson',
    photo:     '',
  },

  summary:
    'Passionate full-stack engineer with 6+ years building scalable, high-performance web applications. ' +
    'Expert in React, Node.js, and cloud-native architectures. Strong advocate for clean code, ' +
    'TDD, and exceptional developer experience. Proven track record of delivering measurable business impact.',

  experience: [
    {
      id:       nanoid(),
      company:  'Tech Solutions Inc.',
      position: 'Senior Full-Stack Developer',
      startDate:'2021-03',
      endDate:  '',
      current:  true,
      location: 'San Francisco, CA',
      achievements: [
        { id: nanoid(), text: 'Led migration from monolith to microservices; cut deployment time 60% and improved MTTR by 45%' },
        { id: nanoid(), text: 'Architected real-time data pipeline serving 2M+ daily active users at 99.97% uptime' },
        { id: nanoid(), text: 'Mentored team of 4 engineers and established code-review culture that halved bug-escape rate' },
      ],
    },
    {
      id:       nanoid(),
      company:  'StartUp Hub',
      position: 'Frontend Developer',
      startDate:'2019-06',
      endDate:  '2021-02',
      current:  false,
      location: 'Remote',
      achievements: [
        { id: nanoid(), text: 'Built shared React component library adopted across 6 product squads, saving ~200 hrs/qtr' },
        { id: nanoid(), text: 'Improved core web Lighthouse score from 62 → 96 via code-splitting and lazy loading' },
      ],
    },
  ],

  education: [
    {
      id:          nanoid(),
      institution: 'University of California, Berkeley',
      degree:      "Bachelor's of Science",
      field:       'Computer Science',
      startDate:   '2015-09',
      endDate:     '2019-05',
      gpa:         '3.8 / 4.0',
      description: "Dean's List four consecutive semesters · President, ACM Student Chapter",
    },
  ],

  skills: [
    { id: nanoid(), name: 'JavaScript / TypeScript', level: 92, category: 'Languages' },
    { id: nanoid(), name: 'React / Next.js',          level: 90, category: 'Frameworks' },
    { id: nanoid(), name: 'Node.js / Express',        level: 85, category: 'Backend' },
    { id: nanoid(), name: 'PostgreSQL / Redis',       level: 78, category: 'Databases' },
    { id: nanoid(), name: 'AWS / Docker / K8s',       level: 72, category: 'DevOps' },
    { id: nanoid(), name: 'Python',                   level: 68, category: 'Languages' },
  ],

  languages: [
    { id: nanoid(), name: 'English', level: 'Native'       },
    { id: nanoid(), name: 'Spanish', level: 'Intermediate' },
  ],

  certifications: [
    {
      id:           nanoid(),
      name:         'AWS Certified Solutions Architect – Associate',
      issuer:       'Amazon Web Services',
      date:         '2023-06',
      credentialId: 'ABC-123456',
      url:          'aws.amazon.com/certification',
    },
  ],

  projects: [
    {
      id:           nanoid(),
      name:         'OpenMetrics Dashboard',
      description:  'Open-source real-time analytics dashboard; 500+ GitHub stars, used by 30+ companies',
      url:          'github.com/alex/openmetrics',
      technologies: 'React, D3.js, WebSockets, Go, PostgreSQL',
      startDate:    '2022-04',
      endDate:      '2023-01',
    },
  ],

  sections: [
    { id: 'summary',        label: 'Professional Summary', icon: 'AlignLeft',    enabled: true, order: 0 },
    { id: 'experience',     label: 'Work Experience',      icon: 'Briefcase',    enabled: true, order: 1 },
    { id: 'education',      label: 'Education',            icon: 'GraduationCap',enabled: true, order: 2 },
    { id: 'skills',         label: 'Skills',               icon: 'Zap',          enabled: true, order: 3 },
    { id: 'projects',       label: 'Projects',             icon: 'FolderOpen',   enabled: true, order: 4 },
    { id: 'certifications', label: 'Certifications',       icon: 'Award',        enabled: true, order: 5 },
    { id: 'languages',      label: 'Languages',            icon: 'Globe',        enabled: true, order: 6 },
  ],

  theme: {
    primaryColor: '#2563eb',
    accentColor:  '#7c3aed',
    fontFamily:   'inter',
    fontSize:     'md',
    lineSpacing:  'normal',
  },

  template: 'modern',
}
