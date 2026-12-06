import { FiCheck } from "react-icons/fi";
import Reveal from "./Reveal";
import { achievements, education } from "../data/portfolio";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto">
        {/* Education & Credentials 2-Col Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <Reveal delay={0.1}>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] block mb-6">
              EDUCATION
            </h3>

            <div className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
              {education.map((edu, idx) => (
                <div key={edu.degree} className="py-5 flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-[var(--color-accent)] text-white font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    {idx === 0 ? "MLRIT" : idx === 1 ? "XII" : "X"}
                  </div>
                  <div>
                    <h4 className="font-display text-lg sm:text-xl font-semibold text-[var(--color-text)]">
                      {edu.school}
                    </h4>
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
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)] block mb-6">
              ACHIEVEMENTS &amp; CREDENTIALS
            </h3>

            <div className="border-t border-[var(--color-border)]">
              {achievements.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 py-4 border-b border-[var(--color-border)] text-sm text-[var(--color-text)]"
                >
                  <FiCheck className="text-[var(--color-accent)] shrink-0 mt-0.5" size={16} aria-hidden="true" />
                  <div>
                    <h4 className="font-medium text-[var(--color-text)]">
                      {item.title}{" "}
                      <span className="font-mono text-xs text-[var(--color-muted)] ml-1">
                        · {item.meta}
                      </span>
                    </h4>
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
