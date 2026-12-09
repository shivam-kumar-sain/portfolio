import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { AIEngineering } from "@/components/sections/AIEngineering";
import { Projects } from "@/components/sections/Projects";
import { Architecture } from "@/components/sections/Architecture";
import { EngineeringLab } from "@/components/sections/EngineeringLab";
import { Contact } from "@/components/sections/Contact";
import { ResumePage } from "@/pages/ResumePage";

const homeTitle = "Shivam Kumar — Python Full Stack Developer & AI Engineer";

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  useEffect(() => {
    document.title = homeTitle;
  }, []);

  return (
    <>
      <Navbar />
      <ScrollProgress />
      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <AIEngineering />
        <Projects />
        <Architecture />
        <EngineeringLab />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <a
        href="#main-content"
        className="sr-only z-[70] rounded-full border border-gold/40 bg-ink px-4 py-2 text-sm text-gold focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
