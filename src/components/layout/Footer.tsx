import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#0D1321] text-white py-16 px-6 sm:px-12 lg:px-20 border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-white/10">
        <div className="space-y-3">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/weblab-logo-trimmed.webp"
              alt="WEBLAB Logo"
              className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <span className="font-display font-black text-xl tracking-tight">WEBLAB</span>
          </Link>
          <p className="font-mono-tech text-xs text-[#8A95A5] max-w-sm leading-relaxed">
            {t.footer.tagline}
          </p>
        </div>

        {/* Agency Page Links & Language Switcher */}
        <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs font-mono-tech text-[#8A95A5]">
          <Link to="/" className="hover:text-white transition-colors">
            HOME
          </Link>
          <Link to="/work" className="hover:text-white transition-colors">
            WORK
          </Link>
          <Link to="/services" className="hover:text-white transition-colors">
            SERVICES
          </Link>
          <Link to="/about" className="hover:text-white transition-colors">
            ABOUT
          </Link>
          <Link to="/contact" className="hover:text-white transition-colors">
            CONTACT
          </Link>

          <LanguageSwitcher className="ml-2" />

          <button
            onClick={scrollToTop}
            className="hover:text-white transition-colors flex items-center gap-1.5 ml-auto md:ml-0 cursor-pointer"
            aria-label={t.footer.nav.top}
          >
            <span>{t.footer.nav.top}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-xs text-[#8A95A5]">
        <div>
          © {new Date().getFullYear()} WEBLAB CREATIVE LAB. {t.footer.rights}
        </div>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-white/40" />
            <span>Worldwide // Remote</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
