import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, Translations, translations } from '../lib/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';

  try {
    const saved = localStorage.getItem('weblab_lang');
    if (saved === 'en' || saved === 'fr') {
      return saved;
    }

    // Inspect browser languages
    const browserLangs = navigator.languages || [navigator.language];
    for (const l of browserLangs) {
      if (l && l.toLowerCase().startsWith('fr')) {
        return 'fr';
      }
    }
  } catch (e) {
    console.warn('Language detection error:', e);
  }

  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(detectInitialLanguage);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('weblab_lang', lang);
    } catch {}
  };

  useEffect(() => {
    // Update HTML lang attribute for accessibility and SEO
    document.documentElement.lang = language;

    // Update document title and meta description dynamically
    const currentT = translations[language];
    document.title = currentT.seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', currentT.seo.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', currentT.seo.title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', currentT.seo.description);
    }
  }, [language]);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
