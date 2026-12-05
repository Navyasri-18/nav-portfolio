import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiX } from "react-icons/fi";
import Reveal from "./Reveal";
import SectionTag from "./SectionTag";
import { projects, type ProjectItem } from "../data/portfolio";

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openModal = (proj: ProjectItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setActiveModalProject(proj);
  };

  const closeModal = () => {
    setActiveModalProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!activeModalProject) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModalProject]);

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
          {projects.map((proj, idx) => {
            const isEven = idx % 2 === 1;

            const MockupBox = (
              <div
                className={`relative border border-[var(--color-border)] bg-[var(--color-surface)]/60 rounded-xl p-6 sm:p-8 flex flex-col justify-between min-h-[300px] ${
                  isEven ? "lg:order-2" : "lg:order-1"
                }`}
              >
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
              <div
                className={`flex flex-col justify-center space-y-6 ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}
              >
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
                    onClick={(e) => openModal(proj, e.currentTarget)}
                    className="inline-flex items-center gap-1.5 text-[var(--color-text)] hover:text-[var(--color-accent)] transition font-mono text-xs tracking-wider uppercase cursor-pointer"
                  >
                    View case study <FiArrowUpRight aria-hidden="true" />
                  </button>

                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--color-muted)] hover:text-[var(--color-text)] transition font-mono text-xs tracking-wider uppercase"
                    >
                      <FiGithub size={14} aria-hidden="true" /> GITHUB
                    </a>
                  )}

                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--color-muted)] hover:text-[var(--color-text)] transition font-mono text-xs tracking-wider uppercase"
                    >
                      <FiArrowUpRight size={14} aria-hidden="true" /> LIVE
                    </a>
                  )}
                </div>
              </div>
            );

            return (
              <Reveal key={proj.title} delay={0.1}>
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center p-6 sm:p-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/30">
                  {MockupBox}
                  {ContentBox}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.18 }}
              className="relative w-full max-w-2xl rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6 sm:p-10 shadow-2xl space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeBtnRef}
                onClick={closeModal}
                aria-label={`Close ${activeModalProject.title} case study modal`}
                className="absolute top-6 right-6 p-2 rounded-lg border border-[var(--color-border)] text-[var(--color-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-accent)] transition cursor-pointer"
              >
                <FiX size={18} aria-hidden="true" />
              </button>

              <div>
                <span className="font-mono text-xs tracking-widest uppercase text-[var(--color-muted)]">
                  {activeModalProject.category} · {activeModalProject.index}
                </span>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--color-text)] mt-2"
                >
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

              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[var(--color-muted)]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{activeModalProject.deploymentStatus}</span>
                </div>
                <div className="flex items-center gap-4">
                  {activeModalProject.github && (
                    <a
                      href={activeModalProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--color-text)] hover:text-[var(--color-accent)] transition uppercase"
                    >
                      <FiGithub size={14} aria-hidden="true" /> GITHUB
                    </a>
                  )}
                  {activeModalProject.live && (
                    <a
                      href={activeModalProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[var(--color-text)] hover:text-[var(--color-accent)] transition uppercase"
                    >
                      <FiArrowUpRight size={14} aria-hidden="true" /> LIVE
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
