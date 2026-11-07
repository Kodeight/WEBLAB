import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ArrowUpRight, Mail } from 'lucide-react';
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
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 w-full h-[100dvh] bg-[#0D1321]/98 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-10 select-none overflow-y-auto"
        >
          {/* Top Bar: Brand & Close Button */}
          <div className="flex items-center justify-between w-full pb-6 border-b border-white/10">
            <Link to="/" onClick={onClose} className="flex items-center gap-3">
              <img
                src="/weblab-logo-trimmed.webp"
                alt="WEBLAB Logo"
                className="h-9 w-auto object-contain"
              />
              <span className="font-display font-black text-xl text-white">WEBLAB</span>
            </Link>

            <button
              onClick={onClose}
              className="p-2.5 rounded-lg bg-[#151C2C] hover:bg-white/10 text-white transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Links with Staggered Entrance */}
          <div className="flex flex-col gap-6 my-auto py-8">
            {navLinks.map((link, idx) => (
              <motion.button
                key={link.number}
                initial={{ opacity: 0, x: -25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * idx, duration: 0.4 }}
                onClick={() => handleNavClick(link.path)}
                className="flex items-baseline gap-4 text-left group cursor-pointer"
              >
                <span className="font-mono-tech text-xs text-[#8A95A5] group-hover:text-white transition-colors">
                  {link.number}
                </span>
                <span className="font-display text-3xl sm:text-4xl font-black text-white group-hover:text-slate-300 transition-colors">
                  {link.label}
                </span>
              </motion.button>
            ))}

            {/* Archive drawer trigger */}
            <motion.button
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              onClick={() => {
                onClose();
                onOpenArchive();
              }}
              className="flex items-baseline gap-4 text-left group pt-2 cursor-pointer"
            >
              <span className="font-mono-tech text-xs text-[#8A95A5]">05</span>
              <span className="font-display text-3xl sm:text-4xl font-black text-white group-hover:text-slate-300 transition-colors flex items-center gap-3">
                {t.drawer.archiveTag || 'QUICK ARCHIVE'}
                <ArrowUpRight className="w-6 h-6 text-[#8A95A5]" />
              </span>
            </motion.button>
          </div>

          {/* Bottom Bar: Language Switcher & Direct Inquiry */}
          <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider">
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
