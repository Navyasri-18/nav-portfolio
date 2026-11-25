import Reveal from "./Reveal";
import SectionTag from "./SectionTag";

export default function About() {
  const specs = [
    { label: "FOCUS", value: "Full-stack · AI products" },
    { label: "EDUCATION", value: "B.Tech · Data Science" },
    { label: "BASED IN", value: "Hyderabad, India" },
    { label: "WORKING WITH", value: "React · TypeScript · Node" },
  ];

  return (
    <section id="about" className="py-24 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTag index="01" label="A LITTLE CONTEXT" />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-16 max-w-4xl text-[var(--color-text)]">
            A developer who cares about the whole surface.
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <Reveal delay={0.15}>
              <p className="text-xl sm:text-2xl font-light text-[var(--color-text)] leading-relaxed">
                I work across the interface, the API, and the details in between. My projects sit at the intersection of full-stack product building, AI integrations, and making complex workflows feel clear.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-base text-[var(--color-muted)] leading-relaxed">
                From a real-time interview workspace to an AI learning system, I enjoy turning a technical idea into something people can actually use. Right now, I'm growing through hands-on engineering internships and a Data Science degree at MLR Institute of Technology.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.2} className="border-t border-[var(--color-border)]">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between py-4 border-b border-[var(--color-border)] text-sm"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-muted)]">
                    {spec.label}
                  </span>
                  <span className="font-medium text-[var(--color-text)]">
                    {spec.value}
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
