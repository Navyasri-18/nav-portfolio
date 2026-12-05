export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
}

export interface ProjectItem {
  index: string;
  category: string;
  title: string;
  description: string;
  codeSnippet: string;
  codeComment: string;
  points: string[];
  tags: string[];
  live?: string;
  github?: string;
  image?: string;
  demonstrates: string;
  deploymentStatus: string;
}

export type SkillCategoryId = "languages" | "frontend" | "backend" | "ai-tools";
export type SkillBadge = "Core" | "Primary" | "Enterprise" | "Production" | "Featured";

export interface SkillItemData {
  name: string;
  category: SkillCategoryId;
  categoryTitle: string;
  iconKey: string;
  brandColor: string;
  badge: SkillBadge;
  context: string;
  projectHighlight?: string;
}

export interface SkillCategoryMeta {
  id: "all" | SkillCategoryId;
  label: string;
  subtitle?: string;
}

export interface CoreStackItem {
  name: string;
  iconKey: string;
  color: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface QuickScanPillar {
  index: string;
  title: string;
  description: string;
}

export interface AboutSpec {
  label: string;
  value: string;
}

export interface AchievementItem {
  title: string;
  meta: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  grade: string;
}

export const profile = {
  name: "Navyasri Kamble",
  location: "Hyderabad, India",
  tagline: "Full-stack developer building AI-powered products with the MERN + TypeScript stack.",
  summary:
    "Full-stack developer specializing in the MERN and TypeScript ecosystem, with hands-on experience building and shipping AI-powered web applications in production. Skilled in designing modular architectures, integrating LLM APIs (Gemini, OpenAI), and deploying end-to-end with Git-based continuous deployment on Vercel and Render — with a focus on reliable, user-focused products.",
  email: "navyak1585@gmail.com",
  phone: "+91 7013017226",
  linkedin: "https://www.linkedin.com/in/navyasrikamble/",
  github: "https://github.com/Navyasri-18",
  instagram: "https://instagram.com/navyasri_kamble",
  resumeUrl: "/resume.pdf",
};

export const stats: StatItem[] = [
  { value: "02", label: "INTERNSHIPS" },
  { value: "03", label: "SELECTED BUILDS" },
  { value: "97", label: "LIGHTHOUSE ACCESSIBILITY" },
  { value: "9.33", label: "CURRENT CGPA" },
];

export const quickScanPillars: QuickScanPillar[] = [
  {
    index: "01",
    title: "Full-stack delivery",
    description: "React, TypeScript, Node.js, MongoDB, REST APIs",
  },
  {
    index: "02",
    title: "AI in practice",
    description: "Gemini, OpenAI, Stream, and Piston API integrations",
  },
  {
    index: "03",
    title: "Quality mindset",
    description: "Automation testing, accessibility, and production workflows",
  },
];

export const aboutSpecs: AboutSpec[] = [
  { label: "FOCUS", value: "Full-stack · AI products" },
  { label: "EDUCATION", value: "B.Tech · Data Science" },
  { label: "BASED IN", value: profile.location },
  { label: "WORKING WITH", value: "React · TypeScript · Node" },
];

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer Intern",
    company: "RealPage, Inc. · Team Automation POD",
    location: "Hyderabad · Revenue Management / Asset Optimization",
    period: "JUN 2026 — PRESENT",
    points: [
      "Worked on automated regression testing for the AIRM Settings New UI suite (1 suite) and Floor Plan Parameters — ListView (4 suites) and PageView (9 suites).",
      "Worked with Java-based automation scripts and page classes across 150+ test cases to help maintain and stabilize the assigned suites.",
      "Debugged and resolved issues involving element locators, test data, database values, and script stability.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Qmics Solutions Pvt. Ltd.",
    location: "Hyderabad",
    period: "MAR 2026 — JUN 2026",
    points: [
      "Built production-ready features in React 18, TypeScript, and Vite for a Compliance Management System and SeedSphere.",
      "Collaborated with a 3-member cross-company team using agile workflows.",
      "Helped replace fragmented spreadsheet tracking with a unified, auditable data flow across 6 user roles.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    index: "01",
    category: "REAL-TIME INTERVIEW PLATFORM",
    title: "DevConnect",
    description:
      "A production-deployed workspace that brings live video, collaborative code editing, chat, and multi-language execution into one focused interview flow.",
    codeSnippet: 'const project = "DevConnect";',
    codeComment: "// 97 Lighthouse accessibility score",
    points: [
      "Production-deployed MERN platform for real-time remote interviews with live video, collaborative code editing, and multi-language execution via Piston API — hosted on Sevalla with JWT authentication.",
      "Engineered real-time session management using Stream API, delivering a synchronized code editor + chat + video workspace in a single unified interview workflow.",
      "Designed a responsive UI achieving a 97 Lighthouse Accessibility score, with a curated problem library and difficulty-based coding challenges.",
    ],
    tags: ["MERN", "Stream API", "Piston API", "JWT"],
    live: "https://devconnect-ee23c.sevalla.app/",
    github: "https://github.com/Navyasri-18/DevConnect",
    demonstrates:
      "Real-time state synchronization, multi-tenant collaboration, accessible interface engineering, and robust microservices integration.",
    deploymentStatus: "Deployed on Sevalla + Cloud Infrastructure",
  },
  {
    index: "02",
    category: "PERSONALISED LEARNING SYSTEM",
    title: "LearnAI",
    description:
      "An AI EdTech experience that turns a resume into skill-gap insights, a 4-week learning roadmap, and a resume-aware chatbot.",
    codeSnippet: 'const project = "LearnAI";',
    codeComment: "// Zignasa2k25 hackathon project",
    points: [
      "Built the complete frontend for an AI EdTech platform — resume parsing, skill gap detection, and 4-week personalized roadmap generation via OpenAI API.",
      "Designed an animated, progress-trackable roadmap UI with adaptive weekly cards and a resume-aware AI chatbot.",
      "Delivered as part of Zignasa2k25 Hackathon with a 3-member team — deployed on Vercel.",
    ],
    tags: ["React", "OpenAI API", "Zustand", "Framer Motion"],
    live: "https://learn-ai-hackathon.vercel.app",
    github: "https://github.com/Navyasri-18/Zignasa-Hackathon-25",
    demonstrates:
      "AI prompt engineering, dynamic weekly roadmap UI generation, state management with Zustand, and resume parsing algorithms.",
    deploymentStatus: "Deployed on Vercel",
  },
  {
    index: "03",
    category: "AI CODE REVIEWER",
    title: "Clean Code",
    description:
      "A focused code review platform that returns structured feedback on errors, fixes, and corrected output across 7 languages.",
    codeSnippet: 'const project = "Clean Code";',
    codeComment: "// Deployed on Vercel + Render",
    points: [
      "Built an AI code review platform with React, Node.js, and Google Gemini 2.5 Pro delivering structured feedback on errors, fixes, and corrected output.",
      "Implemented auto language detection across 7 languages with a CodeMirror 6 editor featuring syntax highlighting, dark mode, and a VS Code-like editing experience.",
      "Deployed on Vercel + Render, powered by a clean REST API backend.",
    ],
    tags: ["React", "Node.js", "Gemini 2.5 Pro", "CodeMirror 6"],
    live: "https://clean-code-ai.vercel.app",
    github: "https://github.com/Navyasri-18/clean-code",
    demonstrates:
      "Product thinking, practical architecture, and a focus on making a technically complex workflow feel straightforward.",
    deploymentStatus: "Deployed on Vercel + Render",
  },
];

export const skillCategories: SkillCategoryMeta[] = [
  { id: "all", label: "ALL TOOLS" },
  {
    id: "languages",
    label: "LANGUAGES",
    subtitle: "Multi-paradigm & type-safe development",
  },
  {
    id: "frontend",
    label: "FRONTEND",
    subtitle: "Accessible, reactive & animated interfaces",
  },
  {
    id: "backend",
    label: "BACKEND & DATA",
    subtitle: "Scalable APIs & document data modeling",
  },
  {
    id: "ai-tools",
    label: "AI, APIS & TOOLING",
    subtitle: "LLM reasoning, real-time sync & CI/CD",
  },
];

export const coreStack: CoreStackItem[] = [
  { name: "React 19", iconKey: "react", color: "#00D8FF" },
  { name: "TypeScript", iconKey: "typescript", color: "#3178C6" },
  { name: "Node.js", iconKey: "nodejs", color: "#5FA04E" },
  { name: "Express.js", iconKey: "express", color: "#828282" },
  { name: "MongoDB", iconKey: "mongodb", color: "#47A248" },
  { name: "Google Gemini", iconKey: "gemini", color: "#4E75F6" },
  { name: "Tailwind CSS", iconKey: "tailwind", color: "#06B6D4" },
];

export const skillItems: SkillItemData[] = [
  // Languages
  {
    name: "JavaScript (ES6+)",
    category: "languages",
    categoryTitle: "Languages",
    iconKey: "javascript",
    brandColor: "#F7DF1E",
    badge: "Core",
    context: "Core language powering modern full-stack web applications, asynchronous flows, and dynamic runtimes.",
    projectHighlight: "Every full-stack project",
  },
  {
    name: "TypeScript",
    category: "languages",
    categoryTitle: "Languages",
    iconKey: "typescript",
    brandColor: "#3178C6",
    badge: "Primary",
    context: "Strict type contracts, interfaces, and refactor-safe architectures across client and server.",
    projectHighlight: "DevConnect & LearnAI",
  },
  {
    name: "Java",
    category: "languages",
    categoryTitle: "Languages",
    iconKey: "java",
    brandColor: "#E76F00",
    badge: "Enterprise",
    context: "Used to develop and execute automated QA regression test suites for enterprise revenue platforms.",
    projectHighlight: "QA at RealPage",
  },
  {
    name: "Python",
    category: "languages",
    categoryTitle: "Languages",
    iconKey: "python",
    brandColor: "#387EB8",
    badge: "Core",
    context: "Data manipulation, backend automation scripts, and algorithmic data structure problem-solving.",
    projectHighlight: "Data Science degree & utilities",
  },
  {
    name: "C",
    category: "languages",
    categoryTitle: "Languages",
    iconKey: "c",
    brandColor: "#00599C",
    badge: "Core",
    context: "Fundamental systems programming, pointer logic, and memory allocation foundations.",
    projectHighlight: "Core computing foundations",
  },

  // Frontend
  {
    name: "React.js",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "react",
    brandColor: "#00D8FF",
    badge: "Primary",
    context: "Component-driven architecture, custom hooks, and high-performance reactive interfaces.",
    projectHighlight: "DevConnect, LearnAI & Qmics",
  },
  {
    name: "HTML5",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "html5",
    brandColor: "#E34F26",
    badge: "Core",
    context: "Semantic page structure adhering to WCAG standards with 97+ Lighthouse accessibility scores.",
    projectHighlight: "High accessibility builds",
  },
  {
    name: "CSS3",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "css3",
    brandColor: "#1572B6",
    badge: "Core",
    context: "Modern CSS layouts with flexbox, grid, variable tokens, and cross-browser responsiveness.",
    projectHighlight: "Custom design systems",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "tailwind",
    brandColor: "#06B6D4",
    badge: "Primary",
    context: "Utility-first rapid UI development, design system tokens, and seamless dark/light theming.",
    projectHighlight: "All modern client interfaces",
  },
  {
    name: "Zustand",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "zustand",
    brandColor: "#E11D48",
    badge: "Primary",
    context: "Lightweight, boilerplate-free global client state management with reactive persistence.",
    projectHighlight: "LearnAI roadmap state",
  },
  {
    name: "Framer Motion",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "framer",
    brandColor: "#0055FF",
    badge: "Primary",
    context: "Orchestrated spring physics, page transitions, and interactive micro-animations.",
    projectHighlight: "LearnAI & Portfolio",
  },

  // Backend & Data
  {
    name: "Node.js",
    category: "backend",
    categoryTitle: "Backend & Data",
    iconKey: "nodejs",
    brandColor: "#5FA04E",
    badge: "Primary",
    context: "Asynchronous runtime for scalable event-driven REST APIs and cloud backend services.",
    projectHighlight: "DevConnect & Clean Code API",
  },
  {
    name: "Express.js",
    category: "backend",
    categoryTitle: "Backend & Data",
    iconKey: "express",
    brandColor: "#828282",
    badge: "Primary",
    context: "Fast HTTP web server framework with clean route controllers, validation, and error middlewares.",
    projectHighlight: "Production API services",
  },
  {
    name: "REST APIs",
    category: "backend",
    categoryTitle: "Backend & Data",
    iconKey: "rest",
    brandColor: "#10B981",
    badge: "Core",
    context: "Predictable resource routing, idempotent verbs, structured error schemas, and pagination.",
    projectHighlight: "End-to-end client-server comms",
  },
  {
    name: "JWT Auth",
    category: "backend",
    categoryTitle: "Backend & Data",
    iconKey: "jwt",
    brandColor: "#D63AFF",
    badge: "Production",
    context: "Stateless security with JSON Web Tokens, HTTP-only cookies, and role-based access control.",
    projectHighlight: "DevConnect session management",
  },
  {
    name: "MongoDB",
    category: "backend",
    categoryTitle: "Backend & Data",
    iconKey: "mongodb",
    brandColor: "#47A248",
    badge: "Primary",
    context: "Document-oriented database with flexible schemas, index optimization, and aggregation queries.",
    projectHighlight: "DevConnect persistent storage",
  },
  {
    name: "Mongoose",
    category: "backend",
    categoryTitle: "Backend & Data",
    iconKey: "mongoose",
    brandColor: "#880000",
    badge: "Primary",
    context: "Strict schema typing, virtuals, population, and lifecycle middleware hooks for MongoDB.",
    projectHighlight: "Data modeling in MERN stack",
  },

  // AI & Tooling
  {
    name: "Google Gemini API",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    iconKey: "gemini",
    brandColor: "#4E75F6",
    badge: "Featured",
    context: "Integrated Gemini 2.5 Pro to power automated code inspection, instant error detection, and syntax fixes.",
    projectHighlight: "Clean Code AI Reviewer",
  },
  {
    name: "OpenAI API",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    iconKey: "openai",
    brandColor: "#10A37F",
    badge: "Featured",
    context: "Integrated GPT models to parse uploaded resumes, extract skill gaps, and generate 4-week tailored roadmaps.",
    projectHighlight: "LearnAI (Zignasa Hackathon)",
  },
  {
    name: "Stream API",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    iconKey: "stream",
    brandColor: "#005FFF",
    badge: "Production",
    context: "Real-time audio, video, and persistent chat infrastructure connecting multiple interview participants.",
    projectHighlight: "DevConnect live interview room",
  },
  {
    name: "Piston API",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    iconKey: "piston",
    brandColor: "#38BDF8",
    badge: "Production",
    context: "Multi-language remote code execution engine running untrusted candidate code in sandboxed containers.",
    projectHighlight: "DevConnect code runner",
  },
  {
    name: "Git",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    iconKey: "git",
    brandColor: "#F05032",
    badge: "Core",
    context: "Feature branching, semantic pull requests, rebasing, and GitHub-driven agile collaboration.",
    projectHighlight: "Collaborative team workflows",
  },
  {
    name: "Selenium",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    iconKey: "selenium",
    brandColor: "#43B02A",
    badge: "Enterprise",
    context: "Automated regression and functional testing for AIRM & YieldStar enterprise platforms using Java + TestNG.",
    projectHighlight: "RealPage engineering internship",
  },
  {
    name: "Vercel",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    iconKey: "vercel",
    brandColor: "#9333EA",
    badge: "Production",
    context: "Automated continuous delivery, preview deployments, and global edge CDN hosting for SPAs.",
    projectHighlight: "LearnAI & Clean Code frontends",
  },
  {
    name: "Render",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    iconKey: "render",
    brandColor: "#46E3B7",
    badge: "Production",
    context: "Dockerized web service deployment with zero-downtime rolling deploys and managed health checks.",
    projectHighlight: "Clean Code REST backend",
  },
];

export const achievements: AchievementItem[] = [
  {
    title: "NPTEL Elite — IIT Madras",
    meta: "2025 / 2026",
    description: "Data Science for Engineers (2025) and Python for Data Science (2026).",
  },
  {
    title: "IBM SkillsBuild",
    meta: "2026",
    description: "Generative AI for Software Development.",
  },
  {
    title: "Cognizant Technoverse Hackathon",
    meta: "2026",
    description: "Round 2 qualifier with an agentic AI model.",
  },
  {
    title: "DSA Practice",
    meta: "Ongoing",
    description: "90+ LeetCode problems solved and growing.",
  },
];

export const education: EducationItem[] = [
  { degree: "B.Tech, Data Science", school: "MLR Institute of Technology, Hyderabad", period: "2023 — 2027", grade: "CGPA: 9.33" },
  { degree: "Class XII (MPC)", school: "SR Junior College, Hyderabad", period: "2023", grade: "CGPA: 9.67" },
  { degree: "Class X", school: "St. Alphonsa's High School, Hyderabad", period: "2021", grade: "CGPA: 10.0" },
];
