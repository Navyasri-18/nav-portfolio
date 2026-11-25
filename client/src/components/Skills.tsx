import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiC,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiGooglegemini,
  SiGit,
  SiSelenium,
  SiVercel,
  SiRender,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import {
  TbBrandOpenai,
  TbBroadcast,
  TbTerminal2,
  TbLayersLinked,
  TbApi,
  TbSearch,
  TbSparkles,
  TbCode,
  TbServer,
  TbCpu,
  TbInfoCircle,
} from "react-icons/tb";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";

export interface SkillItem {
  name: string;
  category: "languages" | "frontend" | "backend" | "ai-tools";
  categoryTitle: string;
  icon: IconType;
  brandColor: string;
  badge: "Core" | "Primary" | "Enterprise" | "Production" | "Featured";
  context: string;
  projectHighlight?: string;
}

const ALL_SKILLS: SkillItem[] = [
  // Languages
  {
    name: "JavaScript (ES6+)",
    category: "languages",
    categoryTitle: "Languages",
    icon: SiJavascript,
    brandColor: "#F7DF1E",
    badge: "Core",
    context: "Core language powering modern full-stack web applications, asynchronous flows, and dynamic runtimes.",
    projectHighlight: "Every full-stack project",
  },
  {
    name: "TypeScript",
    category: "languages",
    categoryTitle: "Languages",
    icon: SiTypescript,
    brandColor: "#3178C6",
    badge: "Primary",
    context: "Strict type contracts, interfaces, and refactor-safe architectures across client and server.",
    projectHighlight: "DevConnect & LearnAI",
  },
  {
    name: "Java",
    category: "languages",
    categoryTitle: "Languages",
    icon: FaJava,
    brandColor: "#E76F00",
    badge: "Enterprise",
    context: "Used to develop and execute automated QA regression test suites for enterprise revenue platforms.",
    projectHighlight: "QA at RealPage",
  },
  {
    name: "Python",
    category: "languages",
    categoryTitle: "Languages",
    icon: SiPython,
    brandColor: "#387EB8",
    badge: "Core",
    context: "Data manipulation, backend automation scripts, and algorithmic data structure problem-solving.",
    projectHighlight: "Data Science degree & utilities",
  },
  {
    name: "C",
    category: "languages",
    categoryTitle: "Languages",
    icon: SiC,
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
    icon: SiReact,
    brandColor: "#00D8FF",
    badge: "Primary",
    context: "Component-driven architecture, custom hooks, and high-performance reactive interfaces.",
    projectHighlight: "DevConnect, LearnAI & Qmics",
  },
  {
    name: "HTML5",
    category: "frontend",
    categoryTitle: "Frontend",
    icon: SiHtml5,
    brandColor: "#E34F26",
    badge: "Core",
    context: "Semantic page structure adhering to WCAG standards with 97+ Lighthouse accessibility scores.",
    projectHighlight: "High accessibility builds",
  },
  {
    name: "CSS3",
    category: "frontend",
    categoryTitle: "Frontend",
    icon: SiCss,
    brandColor: "#1572B6",
    badge: "Core",
    context: "Modern CSS layouts with flexbox, grid, variable tokens, and cross-browser responsiveness.",
    projectHighlight: "Custom design systems",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    categoryTitle: "Frontend",
    icon: SiTailwindcss,
    brandColor: "#06B6D4",
    badge: "Primary",
    context: "Utility-first rapid UI development, design system tokens, and seamless dark/light theming.",
    projectHighlight: "All modern client interfaces",
  },
  {
    name: "Zustand",
    category: "frontend",
    categoryTitle: "Frontend",
    icon: TbLayersLinked,
    brandColor: "#E11D48",
    badge: "Primary",
    context: "Lightweight, boilerplate-free global client state management with reactive persistence.",
    projectHighlight: "LearnAI roadmap state",
  },
  {
    name: "Framer Motion",
    category: "frontend",
    categoryTitle: "Frontend",
    icon: SiFramer,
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
    icon: SiNodedotjs,
    brandColor: "#5FA04E",
    badge: "Primary",
    context: "Asynchronous runtime for scalable event-driven REST APIs and cloud backend services.",
    projectHighlight: "DevConnect & Clean Code API",
  },
  {
    name: "Express.js",
    category: "backend",
    categoryTitle: "Backend & Data",
    icon: SiExpress,
    brandColor: "#828282",
    badge: "Primary",
    context: "Fast HTTP web server framework with clean route controllers, validation, and error middlewares.",
    projectHighlight: "Production API services",
  },
  {
    name: "REST APIs",
    category: "backend",
    categoryTitle: "Backend & Data",
    icon: TbApi,
    brandColor: "#10B981",
    badge: "Core",
    context: "Predictable resource routing, idempotent verbs, structured error schemas, and pagination.",
    projectHighlight: "End-to-end client-server comms",
  },
  {
    name: "JWT Auth",
    category: "backend",
    categoryTitle: "Backend & Data",
    icon: SiJsonwebtokens,
    brandColor: "#D63AFF",
    badge: "Production",
    context: "Stateless security with JSON Web Tokens, HTTP-only cookies, and role-based access control.",
    projectHighlight: "DevConnect session management",
  },
  {
    name: "MongoDB",
    category: "backend",
    categoryTitle: "Backend & Data",
    icon: SiMongodb,
    brandColor: "#47A248",
    badge: "Primary",
    context: "Document-oriented database with flexible schemas, index optimization, and aggregation queries.",
    projectHighlight: "DevConnect persistent storage",
  },
  {
    name: "Mongoose",
    category: "backend",
    categoryTitle: "Backend & Data",
    icon: SiMongoose,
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
    icon: SiGooglegemini,
    brandColor: "#4E75F6",
    badge: "Featured",
    context: "Integrated Gemini 2.5 Pro to power automated code inspection, instant error detection, and syntax fixes.",
    projectHighlight: "Clean Code AI Reviewer",
  },
  {
    name: "OpenAI API",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    icon: TbBrandOpenai,
    brandColor: "#10A37F",
    badge: "Featured",
    context: "Integrated GPT models to parse uploaded resumes, extract skill gaps, and generate 4-week tailored roadmaps.",
    projectHighlight: "LearnAI (Zignasa Hackathon)",
  },
  {
    name: "Stream API",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    icon: TbBroadcast,
    brandColor: "#005FFF",
    badge: "Production",
    context: "Real-time audio, video, and persistent chat infrastructure connecting multiple interview participants.",
    projectHighlight: "DevConnect live interview room",
  },
  {
    name: "Piston API",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    icon: TbTerminal2,
    brandColor: "#38BDF8",
    badge: "Production",
    context: "Multi-language remote code execution engine running untrusted candidate code in sandboxed containers.",
    projectHighlight: "DevConnect code runner",
  },
  {
    name: "Git",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    icon: SiGit,
    brandColor: "#F05032",
    badge: "Core",
    context: "Feature branching, semantic pull requests, rebasing, and GitHub-driven agile collaboration.",
    projectHighlight: "Collaborative team workflows",
  },
  {
    name: "Selenium",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    icon: SiSelenium,
    brandColor: "#43B02A",
    badge: "Enterprise",
    context: "Automated regression and functional testing for AIRM & YieldStar enterprise platforms using Java + TestNG.",
    projectHighlight: "RealPage engineering internship",
  },
  {
    name: "Vercel",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    icon: SiVercel,
    brandColor: "#9333EA",
    badge: "Production",
    context: "Automated continuous delivery, preview deployments, and global edge CDN hosting for SPAs.",
    projectHighlight: "LearnAI & Clean Code frontends",
  },
  {
    name: "Render",
    category: "ai-tools",
    categoryTitle: "AI, APIs & Tooling",
    icon: SiRender,
    brandColor: "#46E3B7",
    badge: "Production",
    context: "Dockerized web service deployment with zero-downtime rolling deploys and managed health checks.",
    projectHighlight: "Clean Code REST backend",
  },
];

const CATEGORIES = [
  { id: "all", label: "ALL TOOLS", count: ALL_SKILLS.length, icon: TbSparkles },
  { id: "languages", label: "LANGUAGES", count: 5, icon: TbCode },
  { id: "frontend", label: "FRONTEND", count: 6, icon: TbCpu },
  { id: "backend", label: "BACKEND & DATA", count: 6, icon: TbServer },
  { id: "ai-tools", label: "AI, APIS & TOOLING", count: 8, icon: TbSparkles },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

const CORE_STACK = [
  { name: "React 19", icon: SiReact, color: "#00D8FF" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express.js", icon: SiExpress, color: "#828282" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Google Gemini", icon: SiGooglegemini, color: "#4E75F6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(ALL_SKILLS[1]); // Default to TypeScript

  // Filter skills based on active category & search
  const filteredSkills = useMemo(() => {
    return ALL_SKILLS.filter((skill) => {
      const matchesCategory =
        activeCategory === "all" || skill.category === activeCategory;
      const matchesSearch =
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.context.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.categoryTitle.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Group filtered skills by category for bento rendering
  const bentoGroups = useMemo(() => {
    const groups: {
      id: "languages" | "frontend" | "backend" | "ai-tools";
      title: string;
      icon: IconType;
      subtitle: string;
      skills: SkillItem[];
    }[] = [
      {
        id: "languages",
        title: "LANGUAGES",
        icon: TbCode,
        subtitle: "Multi-paradigm & type-safe development",
        skills: filteredSkills.filter((s) => s.category === "languages"),
      },
      {
        id: "frontend",
        title: "FRONTEND",
        icon: TbCpu,
        subtitle: "Accessible, reactive & animated interfaces",
        skills: filteredSkills.filter((s) => s.category === "frontend"),
      },
      {
        id: "backend",
        title: "BACKEND & DATA",
        icon: TbServer,
        subtitle: "Scalable APIs & document data modeling",
        skills: filteredSkills.filter((s) => s.category === "backend"),
      },
      {
        id: "ai-tools",
        title: "AI, APIS & TOOLING",
        icon: TbSparkles,
        subtitle: "LLM reasoning, real-time sync & CI/CD",
        skills: filteredSkills.filter((s) => s.category === "ai-tools"),
      },
    ];

    if (activeCategory === "all") {
      return groups.filter((g) => g.skills.length > 0);
    }
    return groups.filter((g) => g.id === activeCategory && g.skills.length > 0);
  }, [filteredSkills, activeCategory]);

  return (
    <section id="skills" className="py-24 px-6 border-t border-[var(--color-border)] relative">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div>
          <Reveal>
            <SectionTag index="04" label="TOOLKIT" />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[var(--color-text)]">
                  The tools behind the work.
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[var(--color-muted)] max-w-2xl">
                  Interactive overview of languages, frameworks, and AI services I build production systems with. Hover or tap any tool to inspect real-world context.
                </p>
              </div>

              {/* Quick Search */}
              <div className="relative min-w-[240px] sm:min-w-[280px]">
                <TbSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-muted)] text-base" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter 25 tools..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/70 focus:outline-none focus:border-[var(--color-accent)] transition-colors shadow-2xs font-mono"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[var(--color-muted)] hover:text-[var(--color-text)]"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          {/* Primary Daily Driver Stack Bar */}
          <Reveal delay={0.15}>
            <div className="p-4 sm:p-5 rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] backdrop-blur-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-accent)]" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-text)]">
                  DAILY DRIVER STACK
                </span>
                <span className="hidden sm:inline text-xs text-[var(--color-muted)]">
                  — Primary production engine
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {CORE_STACK.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-surface-2)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-accent)] transition-all cursor-default"
                    >
                      <Icon style={{ color: item.color }} className="text-sm shrink-0" />
                      <span>{item.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Filter Tabs */}
        <Reveal delay={0.2}>
          <div className="flex flex-wrap items-center gap-2 border-b border-[var(--color-border)] pb-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? "bg-[var(--color-text)] text-[var(--color-bg)] font-semibold shadow-xs"
                      : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-accent)]"
                  }`}
                >
                  <Icon className="text-sm" />
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[var(--color-bg)]/20 text-[var(--color-bg)]"
                        : "bg-[var(--color-surface-2)] text-[var(--color-muted)]"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {bentoGroups.map((group, groupIdx) => {
            const GroupIcon = group.icon;
            return (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: groupIdx * 0.05 }}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/40 p-6 sm:p-7 relative overflow-hidden backdrop-blur-xs flex flex-col justify-between hover:border-[var(--color-border)]/80 transition-shadow hover:shadow-md"
              >
                {/* Subtle ambient corner gradient */}
                <div
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-10 pointer-events-none blur-2xl"
                  style={{ background: "var(--color-accent)" }}
                />

                {/* Card Header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <GroupIcon className="text-sm text-[var(--color-accent)]" />
                      <h3 className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-text)]">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[var(--color-muted)]">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-muted)] shrink-0">
                    {group.skills.length} {group.skills.length === 1 ? "tool" : "tools"}
                  </span>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    const isSelected = selectedSkill.name === skill.name;

                    return (
                      <button
                        key={skill.name}
                        onClick={() => setSelectedSkill(skill)}
                        onMouseEnter={() => setSelectedSkill(skill)}
                        className={`group relative inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-sm transition-all duration-200 cursor-pointer text-left ${
                          isSelected
                            ? "bg-[var(--color-surface)] border-[var(--color-accent)] shadow-md shadow-[var(--color-accent)]/10 -translate-y-0.5"
                            : "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:-translate-y-0.5 hover:shadow-xs"
                        }`}
                      >
                        {/* Brand Icon with brand color */}
                        <div
                          className="w-5 h-5 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                          style={{ color: skill.brandColor }}
                        >
                          <SkillIcon className="text-base" />
                        </div>

                        <span className="font-medium text-xs sm:text-sm text-[var(--color-text)]">
                          {skill.name}
                        </span>

                        {/* Subtle Badge */}
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded uppercase tracking-wider transition-colors ${
                            skill.badge === "Featured" || skill.badge === "Primary"
                              ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)] font-semibold"
                              : "bg-[var(--color-surface-2)] text-[var(--color-muted)]"
                          }`}
                        >
                          {skill.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Live Interactive Context Inspector HUD */}
        <Reveal delay={0.25}>
          <div className="p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md shadow-sm relative overflow-hidden min-h-[120px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                {/* Left Side: Selected Tool Info */}
                <div className="flex items-start gap-5">
                  <div
                    className="w-14 h-14 rounded-2xl bg-[var(--color-surface-2)] border border-[var(--color-border)] flex items-center justify-center shrink-0 shadow-inner"
                    style={{ color: selectedSkill.brandColor }}
                  >
                    <selectedSkill.icon className="text-3xl transition-transform duration-300 transform hover:scale-110" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h4 className="font-display text-xl sm:text-2xl font-semibold text-[var(--color-text)]">
                        {selectedSkill.name}
                      </h4>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)] font-medium uppercase tracking-wider">
                        {selectedSkill.categoryTitle}
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-muted)] uppercase tracking-wider">
                        {selectedSkill.badge} Tier
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-[var(--color-text)]/90 leading-relaxed max-w-2xl">
                      {selectedSkill.context}
                    </p>
                  </div>
                </div>

                {/* Right Side: Production Evidence Tag */}
                <div className="lg:border-l lg:border-[var(--color-border)] lg:pl-8 flex flex-col justify-center min-w-[240px]">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--color-muted)] uppercase tracking-wider mb-1">
                    <TbInfoCircle className="text-sm text-[var(--color-accent)]" />
                    <span>Applied In Production</span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--color-text)] bg-[var(--color-surface-2)]/60 px-3.5 py-2 rounded-xl border border-[var(--color-border)]">
                    {selectedSkill.projectHighlight || "Production workflows"}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
