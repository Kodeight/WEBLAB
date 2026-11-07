import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Project } from '../../types/portfolio';
import { useLanguage } from '../../context/LanguageContext';
import { AnimatedText } from '../ui/AnimatedText';

interface SelectedWorkSectionProps {
  projects: Project[];
  onSelectProject?: (p: Project) => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({ projects }) => {
  const { t } = useLanguage();
  // Select top featured projects: PIDZERIA, Cloud Jets, UMI, Eclipse
  const featured = projects.slice(0, 4);

  return (
    <section className="relative w-full py-28 sm:py-36 px-6 sm:px-12 lg:px-20 bg-[#0D1321] border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block mb-3">
              02 // SELECTED CASE STUDIES
            </span>
            <AnimatedText
              text="PROVEN DIGITAL FLAGSHIPS."
              className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white block leading-none"
            />
          </div>

          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#151C2C] hover:bg-white/10 border border-white/10 rounded-lg font-mono-tech text-xs text-white transition-colors"
          >
            <span>EXPLORE ALL ARCHIVES ({projects.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {featured.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 35, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.75, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-[#151C2C]/50 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-300 shadow-2xl flex flex-col"
            >
              {/* Image Container with Link */}
              <Link
                to={`/work/${proj.slug || proj.id}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D1321] block"
              >
                <img
                  src={proj.desktopImage}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1321] via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#0D1321]/80 backdrop-blur-md border border-white/10 rounded font-mono-tech text-[10px] text-white uppercase tracking-wider">
                  PROJ {proj.number}
                </div>
              </Link>

              {/* Project Body */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-1 space-y-6">
                <div>
                  <span className="font-mono-tech text-xs text-[#8A95A5] block mb-2 uppercase tracking-wider">
                    {proj.category}
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white group-hover:text-slate-200 transition-colors mb-3">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8A95A5] leading-relaxed line-clamp-2">
                    {proj.summary || 'High-performance web architecture built by WEBLAB.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5 font-mono-tech text-[10px] text-[#8A95A5]">
                    {proj.tech.map((t, i) => (
                      <span key={i} className="px-2 py-0.5 bg-[#0D1321] border border-white/10 rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      to={`/work/${proj.slug || proj.id}`}
                      className="px-3.5 py-1.5 bg-white text-[#0D1321] hover:bg-slate-200 rounded font-mono-tech text-xs font-bold transition-colors inline-flex items-center gap-1.5"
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
