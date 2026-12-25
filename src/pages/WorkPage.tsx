import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Search, Layers } from 'lucide-react';
import { Project } from '../types/portfolio';
import { getMainCategory } from '../lib/portfolio-api';
import { AnimatedText } from '../components/ui/AnimatedText';
import { Footer } from '../components/layout/Footer';
import { useLanguage } from '../context/LanguageContext';

interface WorkPageProps {
  projects: Project[];
}

type MainCatKey = 'all' | 'Site Vitrine' | 'E-Commerce' | 'Web Application & SaaS';

export const WorkPage: React.FC<WorkPageProps> = ({ projects }) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<MainCatKey>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filterTabs: Array<{ id: MainCatKey; label: string }> = [
    { id: 'all', label: t.categories.all },
    { id: 'Site Vitrine', label: t.categories.siteVitrine },
    { id: 'E-Commerce', label: t.categories.eCommerce },
    { id: 'Web Application & SaaS', label: t.categories.webAppSaas },
  ];

  const getCategoryCount = (catId: MainCatKey) => {
    if (catId === 'all') return projects.length;
    return projects.filter((p) => getMainCategory(p) === catId).length;
  };

  const filtered = projects.filter((p) => {
    const mainCat = getMainCategory(p);
    const matchesCategory =
      selectedCategory === 'all' || mainCat === selectedCategory;
    
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      mainCat.toLowerCase().includes(query) ||
      p.tech.some((t) => t.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0D1321] pt-28 sm:pt-36 text-white selection:bg-white selection:text-[#0D1321]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-28">
        {/* Page Banner */}
        <div className="mb-16">
          <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block mb-3">
            01 // AGENCY PORTFOLIO ARCHIVE
          </span>
          <AnimatedText
            text="ALL CLIENT DELIVERABLES."
            className="font-display text-[clamp(1.5rem,6.8vw,2.6rem)] sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white block leading-[1.06] sm:leading-none mb-6"
          />
          <p className="text-sm min-[400px]:text-base sm:text-lg text-[#8A95A5] font-light max-w-2xl leading-relaxed">
            A comprehensive catalog of digital flagships, web applications, 3D WebGL experiences, and custom software engineered by WEBLAB.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-12 p-4 bg-[#151C2C]/50 border border-white/10 rounded-2xl">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none font-mono-tech text-xs">
            {filterTabs.map((tab) => {
              const count = getCategoryCount(tab.id);
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg border transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-white text-[#0D1321] border-white font-bold shadow-md'
                      : 'bg-[#0D1321] text-[#8A95A5] border-white/10 hover:text-white hover:border-white/20'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono-tech ${
                      isActive ? 'bg-[#0D1321] text-white' : 'bg-white/10 text-[#8A95A5]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative shrink-0 lg:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A95A5]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech..."
              className="w-full pl-10 pr-4 py-2 bg-[#0D1321] border border-white/10 rounded-lg text-xs font-mono-tech text-white placeholder-[#8A95A5] focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filtered.length === 0 ? (
          <div className="p-12 text-center bg-[#151C2C]/30 border border-white/10 rounded-2xl space-y-4">
            <Layers className="w-8 h-8 text-[#8A95A5] mx-auto" />
            <p className="font-mono-tech text-sm text-[#8A95A5]">
              No projects found matching current criteria.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded text-xs font-mono-tech cursor-pointer transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
                className="group bg-[#151C2C]/60 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-colors flex flex-col justify-between shadow-xl"
              >
                <div>
                  <Link
                    to={`/work/${proj.slug || proj.id}`}
                    className="relative aspect-[16/10] w-full block overflow-hidden bg-[#0D1321]"
                  >
                    <img
                      src={proj.desktopImage}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#0D1321]/80 backdrop-blur-md border border-white/10 rounded font-mono-tech text-[10px] text-white">
                      PROJ {proj.number}
                    </div>
                    <div className="absolute top-3 right-3 px-2 py-0.5 bg-white/10 backdrop-blur-md border border-white/10 rounded font-mono-tech text-[10px] text-white/90">
                      {getMainCategory(proj)}
                    </div>
                  </Link>

                  <div className="p-6 space-y-3">
                    <span className="font-mono-tech text-[11px] text-[#8A95A5] uppercase tracking-wider block">
                      {proj.category}
                    </span>
                    <h3 className="font-display font-bold text-lg min-[400px]:text-xl text-white group-hover:text-slate-200 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-[#8A95A5] leading-relaxed line-clamp-2">
                      {proj.summary || `A high-performance ${proj.category.toLowerCase()} platform built with modern web architecture.`}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 space-y-4">
                  <div className="flex flex-wrap gap-1 font-mono-tech text-[10px] text-[#8A95A5]">
                    {proj.tech.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 bg-[#0D1321] border border-white/10 rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                    <Link
                      to={`/work/${proj.slug || proj.id}`}
                      className="flex-1 py-2 bg-white text-[#0D1321] hover:bg-slate-200 rounded font-mono-tech text-xs font-bold text-center transition-colors inline-flex items-center justify-center gap-1.5"
                    >
                      <span>CASE STUDY</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#0D1321] hover:bg-white/10 border border-white/10 text-white rounded transition-colors"
                      title={`Visit ${proj.title} Live`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};
