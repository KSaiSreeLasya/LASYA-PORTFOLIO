export interface ExperienceArea {
  area: string;
  points: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: 'full-time' | 'internship';
  employmentLabel: string;
  track: string;
  period: string;
  location?: string;
  areas: ExperienceArea[];
  achievements: string[];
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
  objective: string;
  overview: string;
  problemSolved: string;
  keyFeatures: string[];
  contribution: string;
  architectureFlow: ArchitectureStep[];
  techStack: string[];
  imagePath: string;
  imageAlt: string;
  liveUrl: string;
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
  description?: string;
}

export const PROFILE = {
  name: 'Kotte Sai Sree Lasya',
  shortBrand: 'Kotte Sai Sree Lasya',
  title: 'Python Full Stack Developer | Django | Flask | REST APIs | SQL',
  availability: 'Open to Software Development Opportunities',
  summary:
    'Python Full Stack Developer with 1.5+ years of production experience developing CRM systems, RESTful APIs, and database-driven web applications using Python, Django, Flask, MySQL, and SQL.',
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
  heroImage: '/assets/aistudio/Gemini_Generated_Image_2ctnli2ctnli2ctn_af03a4e1.png',
  heroImageWebp: '/assets/aistudio/hero-portrait.webp',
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
    areas: [
      {
        area: 'CRM & Backend Engineering',
        points: [
          'Develop and maintain CRM application modules and custom information-system components using Python, Django, and Flask.',
          'Build database-driven business workflows and RESTful backend functionality aligned with internal operational requirements.',
        ],
      },
      {
        area: 'Database & SQL Optimization',
        points: [
          'Author and optimize MySQL and SQL queries to support reliable data retrieval and multi-module CRM reporting.',
        ],
      },
      {
        area: 'Testing, Debugging & Documentation',
        points: [
          'Troubleshoot defects, debug application issues, and execute unit testing across SDLC releases.',
          'Maintain technical documentation and leverage AI productivity tools to assist code refactoring and feature updates.',
        ],
      },
    ],
    achievements: [
      'Delivered and maintained core CRM application modules supporting day-to-day business workflows and customer records.',
      'Strengthened release reliability through systematic debugging, SQL query tuning, and unit test coverage.',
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
    areas: [
      {
        area: 'Full-Stack Web Feature Development',
        points: [
          'Developed responsive web application features and customized modules tailored to client functional specifications.',
        ],
      },
      {
        area: 'SQL Integration & Maintenance',
        points: [
          'Worked across frontend and backend components, wrote SQL queries, and supported ongoing maintenance, feature updates, and bug fixes.',
        ],
      },
    ],
    achievements: [
      'Contributed production-ready UI and backend modules across client web projects within scheduled delivery cycles.',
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
    subtitle: 'CRM Development & Maintenance',
    category: 'CRM & Backend',
    objective:
      'Centralize customer data management, user access workflows, and internal operations into a maintainable CRM system.',
    overview:
      'Custom CRM sub-systems and information-system modules engineered in Python to streamline business workflows at Axivolt Green Energy.',
    problemSolved:
      'Replaced disconnected operational tracking with structured, SQL-backed CRM workflows and consistent user management.',
    keyFeatures: [
      'Custom CRM sub-systems and information-system components',
      'RESTful backend endpoints and user management integration',
      'Optimized SQL queries for structured customer data handling',
      'Defect troubleshooting and technical documentation for maintainability',
    ],
    contribution:
      'Designed and assembled core CRM components, developed RESTful backend functionality, tuned SQL queries, resolved defects, and wrote technical documentation.',
    architectureFlow: [
      { layer: 'Frontend UI', component: 'HTML/CSS & JavaScript Views' },
      { layer: 'API Layer', component: 'RESTful Endpoints (Django / Flask)' },
      { layer: 'Core Logic', component: 'Python CRM Subsystems & Auth' },
      { layer: 'Database', component: 'Optimized MySQL / SQL Schema' },
    ],
    techStack: ['Python', 'Django', 'Flask', 'REST APIs', 'SQL', 'HTML/CSS', 'JavaScript'],
    imagePath: '/assets/aistudio/image_ea066e1a.png',
    imageAlt: 'Axivolt.in solar energy CRM platform displayed on a laptop screen',
    liveUrl: 'https://axivolt.in/',
    githubUrl: 'https://github.com/KSaiSreeLasya/axivolt--1234',
  },
  {
    id: 'sree-hanuman-travels',
    title: 'Sree Hanuman Travels, Kadapa',
    subtitle: 'Travel Website',
    category: 'Web Applications',
    objective:
      'Deliver a dependable, responsive web portal allowing regional travelers to explore fleet options and submit travel inquiries from any device.',
    overview:
      'Full-stack travel and fleet showcase application built to client specifications for consistent cross-device usability.',
    problemSolved:
      'Gave travelers in Kadapa clear access to vehicle offerings and booking information across both desktop and mobile browsers.',
    keyFeatures: [
      'Responsive desktop and mobile fleet presentation',
      'Client-specified booking and travel inquiry components',
      'Cross-browser layout verification prior to launch',
      'Unit-tested modules with ongoing production maintenance',
    ],
    contribution:
      'Built responsive full-stack web components based on client specifications, executed unit testing and cross-browser checks, and handled production code updates.',
    architectureFlow: [
      { layer: 'Client UI', component: 'Responsive HTML, CSS & JS' },
      { layer: 'Routing & Logic', component: 'Python Web Handlers' },
      { layer: 'Verification', component: 'Unit & Cross-Browser Testing' },
      { layer: 'Deployment', component: 'Live Production Portal' },
    ],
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
    objective:
      'Create a direct customer-facing storefront with seamless menu browsing and integrated food-ordering workflows.',
    overview:
      'End-to-end cloud kitchen web application featuring responsive storefront views and integrated ordering functionality.',
    problemSolved:
      'Simplified direct online menu discovery and order submission across mobile and desktop screens without third-party clutter.',
    keyFeatures: [
      'Customer-facing menu presentation and responsive UI',
      'Integrated end-to-end ordering workflow',
      'Consistent usability across mobile and desktop viewports',
      'Regular feature updates and application maintenance',
    ],
    contribution:
      'Engineered the customer-facing frontend and Python-backed ordering workflows end to end, ensuring responsive layout behavior and regular updates.',
    architectureFlow: [
      { layer: 'Storefront UI', component: 'Responsive Menu & Cart Views' },
      { layer: 'Order Workflow', component: 'Python Backend Request Logic' },
      { layer: 'Validation', component: 'End-to-End Ordering Checks' },
      { layer: 'Hosting', component: 'Live Cloud Web Deployment' },
    ],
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
    subtitle: 'Frameworks & system design',
    items: [
      { name: 'Django', primary: true },
      { name: 'Flask', primary: true },
      { name: 'Database Architecture' },
      { name: 'Subsystem Integration' },
    ],
  },
  {
    id: 'apis',
    title: 'APIs',
    subtitle: 'Service interfaces & modularity',
    items: [
      { name: 'REST APIs', primary: true },
      { name: 'API Integration' },
      { name: 'Component Design' },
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
    description:
      'Leveraged AI tools to enhance productivity through task automation, insights, document formatting, text prediction, data analysis, and smart assistance.',
  },
];
