/**
 * ============================================================================
 *  PORTFOLIO DATA — the ONE file you need to edit to update your website
 * ============================================================================
 *  Every section on the site (Hero, About, Skills, Projects, Experience,
 *  Education, Certifications, Services, Testimonials, Contact) reads its
 *  content from this file. You do NOT need to touch any component code to
 *  update your text, links, projects, or skills — just edit the values below.
 *
 *  Tips:
 *  - Keep the quotes ' ' or " " around text.
 *  - Keep the commas , at the end of each line inside { } and [ ].
 *  - To add a new item to a list (e.g. a new project), copy an existing
 *    { ... } block, paste it above or below, and edit its values.
 *  - Icons come from react-icons. Browse more icons at https://react-icons.github.io/react-icons
 * ============================================================================
 */

import {
  FaReact, FaNodeJs, FaPython, FaJava, FaGitAlt, FaGithub, FaFigma,
  FaHtml5, FaCss3Alt, FaBootstrap,
} from 'react-icons/fa';
import {
  SiCplusplus, SiJavascript, SiDart, SiExpress, SiMongodb, SiMysql,
  SiFirebase, SiGooglegemini, SiTailwindcss, SiVercel,
  SiNetlify, SiRender, SiPostman, SiJsonwebtokens,
} from 'react-icons/si';
import { TbBrain, TbApi, TbCloudComputing, TbSparkles } from 'react-icons/tb';

/* ----------------------------------------------------------------------- */
/*  1. PERSONAL / HERO INFO                                                */
/* ----------------------------------------------------------------------- */
export const personalInfo = {
  fullName: 'Zain Zaheer',
  firstName: 'Zain',
  title: 'Software Engineer',
  roles: [
    'Software Engineer',
    'AI Application Developer',
    'Full-Stack Developer',
    'Final-Year SE Student',
  ],
  tagline:
    "I build real-world software and AI-powered applications — from full-stack web platforms to local LLM tools — turning ideas into products that actually ship.",
  location: 'Lahore, Pakistan',
  email: 'czainzaheer@gmail.com',
  phone: '+92 309 4388337',
  whatsapp: '+923094388337', // digits only, with country code, for wa.me links
  linkedin: 'https://www.linkedin.com/in/zain-zaheer-ch-b4589a3b6/',
  github: 'https://github.com/czainzaheer-png',
  resumeUrl: '/resume/Zain-Zaheer-CV.pdf', // put your CV file in /public/resume/
  photoUrl: '/images/profile.jpg', // put your photo in /public/images/
  availability: 'Available for internships & freelance work',
};

/* ----------------------------------------------------------------------- */
/*  2. ABOUT ME                                                            */
/* ----------------------------------------------------------------------- */
export const aboutMe = {
  summary:
    "I'm a Software Engineering student passionate about AI, Web Development, and Software Engineering. I enjoy building real-world applications using React, Node.js, Python, Flutter, and AI APIs — and I care about the details that separate a working prototype from a genuinely usable product.",
  journey:
    "My journey started with C++ and data structures, but it was building my first full-stack app that hooked me — the moment code on my screen became something other people could actually use. Since then I've shipped everything from a farm-to-home e-commerce platform to fully offline, privacy-first AI tools that run local LLMs through Ollama. Every project — coursework or side project — has been a chance to get closer to production-grade engineering, not just working demos.",
  objective:
    "My goal is to grow into a full-stack / AI engineer role where I can ship products end-to-end — architecture, backend, frontend, and the AI layer — while continuing to learn from senior engineers. I'm actively looking for internships and freelance projects where I can contribute from day one.",
  stats: [
    { label: 'Years Learning to Build', value: '3+' },
    { label: 'Projects Shipped', value: '15+' },
    { label: 'Technologies Used', value: '20+' },
    { label: 'Current CGPA', value: '3.4' },
  ],
};

/* ----------------------------------------------------------------------- */
/*  3. SKILLS                                                              */
/*  level = 0-100, used for the animated progress bar                     */
/* ----------------------------------------------------------------------- */
export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'Python', level: 90, icon: FaPython },
      { name: 'Java', level: 75, icon: FaJava },
      { name: 'C++', level: 80, icon: SiCplusplus },
      { name: 'JavaScript', level: 88, icon: SiJavascript },
      { name: 'Dart', level: 70, icon: SiDart },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'React', level: 88, icon: FaReact },
      { name: 'HTML5', level: 92, icon: FaHtml5 },
      { name: 'CSS3', level: 88, icon: FaCss3Alt },
      { name: 'Bootstrap', level: 85, icon: FaBootstrap },
      { name: 'Tailwind CSS', level: 90, icon: SiTailwindcss },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 78, icon: FaNodeJs },
      { name: 'Express.js', level: 75, icon: SiExpress },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'MongoDB', level: 80, icon: SiMongodb },
      { name: 'MySQL', level: 78, icon: SiMysql },
      { name: 'Firebase', level: 82, icon: SiFirebase },
    ],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    skills: [
      { name: 'OpenAI API', level: 82, icon: TbSparkles },
      { name: 'Gemini API', level: 85, icon: SiGooglegemini },
      { name: 'LLMs (local & API)', level: 80, icon: TbBrain },
      { name: 'RAG Pipelines', level: 72, icon: TbBrain },
      { name: 'AI Agents', level: 70, icon: TbBrain },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    skills: [
      { name: 'Git', level: 88, icon: FaGitAlt },
      { name: 'GitHub', level: 88, icon: FaGithub },
      { name: 'VS Code', level: 95, icon: FaGithub },
      { name: 'Postman', level: 80, icon: SiPostman },
      { name: 'Figma', level: 70, icon: FaFigma },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    skills: [
      { name: 'Vercel', level: 85, icon: SiVercel },
      { name: 'Netlify', level: 85, icon: SiNetlify },
      { name: 'Render', level: 78, icon: SiRender },
    ],
  },
  {
    id: 'other',
    title: 'DevOps & Other',
    skills: [
      { name: 'REST APIs', level: 88, icon: TbApi },
      { name: 'JWT Auth', level: 78, icon: SiJsonwebtokens },
      { name: 'MVC Architecture', level: 82, icon: TbCloudComputing },
    ],
  },
];

/* ----------------------------------------------------------------------- */
/*  4. FEATURED PROJECTS                                                   */
/*  slug = used in the URL for the project detail page (/projects/slug)   */
/* ----------------------------------------------------------------------- */
export const projects = [
  {
    slug: 'sazgar-polish-data-generator',
    title: 'SAZGAR Polish Data Generator',
    subtitle: 'Windows desktop app for automated PDI Excel reports',
    description:
      'A Windows desktop application built for SAZGAR Engineering Works that turns raw, free-form vehicle text (pasted, or loaded from a .txt/.docx file) into a clean, professionally formatted "Polish Data (PDI)" Excel report — automatically detecting dates, VIN numbers, models, and colours while ignoring everything else.',
    image: '/images/projects/sazgar-cover.jpg',
    tech: ['Python', 'CustomTkinter', 'openpyxl', 'Pandas', 'PyInstaller', 'Inno Setup'],
    features: [
      'Automatic extraction of Date, VIN, Model, and Colour from raw pasted or file-loaded text',
      'Template-aware Excel generator that writes directly into the official company template, preserving fonts, borders, fills, and signatures',
      'Duplicate VIN detection and highlighting, with an editable, searchable preview table',
      'Fully data-driven model/colour dictionaries (JSON config) — new vehicle models or colours can be added with zero code changes',
      'Packaged as a standalone Windows .exe with a full Inno Setup installer for one-click company-wide distribution',
    ],
    challenges:
      'The trickiest part was making the Excel writer "template-aware" — it had to auto-detect the header and footer rows in the company\'s real template by scanning for column labels and the "Total Vehicles Polish" text, then insert exactly as many rows as needed while copying the existing row\'s formatting so the sheet stayed visually identical. Packaging it as a distributable .exe with Inno Setup also required careful handling of relative paths for the bundled config, template, and asset folders.',
    github: 'https://github.com/czainzaheer-png',
    live: '',
    featured: true,
  },
  {
    slug: 'form-digitizer',
    title: 'Form Digitizer',
    subtitle: 'Offline AI-powered form-to-Excel/PDF converter',
    description:
      'A fully offline Streamlit tool that turns a photo or scan of any paper form into a clean, structured Excel or PDF file — running entirely on local OCR and a local Ollama LLM, with no cloud APIs and no internet connection required.',
    image: '/images/projects/form-digitizer-cover.jpg',
    tech: ['Python', 'Streamlit', 'Ollama', 'Tesseract OCR', 'OpenCV', 'openpyxl', 'ReportLab'],
    features: [
      'Two extraction modes: direct vision-LLM reading of the form image, or classic OCR + local-LLM structuring',
      'Automatically separates standalone form fields (e.g. Color, Model, VIN #) from repeating table sections (e.g. defect logs, spare-parts lists)',
      'Editable review grid for both form details and every detected table before export, so mistakes can be fixed with zero re-extraction',
      'One-click dual export: a styled .xlsx with a summary sheet plus one sheet per table, and a .pdf that auto-switches to landscape for wide tables',
      'Live Ollama connectivity status pill and a model picker for any locally pulled model',
    ],
    challenges:
      'Getting a single form image to reliably split into both "form details" and one or more independent tables (a single Pre-Delivery Inspection sheet could contain a Defect/Observation table, a Spare Parts table, and a Parts Opening table) required carefully prompting the local LLM to return structured JSON rather than free text, and building a review UI flexible enough to handle a variable number of tables per form.',
    github: 'https://github.com/czainzaheer-png',
    live: '',
    featured: true,
  },
  {
    slug: 'farmfresh',
    title: 'FarmFresh',
    subtitle: 'Farm-to-home organic subscription platform',
    description:
      'A full-stack final year project connecting local farms directly to households through a subscription-based organic produce delivery platform, built with a real-time Flutter app and a Firebase/Node.js backend.',
    image: '/images/projects/farmfresh-cover.jpg',
    tech: ['Flutter', 'Dart', 'Firebase', 'Node.js', 'Cloud Firestore', 'Google Maps API'],
    features: [
      'Subscription-based recurring produce orders',
      'Real-time order tracking with Google Maps integration',
      'Farmer and customer dual-role dashboards',
      'Cloud Firestore powered live inventory sync',
    ],
    challenges:
      'Designing a data model in Firestore that could handle recurring subscriptions, live inventory changes from multiple farmers, and real-time delivery tracking without race conditions — solved with a normalized collection structure and Cloud Functions for subscription billing cycles.',
    github: 'https://github.com/czainzaheer-png',
    live: '',
    featured: true,
  },
  {
    slug: 'voice-form-filler',
    title: 'Voice Form Filler',
    subtitle: 'AI-powered voice-to-form automation tool',
    description:
      'A Python + Streamlit desktop tool that fills PDF and image-based forms using voice input, mapping spoken answers to the correct fields with the Gemini API.',
    image: '/images/projects/voice-form-filler-cover.jpg',
    tech: ['Python', 'Streamlit', 'Gemini API', 'SpeechRecognition', 'pypdf', 'Pillow'],
    features: [
      'Continuous voice listening with natural stop phrases ("done", "khatam")',
      'AI field-mapping so spoken answers land in the correct form field',
      'Works with both fillable PDFs and flat image-based forms',
      'A bulk-apply mode for spreadsheet-style, multi-row forms',
    ],
    challenges:
      'Windows environment variables for the API key required a full editor restart to refresh — fixed by moving key input to an in-app sidebar field instead of relying on setx, so the tool works immediately without restarting anything.',
    github: 'https://github.com/czainzaheer-png',
    live: '',
    featured: true,
  },
  {
    slug: 'ollama-chat-dashboard',
    title: 'Ollama Chat Dashboard',
    subtitle: 'Offline local-LLM chat interface',
    description:
      'A fully offline Streamlit chat dashboard for holding private, local conversations with open-source LLMs pulled through Ollama (qwen3:4b, deepseek-r1:7b) — no external API calls, no internet connection required.',
    image: '/images/projects/local-ai-toolkit-cover.jpg',
    tech: ['Python', 'Streamlit', 'Ollama', 'Pandas'],
    features: [
      'Clean chat interface for local, private conversations with open-source LLMs',
      'Model picker for switching between any locally pulled Ollama model',
      'Conversation history retained per session',
      'Zero external API calls — fully private, fully offline',
    ],
    challenges:
      'Moved off the Gemini API entirely after hitting authentication issues on other tools in this space, which pushed me to standardize on fully local, offline-first AI tooling using Ollama instead — no API key, no internet dependency, no rate limits.',
    github: 'https://github.com/czainzaheer-png',
    live: '',
    featured: false,
  },
  {
    slug: 'on-mission',
    title: 'On Mission',
    subtitle: 'FPS game built in Unity',
    description:
      'A first-person shooter built in Unity as a side project outside of coursework, co-developed with a teammate, covering core gameplay mechanics, level design, and enemy AI.',
    image: '/images/projects/on-mission-cover.jpg',
    tech: ['Unity', 'C#', 'Game Design'],
    features: [
      'First-person movement, shooting, and combat mechanics',
      'Custom level design and enemy AI behaviour',
      'Built collaboratively using Git for version control',
    ],
    challenges:
      'Coordinating a Unity scene-based project across two collaborators without constant merge conflicts on binary scene files — solved with a clear scene-ownership split and disciplined commit scoping.',
    github: 'https://github.com/czainzaheer-png',
    live: '',
    featured: false,
  },
  {
    slug: 'library-management-system',
    title: 'Library Management System',
    subtitle: 'DSA project with custom data structures',
    description:
      'A C++ console application built entirely on hand-written data structures — a custom Binary Search Tree for the book catalogue, a linked-list queue for holds, and a stack for recently returned books — with file-based persistence.',
    image: '/images/projects/library-system-cover.jpg',
    tech: ['C++', 'Data Structures', 'File I/O'],
    features: [
      'Custom-built BST for fast book lookup and catalogue management',
      'Linked-list queue to manage book hold requests in order',
      'Stack-based recently-returned history',
      'Persistent storage using file I/O — no external database required',
    ],
    challenges:
      'Implementing reliable file persistence for custom data structures (BST, queue, stack) from scratch without a database, so catalogue state survives across runs of the program.',
    github: 'https://github.com/czainzaheer-png',
    live: '',
    featured: false,
  },
  {
    slug: 'student-mental-health-classifier',
    title: 'Student Mental Health Risk Classifier',
    subtitle: 'ML classification with Random Forest + A* search',
    description:
      'A Python machine learning project that classifies student mental health risk levels using a Random Forest classifier trained on a three-layer architecture, with SMOTE for class balancing.',
    image: '/images/projects/mental-health-classifier-cover.jpg',
    tech: ['Python', 'scikit-learn', 'Random Forest', 'SMOTE', 'Pandas'],
    features: [
      'Random Forest classifier with a three-layer processing architecture',
      'SMOTE-based oversampling to correct class imbalance in the dataset',
      'A* search used for optimized decision-path exploration',
      'Model persistence via pickle for reuse without retraining',
    ],
    challenges:
      'Balancing an imbalanced, sensitive dataset without overfitting to the minority class — addressed with SMOTE and validated by comparing results against an XGBoost baseline.',
    github: 'https://github.com/czainzaheer-png',
    live: '',
    featured: false,
  },
];

/* ----------------------------------------------------------------------- */
/*  5. EXPERIENCE (timeline)                                               */
/* ----------------------------------------------------------------------- */
export const experience = [
  {
    id: 1,
    role: 'AI Tools Developer (Self-Directed / Supervisor-Assigned)',
    company: 'Riphah International University',
    period: '2025 — Present',
    type: 'Academic / Applied',
    description:
      'Building offline and API-based AI tools as assigned coursework and self-directed exploration, including a Voice Form Filler and a full local AI toolkit running on Ollama.',
    highlights: [
      'Shipped a voice-driven PDF/image form-filling app using the Gemini API',
      'Migrated a full AI pipeline from cloud APIs to fully offline local LLMs',
      'Built an OCR + LLM form digitizer exporting to Excel and PDF',
    ],
  },
  {
    id: 2,
    role: 'Final Year Project Developer — FarmFresh',
    company: 'Riphah International University',
    period: '2025 — Present',
    type: 'Team Project',
    description:
      'Leading frontend and system design contributions for FarmFresh, a farm-to-home organic subscription platform, as part of a 3-person final year team under Prof. Dr. Sheheryar Malik.',
    highlights: [
      'Built the Flutter/Dart frontend and integrated Firebase/Firestore backend',
      'Produced full system architecture, UML diagrams and pitch deck for stakeholders',
      'Coordinated with a 3-person team across design, backend and QA',
    ],
  },
  {
    id: 3,
    role: 'Software Engineering Student',
    company: 'Riphah International University',
    period: '2023 — 2027 (Expected)',
    type: 'Education',
    description:
      'Coursework spanning Data Structures & Algorithms, Software Quality Engineering, Software Project Management, Computer Networks, and AI/ML, applied through hands-on projects each semester.',
    highlights: [
      'Delivered white-box/black-box test suites and defect reports for SQE coursework',
      'Applied Greedy, DP, Backtracking and Approximation algorithms to real routing problems',
      'Completed AWS Academy Cloud Architecting coursework',
    ],
  },
];

/* ----------------------------------------------------------------------- */
/*  6. EDUCATION (timeline)                                                */
/* ----------------------------------------------------------------------- */
export const education = [
  {
    id: 1,
    degree: 'BS Software Engineering',
    institution: 'Riphah International University, Lahore',
    period: '2023 — 2027 (Expected)',
    cgpa: '3.4 / 4.0',
    achievements: [
      'Currently in 6th semester (BSSE-6)',
      'Core coursework: DSA, DAA, SQE, SPM, Computer Networks, AI/ML',
      'Final Year Project: FarmFresh — farm-to-home subscription platform',
    ],
  },
];

/* ----------------------------------------------------------------------- */
/*  7. CERTIFICATIONS                                                      */
/* ----------------------------------------------------------------------- */
export const certifications = [
  {
    id: 1,
    title: 'AWS Academy Cloud Architecting',
    issuer: 'AWS Academy',
    date: '2025',
    credentialUrl: '',
    image: '/images/certs/aws-academy.png',
  },
  {
    id: 2,
    title: 'Technology Entrepreneurship',
    issuer: 'Riphah International University',
    date: '2025',
    credentialUrl: '',
    image: '/images/certs/tech-entrepreneurship.png',
  },
  // Add more certificates here — copy this block and edit the values.
  // {
  //   id: 3,
  //   title: 'Your Certificate Name',
  //   issuer: 'Issuing Platform',
  //   date: '2026',
  //   credentialUrl: 'https://link-to-credential.com',
  //   image: '/images/certs/your-cert.png',
  // },
];

/* ----------------------------------------------------------------------- */
/*  8. SERVICES                                                            */
/* ----------------------------------------------------------------------- */
export const services = [
  {
    id: 1,
    title: 'Web Development',
    description:
      'Responsive, production-ready websites and web apps built with modern React and clean, maintainable code.',
    icon: FaReact,
  },
  {
    id: 2,
    title: 'AI Applications',
    description:
      'Custom AI-powered tools — from API-based assistants to fully offline apps running local LLMs — tailored to real workflows.',
    icon: TbBrain,
  },
  {
    id: 3,
    title: 'Full Stack Development',
    description:
      'End-to-end product builds spanning frontend, backend, and database — architected to scale, not just to demo.',
    icon: TbCloudComputing,
  },
  {
    id: 4,
    title: 'API Integration',
    description:
      'Integrating third-party and AI APIs (OpenAI, Gemini, REST services) into existing products cleanly and securely.',
    icon: TbApi,
  },
  {
    id: 5,
    title: 'UI Development',
    description:
      'Pixel-precise, animated interfaces that feel premium — built with Tailwind CSS and Framer Motion.',
    icon: FaFigma,
  },
];

/* ----------------------------------------------------------------------- */
/*  9. GITHUB STATS                                                        */
/*  These load live images from github-readme-stats — just replace the    */
/*  username if yours changes.                                            */
/* ----------------------------------------------------------------------- */
export const githubUsername = 'czainzaheer-png';

/* ----------------------------------------------------------------------- */
/*  10. TESTIMONIALS                                                       */
/*  Add real testimonials as you collect them from teammates/clients.     */
/* ----------------------------------------------------------------------- */
export const testimonials = [
  {
    id: 1,
    name: 'Saqlain Hashim Shah',
    role: 'Teammate, FarmFresh Final Year Project',
    quote:
      "Zain consistently turns vague requirements into working features fast. He was the one who kept our system architecture and Firebase structure clean as the project grew.",
    avatar: '/images/testimonials/saqlain.jpg',
  },
  {
    id: 2,
    name: 'Ahmad Khokhar',
    role: 'Co-Developer, On Mission (Unity FPS)',
    quote:
      "Working with Zain on our Unity project showed me how disciplined he is with version control and scoping work — no wasted motion, just steady progress.",
    avatar: '/images/testimonials/ahmad.jpg',
  },
  // Add more testimonials here — copy this block and edit the values.
];

/* ----------------------------------------------------------------------- */
/*  11. NAVIGATION                                                         */
/* ----------------------------------------------------------------------- */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

/* ----------------------------------------------------------------------- */
/*  12. EMAILJS CONFIG (Contact Form)                                      */
/*  Sign up free at https://www.emailjs.com, create a service + template, */
/*  then paste your IDs here (or better, into your .env file — see the    */
/*  README for instructions).                                             */
/* ----------------------------------------------------------------------- */
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
};
