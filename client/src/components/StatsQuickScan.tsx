import Reveal from "./Reveal";

export default function StatsQuickScan() {
  return (
    <section className="border-t border-[var(--color-border)] py-16 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Email & Location bar */}
        <Reveal>
          <div className="font-mono text-xs text-[var(--color-muted)] flex items-center gap-3">
            <span>✉ navyak1585@gmail.com</span>
            <span className="text-[var(--color-border)]">————</span>
            <span>Hyderabad, India</span>
          </div>
        </Reveal>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--color-border)]">
          <Reveal delay={0.05} className="py-8 px-4 sm:px-8 border-r border-b lg:border-b-0 border-[var(--color-border)]">
            <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--color-text)]">
              02
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-[var(--color-muted)] uppercase mt-3">
              INTERNSHIPS
            </div>
          </Reveal>

          <Reveal delay={0.1} className="py-8 px-4 sm:px-8 lg:border-r border-b lg:border-b-0 border-[var(--color-border)]">
            <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--color-text)]">
              03
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-[var(--color-muted)] uppercase mt-3">
              SELECTED BUILDS
            </div>
          </Reveal>

          <Reveal delay={0.15} className="py-8 px-4 sm:px-8 border-r border-[var(--color-border)]">
            <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--color-text)]">
              97
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-[var(--color-muted)] uppercase mt-3">
              LIGHTHOUSE ACCESSIBILITY
            </div>
          </Reveal>

          <Reveal delay={0.2} className="py-8 px-4 sm:px-8">
            <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--color-text)]">
              9.33
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] text-[var(--color-muted)] uppercase mt-3">
              CURRENT CGPA
            </div>
          </Reveal>
        </div>

        {/* Quick Scan Section */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-4">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-muted)] mb-3">
              QUICK SCAN
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
              Built for the{" "}
              <span className="text-[var(--color-accent)] block">first 30 seconds.</span>
            </h2>
          </Reveal>

          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-6 sm:gap-4">
            <Reveal delay={0.1} className="border-l border-[var(--color-border)] pl-6 py-2">
              <span className="font-mono text-xs text-[var(--color-accent)] block mb-3">01</span>
              <h3 className="font-display font-semibold text-lg mb-2 text-[var(--color-text)]">
                Full-stack delivery
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                React, TypeScript, Node.js, MongoDB, REST APIs
              </p>
            </Reveal>

            <Reveal delay={0.15} className="border-l border-[var(--color-border)] pl-6 py-2">
              <span className="font-mono text-xs text-[var(--color-accent)] block mb-3">02</span>
              <h3 className="font-display font-semibold text-lg mb-2 text-[var(--color-text)]">
                AI in practice
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                Gemini, OpenAI, Stream, and Piston API integrations
              </p>
            </Reveal>

            <Reveal delay={0.2} className="border-l border-[var(--color-border)] pl-6 py-2">
              <span className="font-mono text-xs text-[var(--color-accent)] block mb-3">03</span>
              <h3 className="font-display font-semibold text-lg mb-2 text-[var(--color-text)]">
                Quality mindset
              </h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                Automation testing, accessibility, and production workflows
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
