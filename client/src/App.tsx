import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import PointerDot from "./components/PointerDot";
import Hero from "./components/Hero";
import StatsQuickScan from "./components/StatsQuickScan";
import About from "./components/About";
import Experience from "./components/Experience";

const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const Achievements = lazy(() => import("./components/Achievements"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
        <PointerDot />
        <Navbar />
        <main>
          <Hero />
          <StatsQuickScan />
          <About />
          <Experience />
          <Suspense fallback={null}>
            <Projects />
            <Skills />
            <Achievements />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
