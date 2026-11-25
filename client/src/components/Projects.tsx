import { useState } from "react";
import { FiArrowUpRight, FiGithub, FiX } from "react-icons/fi";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";

interface ProjectData {
  index: string;
  category: string;
  title: string;
  description: string;
  codeSnippet: string;
  codeComment: string;
  tags: string[];
  live?: string;
  github?: string;
  demonstrates: string;
  deploymentStatus: string;
}

const PROJECT_LIST: ProjectData[] = [
  {
    index: "01",
    category: "REAL-TIME INTERVIEW PLATFORM",
    title: "DevConnect",
    description:
      "A production-deployed workspace that brings live video, collaborative code editing, chat, and multi-language execution into one focused interview flow.",
    codeSnippet: 'const project = "DevConnect";',
    codeComment: "// 97 Lighthouse accessibility score",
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
    tags: ["React", "Node.js", "Gemini 2.5 Pro", "CodeMirror 6"],
    live: "https://clean-code-ai.vercel.app",
    github: "https://github.com/Navyasri-18/clean-code",
    demonstrates:
      "Product thinking, practical architecture, and a focus on making a technically complex workflow feel straightforward.",
    deploymentStatus: "Deployed on Vercel + Render",
  },
];

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState<ProjectData | null>(null);

  return (
    <section id="projects" className="py-24 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTag index="03" label="SELECTED WORK" />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-4 text-[var(--color-text)]">
            Ideas, made tangible.
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-muted)] max-w-2xl mb-16">
            A small selection of systems I've designed, built, and brought closer to production.
          </p>
        </Reveal>

        <div className="space-y-12">
          {PROJECT_LIST.map((proj, idx) => {
            const isEven = idx % 2 === 1;

            const MockupBox = (
              <div className="relative border border-[var(--color-border)] bg-[var(--color-surface)]/60 rounded-xl p-6 sm:p-8 flex flex-col justify-between min-h-[300px]">
                <div className="flex items-center justify-between text-xs font-mono text-[var(--color-muted)] mb-8">
                  <span>{proj.index}</span>
                  <span className="uppercase tracking-widest">{proj.category}</span>
                </div>

                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)]/80 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                  </div>

                  <div className="font-mono text-xs sm:text-sm space-y-2 pt-2">
                    <div className="text-[var(--color-accent)] font-medium">
                      {proj.codeSnippet}
                    </div>
                    <div className="text-[var(--color-muted)]">
                      {proj.codeComment}
                    </div>
                  </div>

                  {/* Visual code bars */}
                  <div className="pt-2 space-y-2">
                    <div className="h-1.5 w-3/4 rounded-full bg-[var(--color-accent)]/80" />
                    <div className="h-1.5 w-2/3 rounded-full bg-[var(--color-border)]" />
                    <div className="h-1.5 w-1/2 rounded-full bg-[var(--color-border)]" />
                  </div>
                </div>

                <div className="pt-6 font-mono text-[11px] uppercase tracking-widest text-[var(--color-muted)]">
                  CASE STUDY / {proj.index}
                </div>
              </div>
            );

            const ContentBox = (
              <div className="flex flex-col justify-center space-y-6">
                <span className="font-mono text-xs tracking-widest uppercase text-[var(--color-accent)]">
                  {proj.category}
                </span>

                <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--color-text)]">
                  {proj.title}
                </h3>

                <p className="text-base text-[var(--color-muted)] leading-relaxed">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-3 py-1 rounded border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-4 text-sm font-medium">
                  <button
                    onClick={() => setActiveModalProject(proj)}
                    className="inline-flex items-center gap-1.5 text-[var(--color-text)] hover:text-[var(--color-accent)] transition font-mono text-xs tracking-wider uppercase cursor-pointer"
                  >
                    View case study <FiArrowUpRight />
                  </button>

                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--color-muted)] hover:text-[var(--color-text)] transition font-mono text-xs tracking-wider uppercase"
                    >
                      <FiGithub size={14} /> GITHUB
                    </a>
                  )}

                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--color-muted)] hover:text-[var(--color-text)] transition font-mono text-xs tracking-wider uppercase"
                    >
                      <FiArrowUpRight size={14} /> LIVE
                    </a>
                  )}
                </div>
              </div>
            );

            return (
              <Reveal key={proj.title} delay={0.1}>
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/30">
                  {isEven ? (
                    <>
                      {ContentBox}
                      {MockupBox}
                    </>
                  ) : (
                    <>
                      {MockupBox}
                      {ContentBox}
                    </>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      {activeModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6 sm:p-10 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalProject(null)}
              aria-label="Close modal"
              className="absolute top-6 right-6 p-2 rounded-lg border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-accent)] transition cursor-pointer"
            >
              <FiX size={18} />
            </button>

            <div>
              <span className="font-mono text-xs tracking-widest uppercase text-[var(--color-muted)]">
                {activeModalProject.category} · {activeModalProject.index}
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--color-text)] mt-2">
                {activeModalProject.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--color-muted)] mt-3 leading-relaxed">
                {activeModalProject.description}
              </p>
            </div>

            <div className="border-t border-[var(--color-border)] pt-6 grid sm:grid-cols-2 gap-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] block mb-2">
                  WHAT IT DEMONSTRATES
                </span>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  {activeModalProject.demonstrates}
                </p>
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)] block mb-2">
                  TECHNOLOGY STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 rounded border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-4 py-3 flex items-center gap-2 font-mono text-xs text-[var(--color-muted)]">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{activeModalProject.deploymentStatus}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
