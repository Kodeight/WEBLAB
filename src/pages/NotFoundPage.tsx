import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { Footer } from '../components/layout/Footer';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0D1321] pt-36 pb-28 text-white flex flex-col justify-between selection:bg-white selection:text-[#0D1321]">
      <div className="max-w-xl mx-auto my-auto px-6 text-center space-y-6">
        <div className="p-4 bg-[#151C2C] border border-white/10 rounded-2xl w-fit mx-auto">
          <Layers className="w-10 h-10 text-white" />
        </div>
        <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block">
          404 // ROUTE NOT FOUND
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
          Page Record Missing
        </h1>
        <p className="text-sm sm:text-base text-[#8A95A5] leading-relaxed">
          The page or digital asset specification you requested does not exist or has been relocated within the WEBLAB archive.
        </p>
        <div className="pt-4 flex items-center justify-center gap-4">
          <Link
            to="/"
            className="px-6 py-3 bg-white text-[#0D1321] font-mono-tech text-xs font-bold rounded-lg shadow-lg hover:bg-slate-200 transition-colors"
          >
            RETURN HOMEPAGE
          </Link>
          <Link
            to="/work"
            className="px-6 py-3 bg-[#151C2C] border border-white/10 text-white font-mono-tech text-xs font-bold rounded-lg hover:bg-white/10 transition-colors"
          >
            EXPLORE WORK
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
};
