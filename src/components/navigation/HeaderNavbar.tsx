import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

export const HeaderNavbar: React.FC<{ onOpenArchive?: () => void }> = ({ onOpenArchive }) => {
  const { t } = useLanguage();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 select-none ${
          isScrolled
            ? 'bg-[#0D1321]/85 backdrop-blur-md border-b border-white/10 py-3 sm:py-4 shadow-xl'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 xl:px-16 2xl:px-20 grid grid-cols-2 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4">
          {/* 1. Left: WEBLAB logo */}
          <div className="flex items-center justify-start justify-self-start shrink-0">
            <Link
              to="/"
              className="flex items-center group focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded shrink-0"
              aria-label="WEBLAB Creative Agency Homepage"
            >
              <img
                src="/weblab-logo-trimmed.webp"
                alt="WEBLAB Logo"
                className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-md"
              />
            </Link>
          </div>

          {/* 2. Center: Navigation links (desktop only, single-line centered horizontally) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center justify-center justify-self-center gap-4 lg:gap-5 xl:gap-7 font-mono-tech text-[11px] xl:text-xs tracking-wider xl:tracking-widest text-[#8A95A5] whitespace-nowrap"
          >
            <Link
              to="/work"
              className={`inline-flex items-center whitespace-nowrap leading-none py-1 transition-colors duration-200 hover:text-white ${
                location.pathname === '/work' || location.pathname.startsWith('/work/')
                  ? 'text-white font-semibold'
                  : ''
              }`}
            >
              {t.nav.allProjects || 'WORK'}
            </Link>
            <Link
              to="/services"
              className={`inline-flex items-center whitespace-nowrap leading-none py-1 transition-colors duration-200 hover:text-white ${
                location.pathname === '/services' || location.pathname.startsWith('/services/')
                  ? 'text-white font-semibold'
                  : ''
              }`}
            >
              {t.nav.capabilities || 'SERVICES'}
            </Link>
            <Link
              to="/about"
              className={`inline-flex items-center whitespace-nowrap leading-none py-1 transition-colors duration-200 hover:text-white ${
                location.pathname === '/about' ? 'text-white font-semibold' : ''
              }`}
            >
              {t.nav.about || 'ABOUT'}
            </Link>
            <Link
              to="/contact"
              className={`inline-flex items-center whitespace-nowrap leading-none py-1 transition-colors duration-200 hover:text-white ${
                location.pathname === '/contact' ? 'text-white font-semibold' : ''
              }`}
            >
              {t.nav.contact || 'CONTACT'}
            </Link>
          </nav>

          {/* 3. Right: Language selector, CTA button & mobile menu button */}
          <div className="flex items-center justify-end justify-self-end gap-3 lg:gap-4 xl:gap-6 shrink-0">
            {/* Language Switcher: hidden on mobile, shown on tablet/desktop */}
            <div className="hidden md:flex items-center shrink-0">
              <LanguageSwitcher popover />
            </div>

            {/* CTA Button */}
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 xl:px-4 py-2 bg-white text-[#0D1321] hover:bg-slate-200 rounded text-[11px] xl:text-xs font-mono-tech font-bold tracking-wider transition-all duration-200 shadow-md whitespace-nowrap leading-none shrink-0"
            >
              <span>{t.nav.letsTalk || "LET'S TALK"}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2.5 rounded-lg bg-[#151C2C]/90 border border-white/10 text-white hover:bg-white/10 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Modal */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenArchive={onOpenArchive || (() => {})}
      />
    </>
  );
};
