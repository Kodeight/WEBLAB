import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../../types/portfolio';
import { getMainCategory } from '../../lib/portfolio-api';
import { X, ExternalLink, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface ProjectDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProject: Project | null;
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

type MainCatKey = 'all' | 'Site Vitrine' | 'E-Commerce' | 'Web Application & SaaS';

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({
  isOpen,
  onClose,
  selectedProject,
  projects,
  onSelectProject,
}) => {
  const { t } = useLanguage();
  const [filterCategory, setFilterCategory] = useState<MainCatKey>('all');

  const filterTabs: Array<{ id: MainCatKey; label: string }> = [
    { id: 'all', label: t.drawer.allCategory },
    { id: 'Site Vitrine', label: t.categories.siteVitrine },
    { id: 'E-Commerce', label: t.categories.eCommerce },
    { id: 'Web Application & SaaS', label: t.categories.webAppSaas },
  ];

  const getCategoryCount = (catId: MainCatKey) => {
    if (catId === 'all') return projects.length;
    return projects.filter((p) => getMainCategory(p) === catId).length;
  };

  const filteredProjects =
    filterCategory === 'all'
      ? projects
      : projects.filter((p) => getMainCategory(p) === filterCategory);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative w-full max-w-2xl h-full bg-[#0D1321] border-l border-white/10 shadow-2xl flex flex-col z-10 overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase">
                  {t.drawer.archiveTag}
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {selectedProject ? selectedProject.title : t.drawer.defaultTitle}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-[#151C2C] hover:bg-white/10 text-white transition-colors"
                aria-label={t.drawer.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Detailed View for Selected Project */}
              {selectedProject && (
                <div className="p-6 bg-[#151C2C] border border-white/10 rounded-xl space-y-4">
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-white/10 bg-[#0D1321]">
                    <img
                      src={selectedProject.desktopImage}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono-tech text-xs text-[#8A95A5] mb-1">
                        PROJ {selectedProject.number} // {selectedProject.category}
                      </div>
                      <h4 className="font-display text-2xl font-bold text-white">
                        {selectedProject.title}
                      </h4>
                    </div>

                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 bg-white hover:bg-slate-200 text-[#0D1321] rounded-lg text-xs font-display font-bold uppercase tracking-wider flex items-center gap-2 transition-colors shrink-0 shadow-md"
                    >
                      <span>{t.drawer.visitLive}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div>
                    <span className="font-mono-tech text-xs text-[#8A95A5] block mb-2 uppercase">
                      {t.drawer.techStack}
                    </span>
                    <div className="flex flex-wrap gap-1.5 font-mono-tech text-xs">
                      {selectedProject.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 bg-[#0D1321] border border-white/10 text-slate-300 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* All Projects Browser */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono-tech text-xs tracking-wider text-[#8A95A5] uppercase">
                    {t.drawer.allProjectsCount} ({projects.length})
                  </span>
                </div>

                {/* Categories filter */}
                <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none font-mono-tech text-xs">
                  {filterTabs.map((tab) => {
                    const count = getCategoryCount(tab.id);
                    const isActive = filterCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setFilterCategory(tab.id)}
                        className={`px-3 py-1.5 rounded-md border transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                          isActive
                            ? 'bg-white text-[#0D1321] border-white font-semibold shadow'
                            : 'bg-[#151C2C] text-[#8A95A5] border-white/10 hover:text-white'
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span
                          className={`px-1.5 py-0.2 rounded text-[10px] ${
                            isActive ? 'bg-[#0D1321] text-white' : 'bg-white/10 text-[#8A95A5]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* List of projects */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredProjects.map((proj) => {
                    const isCurrent = selectedProject?.id === proj.id;
                    return (
                      <div
                        key={proj.id}
                        onClick={() => onSelectProject(proj)}
                        className={`group cursor-pointer p-3 rounded-lg border transition-all text-left bg-[#151C2C]/60 hover:bg-[#151C2C] ${
                          isCurrent ? 'border-white/40 ring-1 ring-white/20' : 'border-white/10'
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full rounded overflow-hidden mb-2.5 bg-[#0D1321]">
                          <img
                            src={proj.desktopImage}
                            alt={proj.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-mono-tech text-[10px] text-[#8A95A5]">
                              {proj.number} · {proj.category}
                            </div>
                            <h5 className="font-display font-semibold text-sm text-white group-hover:text-slate-200">
                              {proj.title}
                            </h5>
                          </div>
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="p-1 text-[#8A95A5] hover:text-white transition-colors"
                            aria-label={`Open ${proj.title} website`}
                          >
                            <Globe className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
