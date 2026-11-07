import React from 'react';
import { Project } from '../types/portfolio';
import { WebGLHero } from '../components/hero/WebGLHero';
import { CapabilitiesSection } from '../components/sections/CapabilitiesSection';
import { SelectedWorkSection } from '../components/sections/SelectedWorkSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ContactSection } from '../components/sections/ContactSection';
import { Footer } from '../components/layout/Footer';

interface HomePageProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onOpenArchive: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  projects,
  onSelectProject,
  onOpenArchive,
}) => {
  return (
    <div className="w-full bg-[#0D1321]">
      {/* SECTION 1 — IMMERSIVE WEBGL RIBBON HERO */}
      <WebGLHero
        projects={projects}
        onSelectProject={onSelectProject}
        onOpenArchive={onOpenArchive}
      />

      {/* Main Content Sections */}
      <main>
        {/* SECTION 2 — CAPABILITIES & OUTCOMES */}
        <CapabilitiesSection />

        {/* SECTION 3 — FEATURED CASE STUDIES */}
        <SelectedWorkSection projects={projects} onSelectProject={onSelectProject} />

        {/* SECTION 4 — STUDIO PHILOSOPHY & PILLARS */}
        <AboutSection />

        {/* SECTION 5 — AGENCY PROCESS */}
        <ProcessSection />

        {/* SECTION 6 — INITIATE PROJECT / CONTACT */}
        <ContactSection />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};
