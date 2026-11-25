export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-10 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[var(--color-muted)]">
        <div>© 2026 Navyasri Kamble</div>
        <div>Built with clarity · React · Vite</div>
        <button
          onClick={scrollToTop}
          className="hover:text-[var(--color-text)] transition cursor-pointer"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
