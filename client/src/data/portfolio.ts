export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  points: string[];
  tags: string[];
  live?: string;
  github?: string;
  image?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AchievementItem {
  title: string;
  meta: string;
  description: string;
}

export const profile = {
  name: "Navyasri Kamble",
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

export const experience: ExperienceItem[] = [
  {
    role: "Software Engineer Intern",
    company: "RealPage, Inc.",
    location: "Hyderabad",
    period: "Jun 2026 — Present",
    points: [
      "QA automation engineer for AIRM and YieldStar, RealPage's enterprise AI-powered revenue management products — writing and executing Selenium (Java + TestNG) test scripts to ensure functional accuracy and release readiness at scale.",
      "Validating critical workflows across production-grade enterprise platforms through automated regression testing, directly supporting quality assurance for software serving the global real estate industry.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Qmics Solutions Pvt. Ltd.",
    location: "Hyderabad",
    period: "Mar 2026 — Jun 2026",
    points: [
      "Contributed to full-stack development of a Compliance Management System and SeedSphere — a 5-module enterprise platform, building production-ready features in React 18, TypeScript & Vite that were successfully released to market.",
      "Collaborated with a 3-member cross-company team following agile workflows, replacing fragmented spreadsheet tracking with a unified auditable data flow across 6 user roles.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    title: "DevConnect",
    description: "Real-time remote interview platform (MERN)",
    points: [
      "Production-deployed MERN platform for real-time remote interviews with live video, collaborative code editing, and multi-language execution via Piston API — hosted on Sevalla with JWT authentication.",
      "Engineered real-time session management using Stream API, delivering a synchronized code editor + chat + video workspace in a single unified interview workflow.",
      "Designed a responsive UI achieving a 97 Lighthouse Accessibility score, with a curated problem library and difficulty-based coding challenges.",
    ],
    tags: ["MongoDB", "Express", "React", "Node.js", "Stream API", "Piston API", "JWT"],
    live: "https://devconnect-ee23c.sevalla.app/",
    github: "https://github.com/Navyasri-18/DevConnect",
  },
  {
    title: "LearnAI",
    description: "AI-based personalised learning system",
    points: [
      "Built the complete frontend for an AI EdTech platform — resume parsing, skill gap detection, and 4-week personalized roadmap generation via OpenAI API.",
      "Designed an animated, progress-trackable roadmap UI with adaptive weekly cards and a resume-aware AI chatbot.",
      "Delivered as part of Zignasa2k25 Hackathon with a 3-member team — deployed on Vercel.",
    ],
    tags: ["React", "Vite", "Tailwind", "Zustand", "Framer Motion", "OpenAI API"],
    live: "https://learn-ai-hackathon.vercel.app",
    github: "https://github.com/Navyasri-18/Zignasa-Hackathon-25",
  },
  {
    title: "Clean Code",
    description: "AI-powered code reviewer",
    points: [
      "Built an AI code review platform with React, Node.js, and Google Gemini 2.5 Pro delivering structured feedback on errors, fixes, and corrected output.",
      "Implemented auto language detection across 7 languages with a CodeMirror 6 editor featuring syntax highlighting, dark mode, and a VS Code-like editing experience.",
      "Deployed on Vercel + Render, powered by a clean REST API backend.",
    ],
    tags: ["React", "Node.js", "Gemini API", "CodeMirror 6", "REST API"],
    // TODO: add live/github links once available
  },
];

export const skills: SkillGroup[] = [
  { category: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "Java", "Python", "C"] },
  { category: "Frontend", items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Zustand", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"] },
  { category: "Database", items: ["MongoDB", "Mongoose"] },
  { category: "AI / APIs", items: ["Google Gemini API", "OpenAI API", "Stream API", "Piston API"] },
  { category: "Tooling & Test", items: ["Git", "GitHub", "Vercel", "Render", "Selenium", "DB Visualizer"] },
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
    description: "80+ LeetCode problems solved and growing.",
  },
];

export const education = [
  { degree: "B.Tech, Data Science", school: "MLR Institute of Technology, Hyderabad", period: "2023 — 2027", grade: "CGPA: 9.33" },
  { degree: "Class XII (MPC)", school: "SR Junior College, Hyderabad", period: "2023", grade: "CGPA: 9.67" },
  { degree: "Class X", school: "St. Alphonsa's High School, Hyderabad", period: "2021", grade: "CGPA: 10.0" },
];
