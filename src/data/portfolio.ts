export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: 'full-time' | 'internship';
  employmentLabel: string;
  track: string;
  period: string;
  bullets: string[];
  technologies: string[];
}

export type ProjectCategory = 'All' | 'CRM & Backend' | 'Web Applications';

export interface ArchitectureStep {
  layer: string;
  component: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  overview: string;
  contribution: string;
  techStack: string[];
  imagePath: string;
  imageAlt: string;
  liveUrl: string;
  liveLabel?: string;
  githubUrl: string;
}

export interface SkillEntry {
  name: string;
  primary?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillEntry[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period?: string;
}

export const PROFILE = {
  name: 'Kotte Sai Sree Lasya',
  shortBrand: 'Kotte Sai Sree Lasya',
  title: 'Python Full Stack Developer | Django | Flask | REST APIs | SQL',
  availability: 'Open to Software Development Opportunities',
  summary:
    'Python Full Stack Developer with 1.5+ years of experience building CRM systems, REST APIs, and SQL-backed web applications in Django and Flask.',
  aboutParagraph:
    'I specialize in backend and full-stack engineering with Python, Django, and Flask—designing clean REST APIs, writing optimized MySQL and SQL queries, and maintaining reliable production CRM modules. Across my current role at Axivolt Green Energy and prior internship at Ultrakey IT Solutions, I have delivered tested, well-documented application features across the full SDLC.',
  email: 'kottesaisreelasya@gmail.com',
  phone: '+91-7981391412',
  phoneHref: 'tel:+917981391412',
  whatsappUrl:
    'https://wa.me/917981391412?text=Hi%20Sai%20Sree%20Lasya%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.',
  linkedin: 'https://www.linkedin.com/in/saisreelasya/',
  github: 'https://github.com/KSaiSreeLasya',
  resumeUrl: '/assets/aistudio/K_SAI_SREE_LASYA__ASSOCIATE_SOFTWARE___5b21b498.pdf',
  resumeFileName: 'Kotte_Sai_Sree_Lasya_Resume.pdf',
  heroImage: '/assets/aistudio/image_b2982f4b.png',
  heroImageAlt: 'Transparent studio portrait of Kotte Sai Sree Lasya in an olive-green kurta',
  brandMark: '/assets/aistudio/brand-mark.webp',
};

export const HERO_METRICS = [
  {
    value: 'Python & Django',
    label: 'Core Backend Engineering',
    detail: 'Structured server-side application modules, business logic, and custom CRM components.',
  },
  {
    value: 'Flask & REST APIs',
    label: 'Service & API Integration',
    detail: 'Clean RESTful endpoints connecting frontend workflows with backend data services.',
  },
  {
    value: 'MySQL & SQL',
    label: 'Database Design & Query Tuning',
    detail: 'Relational schema design, query optimization, and Supabase-backed data features.',
  },
  {
    value: 'SDLC & QA',
    label: 'Unit Testing & Maintainability',
    detail: 'Verification with PyTest and Unittest, root-cause debugging, and technical documentation.',
  },
];

export const SNAPSHOT_HIGHLIGHTS = [
  {
    title: 'Production CRM & Business Modules',
    description:
      'Building and maintaining internal CRM subsystems and customer workflows at Axivolt Green Energy.',
  },
  {
    title: 'End-to-End Web Application Delivery',
    description:
      'Shipping responsive Python-backed web portals from functional requirements through cross-browser QA.',
  },
  {
    title: 'Structured Engineering Workflow',
    description:
      'Applying Agile practices, GitHub version control, and AI productivity tools for clean refactoring.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'axivolt',
    role: 'Software Developer',
    company: 'Axivolt Green Energy',
    employmentType: 'full-time',
    employmentLabel: 'Current Role · Full-Time',
    track: 'Python Full Stack Development',
    period: 'Mar 2025 – Present',
    bullets: [
      'Develop and maintain core CRM application modules supporting day-to-day business workflows and customer records using Python, Django, and Flask.',
      'Build database-driven features and RESTful backend endpoints aligned with internal operational requirements.',
      'Write and optimize MySQL and SQL queries to support reliable data retrieval and multi-module CRM reporting.',
      'Strengthen release reliability through root-cause debugging, unit testing, technical documentation, and AI-assisted code refactoring across SDLC releases.',
    ],
    technologies: ['Python', 'Django', 'Flask', 'REST APIs', 'MySQL', 'SQL', 'PyTest', 'Unittest', 'GitHub'],
  },
  {
    id: 'ultrakey',
    role: 'Intern',
    company: 'Ultrakey IT Solutions',
    employmentType: 'internship',
    employmentLabel: 'Internship · 6 Months',
    track: 'Python Full Stack Development',
    period: 'Oct 2024 – Mar 2025',
    bullets: [
      'Developed responsive web application features and customized modules tailored to client functional specifications.',
      'Worked across frontend and backend components, wrote SQL queries, and delivered production-ready bug fixes and updates within scheduled cycles.',
    ],
    technologies: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript', 'GitHub'],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'CRM & Backend',
  'Web Applications',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'axivolt-crm',
    title: 'Axivolt.in',
    subtitle: 'Website and CRM',
    category: 'CRM & Backend',
    overview:
      'Production website and custom internal CRM built with Python to manage customer records, user access, and daily business workflows at Axivolt Green Energy.',
    contribution:
      'Built and maintained CRM modules, RESTful backend endpoints, and optimized SQL queries; resolved production defects and maintained technical documentation.',
    techStack: ['Python', 'Django', 'Flask', 'REST APIs', 'SQL', 'HTML/CSS', 'JavaScript'],
    imagePath: '/assets/aistudio/image_ea066e1a.png',
    imageAlt: 'Axivolt.in solar energy website and CRM platform displayed on a laptop screen',
    liveUrl: 'https://axivolt.in/',
    liveLabel: 'Visit Website',
    githubUrl: 'https://github.com/KSaiSreeLasya/axivolt--1234',
  },
  {
    id: 'sree-hanuman-travels',
    title: 'Sree Hanuman Travels, Kadapa',
    subtitle: 'Travel Website',
    category: 'Web Applications',
    overview:
      'Responsive travel and fleet showcase website built to client specifications for smooth browsing and inquiries across desktop and mobile devices.',
    contribution:
      'Developed full-stack web components, performed unit testing and cross-browser checks, and handled ongoing production code updates.',
    techStack: ['Python', 'HTML', 'CSS', 'JavaScript'],
    imagePath: '/assets/aistudio/image_8c7bde34.png',
    imageAlt: 'Sree Hanuman Travels Kadapa booking website displayed on a laptop screen',
    liveUrl: 'https://sreehanumantravels.co.in/',
    githubUrl: 'https://github.com/KSaiSreeLasya/travels--n1',
  },
  {
    id: 'jahnavis-kitchen',
    title: "Jahnavi's Kitchen",
    subtitle: 'Cloud Kitchen Website',
    category: 'Web Applications',
    overview:
      'Customer-facing cloud kitchen web application featuring a responsive menu storefront and integrated direct ordering workflows.',
    contribution:
      'Engineered the responsive frontend and Python-backed ordering flow end to end, with regular feature updates and maintenance.',
    techStack: ['Python', 'HTML', 'CSS', 'JavaScript'],
    imagePath: '/assets/aistudio/image_3ea5cbc0.png',
    imageAlt: "Jahnavi's Kitchen cloud kitchen ordering website displayed on a laptop screen",
    liveUrl: 'https://jahnavi-s-kitchen.onrender.com/',
    githubUrl: 'https://github.com/KSaiSreeLasya/Jahnavi-s-Kitchen',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core development languages',
    items: [
      { name: 'Python', primary: true },
      { name: 'Java' },
      { name: 'JavaScript' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Frameworks & architecture',
    items: [
      { name: 'Django', primary: true },
      { name: 'Flask', primary: true },
      { name: 'Database Architecture' },
    ],
  },
  {
    id: 'apis',
    title: 'APIs',
    subtitle: 'Service interfaces',
    items: [
      { name: 'REST APIs', primary: true },
      { name: 'API Integration' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational schemas & queries',
    items: [
      { name: 'SQL', primary: true },
      { name: 'MySQL', primary: true },
      { name: 'Supabase' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive web interfaces',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'Responsive UI' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Workflow & version control',
    items: [
      { name: 'GitHub' },
      { name: 'VS Code' },
      { name: 'Agile & SDLC' },
      { name: 'AI Tools & Agents' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    subtitle: 'Verification & code quality',
    items: [
      { name: 'PyTest' },
      { name: 'Unittest' },
      { name: 'Debugging' },
      { name: 'Technical Documentation' },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech — Digital Techniques for Design and Planning',
    institution: 'Dr. YSR Architecture and Fine Arts University',
    period: '2021–2025',
    scoreLabel: 'CGPA',
    scoreValue: '9.2',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (MPC)',
    institution: 'Sri Gayatri Junior College',
    period: '2019–2021',
    scoreLabel: 'Percentage',
    scoreValue: '96%',
  },
  {
    id: 'matriculation',
    degree: 'Matriculation',
    institution: 'New Horizon E.M. High School',
    period: '2018–2019',
    scoreLabel: 'CGPA',
    scoreValue: '10.0',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-os',
    title: 'Introduction to Operating System',
    issuer: 'NPTEL',
    period: 'Jul 2023 – Sep 2023',
  },
  {
    id: 'be10x-ai',
    title: 'AI Tool Workshop — Microsoft Office using AI Tools',
    issuer: 'Be10x',
  },
];
