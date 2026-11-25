import { FiCheck, FiGithub } from "react-icons/fi";
import Reveal from "./Reveal";
import { profile } from "../data/portfolio";

export default function Achievements() {
  const credentials = [
    { title: "NPTEL Elite · Data Science for Engineers · 2025" },
    { title: "NPTEL Elite · Python for Data Science · 2026" },
    { title: "IBM SkillsBuild · Generative AI for Software Development · 2026" },
  ];

  return (
    <section className="py-24 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Public Activity Section */}
        <div>
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-muted)] mb-3">
              PUBLIC ACTIVITY · NAVYASRI-18
            </p>
          </Reveal>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[var(--color-text)]">
                Open work,{" "}
                <span className="text-[var(--color-accent)] block">in public.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-accent)] bg-[var(--color-surface)]/60 text-sm font-medium transition text-[var(--color-text)]"
              >
                <FiGithub size={16} />
                <span>View profile ↗</span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/20 p-6 font-mono text-xs text-[var(--color-muted)]">
              GitHub activity is temporarily unavailable. Visit the public profile to explore current work.
            </div>
          </Reveal>
        </div>

        {/* Education & Credentials 2-Col Grid */}
        <div className="grid lg:grid-cols-2 gap-12 pt-4">
          {/* Education */}
          <Reveal delay={0.1}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] block mb-6">
              EDUCATION
            </span>

            <div className="border-t border-[var(--color-border)] pt-6 flex items-start gap-4">
              <div className="h-12 w-12 rounded-lg bg-[var(--color-accent)] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                MLRIT
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--color-text)]">
                  MLR Institute of Technology
                </h3>
                <p className="text-sm text-[var(--color-muted)] mt-1">
                  B.Tech in Data Science
                </p>
                <p className="font-mono text-xs text-[var(--color-muted)] mt-1">
                  2023 — 2027 · CGPA 9.33 · Hyderabad
                </p>
              </div>
            </div>
          </Reveal>

          {/* Credentials & Signals */}
          <Reveal delay={0.15}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] block mb-6">
              CREDENTIALS &amp; SIGNALS
            </span>

            <div className="border-t border-[var(--color-border)]">
              {credentials.map((cred) => (
                <div
                  key={cred.title}
                  className="flex items-center gap-3 py-4 border-b border-[var(--color-border)] text-sm text-[var(--color-text)]"
                >
                  <FiCheck className="text-[var(--color-accent)] shrink-0" size={16} />
                  <span>{cred.title}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
