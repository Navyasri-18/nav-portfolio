import Reveal from "./Reveal";
import { profile, quickScanPillars, stats } from "../data/portfolio";

export default function StatsQuickScan() {
  return (
    <section className="border-t border-[var(--color-border)] py-16 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Email & Location bar */}
        <Reveal>
          <div className="font-mono text-xs text-[var(--color-muted)] flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-[var(--color-text)] transition-colors"
            >
              ✉ {profile.email}
            </a>
            <span className="text-[var(--color-border)] hidden sm:inline">————</span>
            <span>{profile.location}</span>
          </div>
        </Reveal>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--color-border)]">
          {stats.map((stat, idx) => {
            const borderClasses =
              idx === 0
                ? "border-r border-b lg:border-b-0 border-[var(--color-border)]"
                : idx === 1
                ? "lg:border-r border-b lg:border-b-0 border-[var(--color-border)]"
                : idx === 2
                ? "border-r border-[var(--color-border)]"
                : "";

            return (
              <Reveal key={stat.label} delay={0.05 * (idx + 1)} className={`py-8 px-4 sm:px-8 ${borderClasses}`}>
                <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--color-text)]">
                  {stat.value}
                </div>
                <div className="font-mono text-[11px] tracking-[0.2em] text-[var(--color-muted)] uppercase mt-3">
                  {stat.label}
                </div>
              </Reveal>
            );
          })}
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
            {quickScanPillars.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={0.1 + idx * 0.05} className="border-l border-[var(--color-border)] pl-6 py-2">
                <span className="font-mono text-xs text-[var(--color-accent)] block mb-3">{pillar.index}</span>
                <h3 className="font-display font-semibold text-lg mb-2 text-[var(--color-text)]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
