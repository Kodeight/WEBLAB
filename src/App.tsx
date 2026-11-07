/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Project } from './types/portfolio';
import { fetchPortfolioProjects, DEFAULT_PROJECTS } from './lib/portfolio-api';
import { HeaderNavbar } from './components/navigation/HeaderNavbar';
import { ProjectDrawer } from './components/sections/ProjectDrawer';
import { LanguageProvider } from './context/LanguageContext';

// Pages
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PortfolioAppContent() {
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    // Fetch actual projects dynamically from existing portfolio API
    fetchPortfolioProjects().then((data) => {
      if (data && data.length > 0) {
        setProjects(data);
      }
    });
  }, []);

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setIsDrawerOpen(true);
  };

  const handleOpenArchive = () => {
    if (projects.length > 0 && !selectedProject) {
      setSelectedProject(projects[0]);
    }
    setIsDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0D1321] text-white selection:bg-white selection:text-[#0D1321]">
      <ScrollToTop />

      {/* Global Header Navigation */}
      <HeaderNavbar onOpenArchive={handleOpenArchive} />

      {/* Routes */}
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              projects={projects}
              onSelectProject={handleSelectProject}
              onOpenArchive={handleOpenArchive}
            />
          }
        />
        <Route path="/work" element={<WorkPage projects={projects} />} />
        <Route path="/work/:slug" element={<ProjectDetailPage projects={projects} />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage projects={projects} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {/* Interactive Quick Archive Project Drawer */}
      <ProjectDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        selectedProject={selectedProject}
        projects={projects}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <PortfolioAppContent />
      </BrowserRouter>
    </LanguageProvider>
  );
}
