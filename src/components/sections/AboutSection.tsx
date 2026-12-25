import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Code, Compass, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { AnimatedText } from '../ui/AnimatedText';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  const pillarIcons = [
    <Compass key="compass" className="w-5 h-5 text-white" />,
    <Code key="code" className="w-5 h-5 text-white" />,
    <Sparkles key="sparkles" className="w-5 h-5 text-white" />,
  ];

  return (
    <section
      id="about"
      className="relative w-full py-28 sm:py-36 px-6 sm:px-12 lg:px-20 bg-[#0D1321] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase mb-6"
        >
          {t.about.tag}
        </motion.div>

        {/* Large Monumental Editorial Headline with GSAP Blur-to-Focus */}
        <div className="max-w-5xl mb-16">
          <div className="mb-6">
            <AnimatedText
              text={t.about.headingLine1}
              className="font-display text-[clamp(1.5rem,6.8vw,2.65rem)] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white leading-[1.06] sm:leading-[1.02] block"
            />
            <AnimatedText
              text={t.about.headingLine2}
              delay={0.1}
              className="font-display text-[clamp(1.5rem,6.8vw,2.65rem)] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white/40 leading-[1.06] sm:leading-[1.02] block mt-2"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm min-[400px]:text-base sm:text-xl text-[#8A95A5] font-light leading-relaxed max-w-3xl"
          >
            {t.about.intro}
          </motion.p>
        </div>

        {/* 3 Pillars: Creative Direction, Technical Engineering, Commercial Rigor with Blur Entrance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/10 mb-20">
          {t.about.pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 p-6 rounded-2xl bg-[#151C2C]/30 border border-white/5"
            >
              <div className="w-10 h-10 rounded-lg bg-[#151C2C] border border-white/10 flex items-center justify-center text-white">
                {pillarIcons[idx] || <Compass className="w-5 h-5 text-white" />}
              </div>
              <h3 className="font-display font-semibold text-lg min-[400px]:text-xl text-white">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#8A95A5] leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Studio Origin Card with Blur Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="p-6 sm:p-12 bg-[#151C2C]/50 border border-white/10 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-xl"
        >
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase">
              {t.about.card.tag}
            </span>
            <h4 className="font-display text-lg min-[400px]:text-xl sm:text-2xl font-semibold text-white">
              {t.about.card.title}
            </h4>
            <p className="text-xs sm:text-sm text-[#8A95A5] leading-relaxed">
              {t.about.card.desc}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
