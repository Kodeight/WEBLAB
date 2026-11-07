import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  className?: string;
  showIcon?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className = '',
  showIcon = true,
}) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={`inline-flex items-center gap-1.5 p-1 bg-[#151C2C]/80 border border-white/10 rounded-lg backdrop-blur-md ${className}`}
    >
      {showIcon && <Globe className="w-3.5 h-3.5 text-[#8A95A5] ml-1.5" aria-hidden="true" />}
      <div className="flex items-center text-xs font-mono-tech">
        <button
          type="button"
          onClick={() => setLanguage('en')}
          className={`px-2.5 py-1 rounded transition-all duration-200 ${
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
          onClick={() => setLanguage('fr')}
          className={`px-2.5 py-1 rounded transition-all duration-200 ${
            language === 'fr'
              ? 'bg-white text-[#0D1321] font-bold shadow-sm'
              : 'text-[#8A95A5] hover:text-white'
          }`}
          aria-pressed={language === 'fr'}
          aria-label="Passer en Français"
        >
          FR
        </button>
      </div>
    </div>
  );
};
