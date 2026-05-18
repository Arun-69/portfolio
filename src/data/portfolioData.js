// src/data/portfolioData.js
import project1 from '../assets/image/project1.png'
import project2 from '../assets/image/project2.png'
// import project3 from '../assets/image/project3.png'

export const personalInfo = {
  name: 'Arun K',
  role: 'Full Stack Engineer',
  tagline: 'Building scalable web applications with modern tech stacks',
  email: 'arunkaruppaiya.m@gmail.com',
  phone: '+91 8940950026',
  location: 'Perambalur, Tamil Nadu',
  github: 'https://github.com',
  linkedin: 'https://www.linkedin.com/in/arun89/',
  portfolio: '#',
  about: `Full Stack Engineer with 1+ year of experience building scalable web applications using React.js, Node.js, FastAPI, and PostgreSQL. Experienced in REST API development, frontend-backend integration, authentication systems, Docker-based deployment workflows, and responsive UI development. Strong understanding of modern web technologies, API optimization, and real-time application features.`,
};

export const stats = [
  { label: 'Years Experience', value: 1, suffix: '+' },
  { label: 'Projects Completed', value: 5, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
  { label: 'Commits', value: 500, suffix: '+' },
];

export const skills = {
  Frontend: [
    { name: 'React.js',     icon: 'SiReact',         color: '#61DAFB', level: 90, desc: 'Building dynamic, component-based UIs with hooks, context, and advanced state management patterns.' },
    { name: 'JavaScript',   icon: 'SiJavascript',    color: '#F7DF1E', level: 88, desc: 'Core language for web development — ES6+, async/await, closures, event loop, and DOM manipulation.' },
    { name: 'TypeScript',   icon: 'SiTypescript',    color: '#3178C6', level: 75, desc: 'Strongly-typed JavaScript for scalable codebases with interfaces, generics, and compile-time error catching.' },
    { name: 'HTML5',        icon: 'SiHtml5',         color: '#E34F26', level: 92, desc: 'Semantic markup, accessibility, forms, canvas, and modern HTML5 APIs for rich web experiences.' },
    { name: 'CSS3',         icon: 'SiCss3',          color: '#1572B6', level: 85, desc: 'Responsive layouts with Flexbox, Grid, animations, transitions, and custom properties.' },
    { name: 'Tailwind CSS', icon: 'SiTailwindcss',   color: '#06B6D4', level: 88, desc: 'Utility-first CSS framework for rapid, consistent, and responsive UI development.' },
    { name: 'Bootstrap',    icon: 'SiBootstrap',     color: '#7952B3', level: 80, desc: 'Component library for responsive grids, modals, navbars, and cross-browser consistent styling.' },
    { name: 'Ant Design',   icon: 'SiAntdesign',     color: '#0170FE', level: 82, desc: 'Enterprise-grade React UI library with rich components like tables, forms, modals, and date pickers.' },
  ],
  Backend: [
    { name: 'Node.js',    icon: 'SiNodedotjs', color: '#339933', level: 83, desc: 'Server-side JavaScript runtime for building fast, scalable network applications and REST APIs.' },
    { name: 'Express.js', icon: 'SiExpress',   color: '#ffffff', level: 80, desc: 'Minimal and flexible Node.js web framework for building APIs, middleware, and server-side routing.' },
    { name: 'FastAPI',    icon: 'SiFastapi',   color: '#009688', level: 85, desc: 'High-performance Python framework for building APIs with automatic docs, type validation, and async support.' },
  ],
  Database: [
    { name: 'PostgreSQL', icon: 'SiPostgresql', color: '#336791', level: 82, desc: 'Powerful open-source relational database with advanced SQL, JSONB support, and excellent performance.' },
    { name: 'MongoDB',    icon: 'SiMongodb',    color: '#47A248', level: 75, desc: 'NoSQL document database for flexible, scalable data storage with aggregation pipelines.' },
    { name: 'MySQL',      icon: 'SiMysql',      color: '#4479A1', level: 78, desc: 'Widely-used relational database for structured data, complex queries, and transactional operations.' },
  ],
  Tools: [
    { name: 'Git',     icon: 'SiGit',              color: '#F05032', level: 88, desc: 'Version control system for tracking code changes, branching, merging, and collaborative development.' },
    { name: 'GitHub',  icon: 'SiGithub',           color: '#ffffff', level: 88, desc: 'Remote repository hosting with pull requests, actions CI/CD, project boards, and code reviews.' },
    { name: 'Docker',  icon: 'SiDocker',           color: '#2496ED', level: 75, desc: 'Containerization platform for consistent deployment across environments using Dockerfiles and Compose.' },
    { name: 'Postman', icon: 'SiPostman',          color: '#FF6C37', level: 85, desc: 'API testing and documentation tool for designing, testing, and debugging REST endpoints.' },
    { name: 'VS Code', icon: 'SiVisualstudiocode', color: '#007ACC', level: 92, desc: 'Primary code editor with extensions, debugging, IntelliSense, and Git integration for daily development.' },
  ],
  Concepts: [
    { name: 'JWT Auth',    icon: 'SiJsonwebtokens', color: '#d63aff', level: 88, desc: 'Stateless authentication using signed tokens for secure, scalable user session management.' },
    { name: 'OAuth',       icon: 'SiOauth',         color: '#EB5424', level: 80, desc: 'Open authorization protocol for secure third-party login and delegated access flows.' },
    // { name: 'RBAC',        icon: 'SiShield',        color: '#00d4ff', level: 82, desc: 'Role-Based Access Control for fine-grained permission management across users and resources.' },
    { name: 'WebSockets',  icon: 'SiSocketdotio',   color: '#22c55e', level: 78, desc: 'Full-duplex communication protocol for real-time features like live logs, chat, and notifications.' },
    { name: 'REST APIs',   icon: 'SiOpenapi',       color: '#6BA539', level: 90, desc: 'Designing and consuming RESTful services with proper HTTP methods, status codes, and JSON contracts.' },
  ],
};

export const experience = [
  {
    id: 1,
    company: 'Cloud Garage LPP',
    role: 'Full Stack Engineer',
    period: 'May 2025 – Present',
    location: 'Perambalur',
    type: 'Full-time',
    color: '#6c63ff',
    responsibilities: [
      'Developed scalable web applications using React.js and FastAPI for internal and client-facing systems.',
      'Built and integrated RESTful APIs for seamless frontend-backend communication.',
      'Implemented JWT/OAuth authentication and role-based access control for secure access management.',
      'Integrated PostgreSQL databases and optimized API workflows for improved performance.',
      'Developed WebSocket-based real-time log monitoring features for infrastructure visibility.',
      'Collaborated with Agile development teams for feature delivery and system enhancements.',
    ],
    tech: ['React.js', 'FastAPI', 'PostgreSQL', 'Docker', 'JWT', 'WebSockets'],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Infrastructure Automation Dashboard',
    period: 'Jan 2026 – Present',
    client: 'Internal',
    status: 'Active',
    description: 'An internal dashboard for creating and managing cloud infrastructure resources with provisioning workflows, real-time log monitoring, and automation APIs.',
    longDesc: 'Built an internal cloud infrastructure management dashboard featuring React.js frontend provisioning workflows, FastAPI backend automation, real-time WebSocket log monitoring, and robust error handling for reliable infrastructure operations.',
    tech: ['React.js', 'FastAPI', 'Python', 'WebSockets', 'PostgreSQL', 'Docker'],
    color: '#6c63ff',
    gradient: 'from-purple-600 to-blue-500',
    github: '#',
    demo: '#',
    // Replace with your actual project screenshot URL or local path like /projects/project1.png
    screenshot: project1,
    features: ['Cloud resource provisioning', 'Real-time WebSocket monitoring', 'FastAPI automation APIs', 'Validation & error handling'],
  },
  {
    id: 2,
    title: 'TVK People Connect',
    period: 'Sep 2025 – Dec 2025',
    client: 'TVK, Perambalur',
    status: 'Completed',
    description: 'Admin and agent dashboards with Exotel API integration for call handling, JWT authentication, and Docker-ready backend for a citizen support system.',
    longDesc: 'Responsive admin and agent dashboards built for TVK with Exotel API integration for call management, JWT-based secure authentication, Docker deployment readiness, and ticket management workflows.',
    tech: ['React.js', 'Node.js', 'Exotel API', 'JWT', 'Docker', 'PostgreSQL'],
    color: '#00d4ff',
    gradient: 'from-cyan-500 to-teal-500',
    github: '#',
    demo: '#',
    screenshot: project2,
    features: ['Admin & agent dashboards', 'Exotel call integration', 'JWT authentication', 'Ticket management'],
  },
  {
    id: 3,
    title: 'Label Generator Dashboard',
    period: 'Jun 2025 – Aug 2025',
    client: 'EMD, Kimberfeel (France)',
    status: 'Completed',
    description: 'Centralized integration system for label tracking with Mirakl–SRP integration, responsive UI, and real-time data flows for a French client.',
    longDesc: 'Responsive label tracking dashboard built for a France-based client with Mirakl–SRP backend integration, real-time data flow, reusable UI components, and comprehensive form validation for improved operational efficiency.',
    tech: ['React.js', 'REST APIs', 'Mirakl', 'SRP', 'Tailwind CSS'],
    color: '#ff6584',
    gradient: 'from-pink-500 to-rose-500',
    github: '#',
    demo: '#',
    screenshot: 'project3.pneg',
    features: ['Label tracking & management', 'Mirakl-SRP integration', 'Real-time data flow', 'Reusable components'],
  },
];

export const education = [
  {
    id: 1,
    degree: 'Bachelor of Engineering in Computer Science',
    institution: 'Roever Engineering College',
    location: 'Perambalur',
    period: '2021 – 2025',
    grade: 'First Class',
    color: '#6c63ff',
  },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
