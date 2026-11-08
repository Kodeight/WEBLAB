import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenArchive: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onOpenArchive }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleNavClick = (path: string) => {
    onClose();
    setTimeout(() => {
      navigate(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 150);
  };

  const navLinks = [
    { number: '01', label: t.nav.allProjects || 'WORK', path: '/work' },
    { number: '02', label: t.nav.capabilities || 'SERVICES', path: '/services' },
    { number: '03', label: t.nav.about || 'ABOUT', path: '/about' },
    { number: '04', label: t.nav.contact || 'CONTACT', path: '/contact' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 w-full h-[100dvh] bg-[#0D1321]/98 backdrop-blur-2xl flex flex-col justify-between p-5 sm:p-8 select-none overflow-y-auto"
        >
          {/* Top Bar: Brand & Close Button */}
          <div className="flex items-center justify-between w-full pb-4 sm:pb-6 border-b border-white/10 shrink-0">
            <Link to="/" onClick={onClose} className="flex items-center gap-3">
              <img
                src="/weblab-logo-trimmed.webp"
                alt="WEBLAB Logo"
                className="h-8 sm:h-9 w-auto object-contain"
              />
              <span className="font-display font-black text-lg sm:text-xl text-white">WEBLAB</span>
            </Link>

            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-lg bg-[#151C2C] hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Links with Responsive Compact Typography & Spacing */}
          <div className="flex flex-col gap-3.5 sm:gap-5 my-auto py-6">
            {navLinks.map((link, idx) => (
              <motion.button
                key={link.number}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * idx, duration: 0.35 }}
                onClick={() => handleNavClick(link.path)}
                className="flex items-center gap-3 sm:gap-4 text-left group cursor-pointer py-1"
              >
                <span className="font-mono-tech text-[11px] sm:text-xs text-[#8A95A5] group-hover:text-white transition-colors w-5 shrink-0">
                  {link.number}
                </span>
                <span className="font-display font-bold text-lg sm:text-2xl text-white group-hover:text-slate-200 transition-colors tracking-tight whitespace-nowrap">
                  {link.label}
                </span>
              </motion.button>
            ))}

            {/* Archive drawer trigger */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.35 }}
              onClick={() => {
                onClose();
                onOpenArchive();
              }}
              className="flex items-center gap-3 sm:gap-4 text-left group pt-2 cursor-pointer py-1"
            >
              <span className="font-mono-tech text-[11px] sm:text-xs text-[#8A95A5] w-5 shrink-0">05</span>
              <span className="font-display font-bold text-lg sm:text-2xl text-white group-hover:text-slate-200 transition-colors tracking-tight whitespace-nowrap flex items-center gap-2">
                {t.drawer.archiveTag || 'QUICK ARCHIVE'}
                <ArrowUpRight className="w-4 h-4 text-[#8A95A5] shrink-0" />
              </span>
            </motion.button>
          </div>

          {/* Bottom Bar: Language Switcher & Direct Inquiry */}
          <div className="pt-4 sm:pt-6 border-t border-white/10 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="font-mono-tech text-[11px] sm:text-xs text-[#8A95A5] uppercase tracking-wider">
                Language
              </span>
              <LanguageSwitcher />
            </div>
            <Link
              to="/contact"
              onClick={onClose}
              className="flex items-center gap-1.5 text-xs font-mono-tech text-white hover:text-[#8A95A5] transition-colors"
            >
              <span>{t.nav.letsTalk || "LET'S TALK"}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
