import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LanguageSwitcherProps {
  className?: string;
  popover?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className = '',
  popover = false,
}) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelectLanguage = (lang: 'en' | 'fr') => {
    setLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label="Language selection"
      className={`relative inline-flex items-center gap-1.5 ${className}`}
    >
      {/* Globe Toggle Button (Always visible) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`p-2 rounded-lg border transition-all duration-200 flex items-center justify-center cursor-pointer ${
          isOpen
            ? 'bg-white text-[#0D1321] border-white shadow-md'
            : 'bg-[#151C2C]/80 text-[#8A95A5] hover:text-white border-white/10 hover:border-white/30 backdrop-blur-md'
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Toggle language selector"
      >
        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      {/* Collapsible Options Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={popover ? { opacity: 0, scale: 0.94, y: -4 } : { opacity: 0, scale: 0.92, x: -6 }}
            animate={popover ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, x: 0 }}
            exit={popover ? { opacity: 0, scale: 0.94, y: -4 } : { opacity: 0, scale: 0.92, x: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`${
              popover ? 'absolute top-full right-0 mt-2 z-50' : ''
            } flex items-center text-xs font-mono-tech bg-[#151C2C]/95 border border-white/10 rounded-lg p-1 backdrop-blur-xl shadow-xl gap-1 whitespace-nowrap`}
          >
            <button
              type="button"
              onClick={() => handleSelectLanguage('en')}
              className={`px-2.5 py-1 rounded transition-all duration-200 cursor-pointer ${
                language === 'en'
                  ? 'bg-white text-[#0D1321] font-bold shadow-sm'
                  : 'text-[#8A95A5] hover:text-white'
              }`}
              aria-pressed={language === 'en'}
              aria-label="Switch to English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => handleSelectLanguage('fr')}
              className={`px-2.5 py-1 rounded transition-all duration-200 cursor-pointer ${
                language === 'fr'
                  ? 'bg-white text-[#0D1321] font-bold shadow-sm'
                  : 'text-[#8A95A5] hover:text-white'
              }`}
              aria-pressed={language === 'fr'}
              aria-label="Passer en Français"
            >
              FR
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
