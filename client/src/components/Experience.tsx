import Reveal from "./Reveal";
import SectionTag from "./SectionTag";

export default function Experience() {
  const experiences = [
    {
      index: "01",
      period: "JUN 2026 — PRESENT",
      role: "Software Engineer Intern",
      company: "RealPage, Inc.",
      location: "Hyderabad",
      points: [
        "Write and execute Selenium test scripts with Java and TestNG for AIRM and YieldStar, enterprise AI-powered revenue management products.",
        "Validate critical workflows across production-grade platforms through automated regression testing and release-readiness checks.",
        "Support quality assurance for software serving the global real estate industry.",
      ],
    },
    {
      index: "02",
      period: "MAR 2026 — JUN 2026",
      role: "Full Stack Developer Intern",
      company: "Qmics Solutions Pvt. Ltd.",
      location: "Hyderabad",
      points: [
        "Built production-ready features in React 18, TypeScript, and Vite for a Compliance Management System and SeedSphere.",
        "Collaborated with a 3-member cross-company team using agile workflows.",
        "Helped replace fragmented spreadsheet tracking with a unified, auditable data flow across 6 user roles.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTag index="02" label="EXPERIENCE" />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-4 text-[var(--color-text)]">
            Learning by shipping.
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-muted)] max-w-2xl mb-16">
            Hands-on roles across enterprise quality engineering and full-stack product development.
          </p>
        </Reveal>

        <div className="relative border-l border-[var(--color-border)] ml-3 sm:ml-4 pl-8 sm:pl-12 space-y-16">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company} delay={i * 0.15} className="relative">
              {/* Timeline target node */}
              <div className="absolute -left-[41px] sm:-left-[57px] top-1 flex items-center justify-center">
                <span className="relative flex h-5 w-5 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full rounded-full border border-[var(--color-accent)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent)]"></span>
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
                    {exp.period}
                  </span>
                  <span className="font-mono text-xs text-[var(--color-muted)]">
                    {exp.index}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[var(--color-text)]">
                  {exp.role}
                </h3>
                <p className="text-sm mt-1">
                  <span className="text-[var(--color-accent)] font-medium">{exp.company}</span>
                  <span className="text-[var(--color-muted)]"> · {exp.location}</span>
                </p>

                <div className="border-t border-[var(--color-border)] my-6" />

                <div className="space-y-3 text-sm sm:text-base text-[var(--color-muted)] leading-relaxed">
                  {exp.points.map((pt, idx) => (
                    <p key={idx}>{pt}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
