import { useState, type FormEvent } from "react";
import { FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import Reveal from "./Reveal";
import { profile } from "../data/portfolio";
import { sendContactMessage } from "../lib/api";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      await sendContactMessage(form);
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Failed to send message. Please email directly."
      );
    }
  };

  return (
    <section id="contact" className="py-24 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column */}
        <div className="lg:col-span-5 space-y-8">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-muted)] mb-3">
              05 / CONTACT
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-tight text-[var(--color-text)]">
              Have a useful problem{" "}
              <span className="text-[var(--color-accent)] block">in mind?</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed">
              Tell me a little about what you're working on. I'll get back to you at{" "}
              <a
                href={`mailto:${profile.email}`}
                className="text-[var(--color-accent)] underline underline-offset-4 hover:opacity-80 transition"
              >
                {profile.email}
              </a>
              .
            </p>
          </Reveal>

          <Reveal delay={0.2} className="space-y-4 pt-2">
            <div>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-3 text-sm text-[var(--color-muted)] hover:text-[var(--color-text)] transition"
              >
                <FiMail size={16} aria-hidden="true" />
                <span>Email me</span>
              </a>
            </div>
            <div>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm text-[var(--color-muted)] hover:text-[var(--color-text)] transition"
              >
                <FiGithub size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
            <div>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm text-[var(--color-muted)] hover:text-[var(--color-text)] transition"
              >
                <FiLinkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right Column Form */}
        <div className="lg:col-span-7">
          <Reveal delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/40 p-8 sm:p-10 space-y-8"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] block mb-3"
                >
                  NAME
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-[var(--color-border)] pb-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/75 focus:border-[var(--color-accent)] transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] block mb-3"
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full bg-transparent border-b border-[var(--color-border)] pb-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/75 focus:border-[var(--color-accent)] transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)] block mb-3"
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What are you building?"
                  className="w-full bg-transparent border-b border-[var(--color-border)] pb-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/75 focus:border-[var(--color-accent)] transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-4 rounded-xl bg-[var(--color-accent)] text-white font-medium text-sm hover:opacity-95 transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[var(--color-accent)]/20 disabled:opacity-60"
              >
                <span>{status === "loading" ? "Sending..." : "Send message"}</span>
                <FiSend size={15} aria-hidden="true" />
              </button>

              <div aria-live="polite">
                {status === "success" && (
                  <p className="font-mono text-xs text-emerald-400 text-center">
                    ✓ Message sent — thank you for reaching out!
                  </p>
                )}
                {status === "error" && (
                  <p role="alert" className="font-mono text-xs text-red-400 text-center">
                    ✕ {error || "Failed to send message. Please email directly."}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
