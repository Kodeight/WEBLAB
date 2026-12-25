import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { Footer } from '../components/layout/Footer';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { language, t } = useLanguage();
  const isFr = language === 'fr';

  useEffect(() => {
    const previousTitle = document.title;
    document.title = isFr
      ? '404 – Page introuvable | WEBLAB'
      : '404 – Page Not Found | WEBLAB';
    return () => {
      document.title = t.seo.title || previousTitle;
    };
  }, [isFr, t.seo.title]);

  return (
    <div className="min-h-screen bg-[#0D1321] pt-28 sm:pt-36 text-white flex flex-col justify-between selection:bg-white selection:text-[#0D1321]">
      <div className="max-w-xl mx-auto my-auto px-6 py-16 sm:py-24 text-center space-y-6">
        <div className="p-4 bg-[#151C2C] border border-white/10 rounded-2xl w-fit mx-auto">
          <Layers className="w-9 h-9 sm:w-10 sm:h-10 text-white" />
        </div>
        <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block">
          {isFr ? '404 // PAGE INTROUVABLE' : '404 // ROUTE NOT FOUND'}
        </span>
        <h1 className="font-display text-[clamp(1.85rem,8vw,2.75rem)] sm:text-5xl font-black text-white leading-[1.08]">
          {isFr ? 'Page introuvable' : 'Page Not Found'}
        </h1>
        <p className="text-sm sm:text-base text-[#8A95A5] leading-relaxed">
          {isFr
            ? 'La page ou la ressource demandée n’existe pas ou a été déplacée dans les archives WEBLAB.'
            : 'The page or digital asset specification you requested does not exist or has been relocated within the WEBLAB archive.'}
        </p>
        <div className="pt-4 flex flex-col min-[400px]:flex-row items-stretch min-[400px]:items-center justify-center gap-3 sm:gap-4">
          <Link
            to="/"
            className="px-6 py-3 bg-white text-[#0D1321] font-mono-tech text-xs font-bold rounded-lg shadow-lg hover:bg-slate-200 transition-colors"
          >
            {isFr ? 'RETOUR À L’ACCUEIL' : 'RETURN HOMEPAGE'}
          </Link>
          <Link
            to="/work"
            className="px-6 py-3 bg-[#151C2C] border border-white/10 text-white font-mono-tech text-xs font-bold rounded-lg hover:bg-white/10 transition-colors"
          >
            {isFr ? 'VOIR LES PROJETS' : 'EXPLORE WORK'}
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};
