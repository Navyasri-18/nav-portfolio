import Navbar from "./components/Navbar";
import PointerDot from "./components/PointerDot";
import Hero from "./components/Hero";
import StatsQuickScan from "./components/StatsQuickScan";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <PointerDot />
      <Navbar />
      <main>
        <Hero />
        <StatsQuickScan />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
