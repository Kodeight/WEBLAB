import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Layers, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface CornerNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  onOpenArchive: () => void;
  totalProjects: number;
}

export const CornerNavigation: React.FC<CornerNavigationProps> = ({
  onPrev,
  onNext,
  onOpenArchive,
  totalProjects,
}) => {
  const { t } = useLanguage();

  return (
    <div className="absolute inset-0 pointer-events-none z-30 flex flex-col justify-between p-6 sm:p-10 select-none pt-24 sm:pt-28">
      {/* Spacer for global HeaderNavbar */}
      <div />

      {/* Bottom Bar: Projects Navigation & Contact Action */}
      <div className="flex items-end justify-between w-full">
        {/* Bottom-Left: FEATURED / ALL PROJECTS Drawer Toggle & Slide Controls */}
        <div className="pointer-events-auto flex items-center gap-4">
          <button
            onClick={onOpenArchive}
            className="flex items-center gap-2.5 px-4 py-2 bg-[#151C2C]/80 hover:bg-[#151C2C] border border-white/10 text-white rounded-lg transition-all duration-200 hover:border-white/25 active:scale-95 text-xs font-mono-tech tracking-wider"
            aria-label={t.drawer.archiveTag}
          >
            <Layers className="w-3.5 h-3.5 text-[#8A95A5]" />
            <span>
              {t.nav.allProjects}
            </span>
          </button>

          {/* Quick Arrow Navigation */}
          <div className="hidden sm:flex items-center gap-1 bg-[#151C2C]/60 border border-white/10 rounded-lg p-1">
            <button
              onClick={onPrev}
              className="p-1.5 hover:bg-white/10 text-[#8A95A5] hover:text-white rounded transition-colors"
              aria-label="Previous project in ribbon"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={onNext}
              className="p-1.5 hover:bg-white/10 text-[#8A95A5] hover:text-white rounded transition-colors"
              aria-label="Next project in ribbon"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hint for interaction */}
        <div className="hidden lg:block text-center font-mono-tech text-[10px] tracking-widest text-[#8A95A5]/60 uppercase">
          {t.nav.scrollHint}
        </div>

        {/* Bottom-Right: LET'S TALK */}
        <div className="pointer-events-auto">
          <Link
            to="/contact"
            className="group flex items-center gap-2 px-4 py-2 text-xs font-mono-tech tracking-widest text-white hover:text-[#8A95A5] transition-colors"
          >
            <span>{t.nav.letsTalk}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
