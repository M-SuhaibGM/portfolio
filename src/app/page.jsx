import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EmailSection from "./components/EmailSection";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import CertificatesPage from "./components/Certificates";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import AchievementsSection from "./components/AchievementsSection";
import GlobeBackground from "./components/GlobeBackground";
import dynamic from "next/dynamic";

// Real-time particle background. Client-only and lazy, so three.js stays out of the initial bundle.
const Background3D = dynamic(() => import("./components/Background3D"), { ssr: false });

export default function Home() {
  return (
    <div className="min-h-screen text-theme-text transition-colors duration-500">
      {/* Fixed WebGL canvas behind every section; the shape follows the scroll position */}
      <Background3D />
      <Navbar />

      <main className="overflow-x-clip">
        <section id="home" className="relative flex flex-col items-center justify-center pt-20 md:pt-0 min-h-[90vh] overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-30" />
          <div className="container relative z-10 mx-auto px-6">
            <HeroSection />
          </div>
        </section>

        <div className="container mx-auto px-6 space-y-24 py-20">

          <section id="about" className="scroll-mt-20">
            <AboutSection />
          </section>

          {/* The globe scene mounts (paused, preloading) once this wrapper nears the viewport, i.e. at Skills. */}
          <div className="relative space-y-24">
            <section id="skills" className="scroll-mt-20">
              <SkillsSection />
            </section>

            <section id="experience" className="scroll-mt-20">
              <ExperienceSection />
            </section>

            <section id="projects" className="scroll-mt-20">
              <ProjectsSection />
            </section>

            <section id="achievements" className="scroll-mt-20">
              <AchievementsSection />
            </section>

            <section id="certificates" className="scroll-mt-20">
              <CertificatesPage />
            </section>

            <section id="contact" className="scroll-mt-20">
              <EmailSection />
            </section>

            <GlobeBackground startId="certificates" focusId="contact" />
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
