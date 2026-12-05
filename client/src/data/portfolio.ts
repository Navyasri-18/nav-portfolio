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

export type SkillCategoryId = "languages" | "frontend" | "backend" | "ai-apis" | "tooling";
export type SkillContextType = "Project" | "Internship" | "Project & Internship" | "Academic";

export interface SkillItemData {
  name: string;
  category: SkillCategoryId;
  categoryTitle: string;
  iconKey: string;
  brandColor: string;
  contextType: SkillContextType;
  context: string;
  projectHighlight: string;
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
  { id: "all", label: "ALL SKILLS" },
  {
    id: "languages",
    label: "LANGUAGES",
    subtitle: "Core programming and type-safe development",
  },
  {
    id: "frontend",
    label: "FRONTEND",
    subtitle: "Responsive interfaces and state management",
  },
  {
    id: "backend",
    label: "BACKEND & DATABASES",
    subtitle: "APIs, authentication, and NoSQL data modeling",
  },
  {
    id: "ai-apis",
    label: "AI & INTEGRATIONS",
    subtitle: "LLM integrations, real-time media, and code execution",
  },
  {
    id: "tooling",
    label: "TESTING, TOOLS & DEPLOYMENT",
    subtitle: "QA automation, version control, database tools, and hosting",
  },
];

export const coreStack: CoreStackItem[] = [
  { name: "React", iconKey: "react", color: "#00D8FF" },
  { name: "TypeScript", iconKey: "typescript", color: "#3178C6" },
  { name: "Node.js", iconKey: "nodejs", color: "#5FA04E" },
  { name: "Express.js", iconKey: "express", color: "#828282" },
  { name: "MongoDB", iconKey: "mongodb", color: "#47A248" },
  { name: "Google Gemini API", iconKey: "gemini", color: "#4E75F6" },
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
    contextType: "Project",
    context: "Core language used across React frontends and Node.js / Express backends.",
    projectHighlight: "DevConnect, LearnAI & Clean Code",
  },
  {
    name: "TypeScript",
    category: "languages",
    categoryTitle: "Languages",
    iconKey: "typescript",
    brandColor: "#3178C6",
    contextType: "Project & Internship",
    context: "Static typing, component props, and shared interfaces for maintainable React and Express codebases.",
    projectHighlight: "Qmics Solutions & Nav Portfolio",
  },
  {
    name: "Java",
    category: "languages",
    categoryTitle: "Languages",
    iconKey: "java",
    brandColor: "#E76F00",
    contextType: "Internship",
    context: "Used to write and debug Selenium + TestNG automation scripts and page classes.",
    projectHighlight: "RealPage Internship",
  },
  {
    name: "Python",
    category: "languages",
    categoryTitle: "Languages",
    iconKey: "python",
    brandColor: "#387EB8",
    contextType: "Academic",
    context: "Coursework in Data Science, scripting, and algorithmic problem-solving.",
    projectHighlight: "B.Tech Data Science & NPTEL",
  },
  {
    name: "C",
    category: "languages",
    categoryTitle: "Languages",
    iconKey: "c",
    brandColor: "#00599C",
    contextType: "Academic",
    context: "Foundational programming concepts, pointers, and memory basics.",
    projectHighlight: "Academic Coursework",
  },

  // Frontend
  {
    name: "React",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "react",
    brandColor: "#00D8FF",
    contextType: "Project & Internship",
    context: "Building component-based SPAs, hooks, and interactive UI flows across projects and internship work.",
    projectHighlight: "Qmics Solutions, DevConnect, LearnAI & Clean Code",
  },
  {
    name: "Vite",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "vite",
    brandColor: "#646CFF",
    contextType: "Project & Internship",
    context: "Fast frontend build tooling and local dev server setup for React and TypeScript apps.",
    projectHighlight: "Qmics Solutions, LearnAI & Nav Portfolio",
  },
  {
    name: "HTML5",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "html5",
    brandColor: "#E34F26",
    contextType: "Project",
    context: "Semantic markup, accessible forms, and structured document layouts.",
    projectHighlight: "DevConnect & Nav Portfolio",
  },
  {
    name: "CSS3",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "css3",
    brandColor: "#1572B6",
    contextType: "Project",
    context: "Responsive layouts with Flexbox, Grid, and CSS custom properties for light/dark themes.",
    projectHighlight: "Nav Portfolio & Web Projects",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "tailwind",
    brandColor: "#06B6D4",
    contextType: "Project",
    context: "Utility-first styling for responsive layouts and consistent UI components.",
    projectHighlight: "LearnAI & Nav Portfolio",
  },
  {
    name: "Zustand",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "zustand",
    brandColor: "#E11D48",
    contextType: "Project",
    context: "Lightweight client state management for multi-step learning roadmap views.",
    projectHighlight: "LearnAI",
  },
  {
    name: "Framer Motion",
    category: "frontend",
    categoryTitle: "Frontend",
    iconKey: "framer",
    brandColor: "#0055FF",
    contextType: "Project",
    context: "UI transitions, scroll-reveal animations, and reduced-motion-aware interactions.",
    projectHighlight: "LearnAI & Nav Portfolio",
  },

  // Backend & Databases
  {
    name: "Node.js",
    category: "backend",
    categoryTitle: "Backend & Databases",
    iconKey: "nodejs",
    brandColor: "#5FA04E",
    contextType: "Project",
    context: "JavaScript runtime for building REST API backends and handling server-side integrations.",
    projectHighlight: "DevConnect, Clean Code & Nav Portfolio",
  },
  {
    name: "Express.js",
    category: "backend",
    categoryTitle: "Backend & Databases",
    iconKey: "express",
    brandColor: "#828282",
    contextType: "Project",
    context: "Routing, middleware, request validation, and JSON API endpoints.",
    projectHighlight: "DevConnect & Nav Portfolio",
  },
  {
    name: "REST APIs",
    category: "backend",
    categoryTitle: "Backend & Databases",
    iconKey: "rest",
    brandColor: "#10B981",
    contextType: "Project",
    context: "Designing and consuming JSON REST endpoints between React clients and Express servers.",
    projectHighlight: "DevConnect, Clean Code & Nav Portfolio",
  },
  {
    name: "JWT Auth",
    category: "backend",
    categoryTitle: "Backend & Databases",
    iconKey: "jwt",
    brandColor: "#D63AFF",
    contextType: "Project",
    context: "Token-based authentication for protecting user sessions and API routes.",
    projectHighlight: "DevConnect",
  },
  {
    name: "MongoDB",
    category: "backend",
    categoryTitle: "Backend & Databases",
    iconKey: "mongodb",
    brandColor: "#47A248",
    contextType: "Project",
    context: "NoSQL document storage with MongoDB Atlas for application data and contact submissions.",
    projectHighlight: "DevConnect & Nav Portfolio",
  },
  {
    name: "Mongoose",
    category: "backend",
    categoryTitle: "Backend & Databases",
    iconKey: "mongoose",
    brandColor: "#880000",
    contextType: "Project",
    context: "Schema definition, validation, and querying for MongoDB collections.",
    projectHighlight: "DevConnect & Nav Portfolio",
  },

  // AI & Integrations
  {
    name: "OpenAI API",
    category: "ai-apis",
    categoryTitle: "AI & Integrations",
    iconKey: "openai",
    brandColor: "#10A37F",
    contextType: "Project",
    context: "Used for resume parsing, skill-gap detection, and generating 4-week learning roadmaps.",
    projectHighlight: "LearnAI (Zignasa2k25 Hackathon)",
  },
  {
    name: "Google Gemini API",
    category: "ai-apis",
    categoryTitle: "AI & Integrations",
    iconKey: "gemini",
    brandColor: "#4E75F6",
    contextType: "Project",
    context: "Integrated Gemini 2.5 Pro to generate structured code review feedback, fixes, and corrected output.",
    projectHighlight: "Clean Code",
  },
  {
    name: "Stream API",
    category: "ai-apis",
    categoryTitle: "AI & Integrations",
    iconKey: "stream",
    brandColor: "#005FFF",
    contextType: "Project",
    context: "Real-time video and chat session integration inside the collaborative interview workspace.",
    projectHighlight: "DevConnect",
  },
  {
    name: "Piston API",
    category: "ai-apis",
    categoryTitle: "AI & Integrations",
    iconKey: "piston",
    brandColor: "#38BDF8",
    contextType: "Project",
    context: "Multi-language remote code execution for running interview coding challenges.",
    projectHighlight: "DevConnect",
  },

  // Testing, Tools & Deployment
  {
    name: "Selenium",
    category: "tooling",
    categoryTitle: "Testing, Tools & Deployment",
    iconKey: "selenium",
    brandColor: "#43B02A",
    contextType: "Internship",
    context: "Automated regression testing on Team Automation POD using Java and TestNG for AIRM Settings New UI and Floor Plan Parameters (ListView & PageView).",
    projectHighlight: "RealPage Internship",
  },
  {
    name: "Git",
    category: "tooling",
    categoryTitle: "Testing, Tools & Deployment",
    iconKey: "git",
    brandColor: "#F05032",
    contextType: "Project & Internship",
    context: "Version control, branching, and collaborative code workflows across projects and internships.",
    projectHighlight: "All Projects & Internships",
  },
  {
    name: "GitHub",
    category: "tooling",
    categoryTitle: "Testing, Tools & Deployment",
    iconKey: "github",
    brandColor: "#6E7681",
    contextType: "Project & Internship",
    context: "Repository hosting, pull requests, and source-connected deployments.",
    projectHighlight: "All Public Repositories",
  },
  {
    name: "DB Visualizer",
    category: "tooling",
    categoryTitle: "Testing, Tools & Deployment",
    iconKey: "dbvisualizer",
    brandColor: "#3B82F6",
    contextType: "Internship",
    context: "Database inspection and verifying test data values during QA automation debugging.",
    projectHighlight: "RealPage Internship",
  },
  {
    name: "Vercel",
    category: "tooling",
    categoryTitle: "Testing, Tools & Deployment",
    iconKey: "vercel",
    brandColor: "#9333EA",
    contextType: "Project",
    context: "Git-connected frontend hosting for React and Vite applications.",
    projectHighlight: "LearnAI, Clean Code & Nav Portfolio",
  },
  {
    name: "Render",
    category: "tooling",
    categoryTitle: "Testing, Tools & Deployment",
    iconKey: "render",
    brandColor: "#46E3B7",
    contextType: "Project",
    context: "Hosting Node.js and Express REST API backend services.",
    projectHighlight: "Clean Code & Nav Portfolio",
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
