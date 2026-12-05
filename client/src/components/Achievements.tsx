import { FiCheck, FiGithub } from "react-icons/fi";
import Reveal from "./Reveal";
import { achievements, education, profile } from "../data/portfolio";

export default function Achievements() {
  return (
    <section className="py-24 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Public Profile Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-muted)] mb-3">
                PUBLIC ACTIVITY · NAVYASRI-18
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[var(--color-text)]">
                Open work,{" "}
                <span className="text-[var(--color-accent)] block">in public.</span>
              </h2>
            </Reveal>
          </div>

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

        {/* Education & Credentials 2-Col Grid */}
        <div className="grid lg:grid-cols-2 gap-12 pt-4">
          {/* Education */}
          <Reveal delay={0.1}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] block mb-6">
              EDUCATION
            </span>

            <div className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
              {education.map((edu, idx) => (
                <div key={edu.degree} className="py-5 flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-[var(--color-accent)] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    {idx === 0 ? "MLRIT" : idx === 1 ? "XII" : "X"}
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[var(--color-text)]">
                      {edu.school}
                    </h3>
                    <p className="text-sm text-[var(--color-muted)] mt-0.5">
                      {edu.degree}
                    </p>
                    <p className="font-mono text-xs text-[var(--color-muted)] mt-1">
                      {edu.period} · {edu.grade}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Achievements & Credentials */}
          <Reveal delay={0.15}>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] block mb-6">
              ACHIEVEMENTS &amp; CREDENTIALS
            </span>

            <div className="border-t border-[var(--color-border)]">
              {achievements.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 py-4 border-b border-[var(--color-border)] text-sm text-[var(--color-text)]"
                >
                  <FiCheck className="text-[var(--color-accent)] shrink-0 mt-0.5" size={16} />
                  <div>
                    <div className="font-medium text-[var(--color-text)]">
                      {item.title}{" "}
                      <span className="font-mono text-xs text-[var(--color-muted)] ml-1">
                        · {item.meta}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
