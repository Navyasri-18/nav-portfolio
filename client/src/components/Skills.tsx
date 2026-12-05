import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiC,
  SiReact,
  SiVite,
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
  SiGithub,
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
  TbDatabase,
  TbTools,
} from "react-icons/tb";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";
import {
  coreStack,
  skillCategories,
  skillItems,
  type SkillCategoryId,
  type SkillItemData,
} from "../data/portfolio";

const SKILL_ICON_MAP: Record<string, IconType> = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  java: FaJava,
  python: SiPython,
  c: SiC,
  react: SiReact,
  vite: SiVite,
  html5: SiHtml5,
  css3: SiCss,
  tailwind: SiTailwindcss,
  zustand: TbLayersLinked,
  framer: SiFramer,
  nodejs: SiNodedotjs,
  express: SiExpress,
  rest: TbApi,
  jwt: SiJsonwebtokens,
  mongodb: SiMongodb,
  mongoose: SiMongoose,
  gemini: SiGooglegemini,
  openai: TbBrandOpenai,
  stream: TbBroadcast,
  piston: TbTerminal2,
  git: SiGit,
  github: SiGithub,
  dbvisualizer: TbDatabase,
  selenium: SiSelenium,
  vercel: SiVercel,
  render: SiRender,
};

const CATEGORY_ICON_MAP: Record<"all" | SkillCategoryId, IconType> = {
  all: TbSparkles,
  languages: TbCode,
  frontend: TbCpu,
  backend: TbServer,
  "ai-apis": TbSparkles,
  tooling: TbTools,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<"all" | SkillCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<SkillItemData>(skillItems[1]); // Default to TypeScript
  const hudRef = useRef<HTMLDivElement>(null);

  const handleSelectSkill = (skill: SkillItemData) => {
    setSelectedSkill(skill);
    // On mobile/tablet, bring the Inspector HUD into view if it sits below the fold
    if (typeof window !== "undefined" && window.innerWidth < 1024 && hudRef.current) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      hudRef.current.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "nearest",
      });
    }
  };

  const resetFilters = () => {
    setActiveCategory("all");
    setSearchQuery("");
  };

  // Filter skills based on active category & search
  const filteredSkills = useMemo(() => {
    return skillItems.filter((skill) => {
      const matchesCategory =
        activeCategory === "all" || skill.category === activeCategory;
      const matchesSearch =
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.context.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.categoryTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.projectHighlight.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Group filtered skills by category for bento rendering
  const bentoGroups = useMemo(() => {
    const groups = skillCategories
      .filter((c): c is typeof c & { id: SkillCategoryId } => c.id !== "all")
      .map((c) => ({
        id: c.id,
        title: c.label,
        icon: CATEGORY_ICON_MAP[c.id],
        subtitle: c.subtitle || "",
        skills: filteredSkills.filter((s) => s.category === c.id),
      }));

    if (activeCategory === "all") {
      return groups.filter((g) => g.skills.length > 0);
    }
    return groups.filter((g) => g.id === activeCategory && g.skills.length > 0);
  }, [filteredSkills, activeCategory]);

  const SelectedSkillIcon = SKILL_ICON_MAP[selectedSkill.iconKey] || TbCode;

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
                  Overview of languages, frameworks, and tools used across my projects, internships, and coursework. Click or tap any skill to inspect where it was applied.
                </p>
              </div>

              {/* Quick Search */}
              <div className="relative min-w-[240px] sm:min-w-[280px]">
                <TbSearch
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-muted)] text-base"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Filter ${skillItems.length} skills...`}
                  aria-label="Filter skills and tools"
                  className="w-full pl-10 pr-16 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/75 focus:border-[var(--color-accent)] transition-colors shadow-2xs font-mono"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search query"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-[var(--color-muted)] hover:text-[var(--color-text)] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </Reveal>

          {/* Core Stack Bar */}
          <Reveal delay={0.15}>
            <div className="p-4 sm:p-5 rounded-2xl bg-[var(--color-surface)]/70 border border-[var(--color-border)] backdrop-blur-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent)] shrink-0" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-text)]">
                  CORE STACK
                </span>
                <span className="hidden sm:inline text-xs text-[var(--color-muted)]">
                  — Primary Technologies
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {coreStack.map((item) => {
                  const Icon = SKILL_ICON_MAP[item.iconKey] || TbCode;
                  return (
                    <div
                      key={item.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-surface-2)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-text)]"
                    >
                      <Icon style={{ color: item.color }} className="text-sm shrink-0" aria-hidden="true" />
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
            {skillCategories.map((cat) => {
              const Icon = CATEGORY_ICON_MAP[cat.id];
              const isActive = activeCategory === cat.id;
              const count =
                cat.id === "all"
                  ? skillItems.length
                  : skillItems.filter((s) => s.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? "bg-[var(--color-text)] text-[var(--color-bg)] font-semibold shadow-xs"
                      : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-accent)]"
                  }`}
                >
                  <Icon className="text-sm" aria-hidden="true" />
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[var(--color-bg)]/20 text-[var(--color-bg)]"
                        : "bg-[var(--color-surface-2)] text-[var(--color-muted)]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Bento Grid or Empty State */}
        {bentoGroups.length > 0 ? (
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
                        <GroupIcon className="text-sm text-[var(--color-accent)]" aria-hidden="true" />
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
                      const SkillIcon = SKILL_ICON_MAP[skill.iconKey] || TbCode;
                      const isSelected = selectedSkill.name === skill.name;

                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => handleSelectSkill(skill)}
                          aria-pressed={isSelected}
                          className={`group relative inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-sm transition-all duration-200 cursor-pointer text-left ${
                            isSelected
                              ? "bg-[var(--color-surface)] border-[var(--color-accent)] ring-1 ring-[var(--color-accent)]/30 shadow-md shadow-[var(--color-accent)]/10 -translate-y-0.5"
                              : "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:-translate-y-0.5 hover:shadow-xs"
                          }`}
                        >
                          <div
                            className="w-5 h-5 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                            style={{ color: skill.brandColor }}
                          >
                            <SkillIcon className="text-base" aria-hidden="true" />
                          </div>

                          <span className="font-medium text-xs sm:text-sm text-[var(--color-text)]">
                            {skill.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/40 p-10 text-center space-y-4">
            <p className="font-mono text-sm text-[var(--color-muted)]">
              No skills match &ldquo;{searchQuery}&rdquo; in this category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-xs font-mono uppercase tracking-wider text-[var(--color-text)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
            >
              Reset filter
            </button>
          </div>
        )}

        {/* Interactive Context Inspector HUD */}
        <Reveal delay={0.25}>
          <div
            ref={hudRef}
            aria-live="polite"
            className="p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-md shadow-sm relative overflow-hidden min-h-[120px]"
          >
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
                    <SelectedSkillIcon className="text-3xl" aria-hidden="true" />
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
                        {selectedSkill.contextType}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base text-[var(--color-text)]/90 leading-relaxed max-w-2xl">
                      {selectedSkill.context}
                    </p>
                  </div>
                </div>

                {/* Right Side: Project / Experience Context */}
                <div className="lg:border-l lg:border-[var(--color-border)] lg:pl-8 flex flex-col justify-center min-w-[240px]">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--color-muted)] uppercase tracking-wider mb-1">
                    <TbInfoCircle className="text-sm text-[var(--color-accent)]" aria-hidden="true" />
                    <span>Where Applied</span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--color-text)] bg-[var(--color-surface-2)]/60 px-3.5 py-2 rounded-xl border border-[var(--color-border)]">
                    {selectedSkill.projectHighlight}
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
