import { motion } from "framer-motion";
import { profile } from "../data/portfolio";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-grid overflow-hidden">
      {/* Ambient gradient glow in background */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[700px] rounded-full opacity-15 blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--color-accent), transparent 70%)" }}
      />

      <div className="max-w-6xl mx-auto px-6 pt-32 pb-20 w-full relative">
        <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
          {/* Left Column: Eyebrow + Headline + Subtext + CTA Buttons */}
          <div>
            {/* Live Status Indicator Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] font-semibold">
                FULL-STACK DEVELOPER · AI SYSTEMS
              </span>
            </motion.div>

            {/* Impact Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.06] tracking-tight mb-6 text-[var(--color-text)]"
            >
              <span>Building useful</span>
              <br />
              <span>software</span>
              <br />
              <span className="text-[var(--color-accent)]">with a sharp point</span>
              <br />
              <span className="text-[var(--color-accent)]">of view.</span>
            </motion.h1>

            {/* Curated Subtext Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed max-w-xl mb-8"
            >
              I build production-minded web applications with the MERN and TypeScript ecosystem,
              pairing thoughtful interfaces with reliable backend systems and practical AI integrations.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] text-white font-medium px-6 py-3.5 hover:brightness-110 shadow-sm transition-all"
              >
                View selected work <FiArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] font-medium px-6 py-3.5 hover:border-[var(--color-text)] shadow-sm transition-all"
              >
                Download resume <FiArrowUpRight size={18} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Framed Portrait Card + Floating Chip + Caption */}
          <div className="flex flex-col items-center md:items-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[450px]"
            >
              {/* Ambient backdrop glow */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-3xl opacity-20 blur-2xl"
                style={{ background: "radial-gradient(circle, var(--color-accent), transparent 70%)" }}
              />

              {/* Floating wrapper */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-full"
              >
                {/* White / Surface frame */}
                <div className="relative w-full bg-[var(--color-surface)] p-3 rounded-2xl border border-[var(--color-border)] shadow-xl">
                  {/* Photo container */}
                  <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[var(--color-surface-2)]">
                    <picture>
                      <source srcSet="/profile.webp" type="image/webp" />
                      <img
                        src="/profile.jpg"
                        alt="Navyasri Kamble"
                        width={900}
                        height={1105}
                        className="w-full h-full object-cover"
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                      />
                    </picture>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Corner annotation */}
            <div className="mt-3 w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[450px] flex justify-end">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)]">
                01 / PROFILE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Scroll Indicator Arrow */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-colors"
        aria-label="Scroll to about"
      >
        <FiArrowDown aria-hidden="true" />
      </motion.a>
    </section>
  );
}
