import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowUpRight, Zap, TrendingUp, Maximize2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { AnimatedText } from '../ui/AnimatedText';

export const CapabilitiesSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<string>('web-dev');

  return (
    <section
      id="capabilities"
      className="relative w-full py-28 sm:py-36 px-6 sm:px-12 lg:px-20 bg-[#0D1321]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header with Monumental Display Typography & Staggered Entrance */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase mb-4"
          >
            {t.capabilities.tag}
          </motion.div>

          {/* GSAP Big Monumental Text */}
          <div className="mb-8 max-w-5xl">
            <AnimatedText
              text={t.capabilities.heading}
              className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white leading-[1.02]"
            />
          </div>

          {/* Three Business Outcomes with Blur-to-Sharp Scroll Reveal */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <motion.div
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-4 p-4 rounded-xl bg-[#151C2C]/30 border border-white/5"
            >
              <div className="p-3 bg-[#151C2C] border border-white/10 rounded-lg text-white shrink-0">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white text-base mb-1 tracking-wide">
                  {t.capabilities.outcomes.speed.title}
                </h3>
                <p className="text-xs text-[#8A95A5] leading-relaxed">
                  {t.capabilities.outcomes.speed.desc}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-4 p-4 rounded-xl bg-[#151C2C]/30 border border-white/5"
            >
              <div className="p-3 bg-[#151C2C] border border-white/10 rounded-lg text-white shrink-0">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white text-base mb-1 tracking-wide">
                  {t.capabilities.outcomes.conversion.title}
                </h3>
                <p className="text-xs text-[#8A95A5] leading-relaxed">
                  {t.capabilities.outcomes.conversion.desc}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-4 p-4 rounded-xl bg-[#151C2C]/30 border border-white/5"
            >
              <div className="p-3 bg-[#151C2C] border border-white/10 rounded-lg text-white shrink-0">
                <Maximize2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white text-base mb-1 tracking-wide">
                  {t.capabilities.outcomes.scale.title}
                </h3>
                <p className="text-xs text-[#8A95A5] leading-relaxed">
                  {t.capabilities.outcomes.scale.desc}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 2-Column Layout: Sticky Left Column & Interactive Right Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block mb-3">
              {t.capabilities.methodology.tag}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-4">
              {t.capabilities.methodology.title}
            </h3>
            <p className="text-sm text-[#8A95A5] leading-relaxed mb-6">
              {t.capabilities.methodology.desc}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-wider text-white hover:text-[#8A95A5] transition-colors"
            >
              <span>{t.capabilities.methodology.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Interactive Right-Side Accordion with Blur Scroll Entrance */}
          <div className="lg:col-span-8 flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
            {t.capabilities.items.map((cap, idx) => {
              const isOpen = activeId === cap.id;
              return (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="py-6 sm:py-8 group"
                >
                  <button
                    onClick={() => setActiveId(isOpen ? '' : cap.id)}
                    className="w-full flex items-center justify-between text-left focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono-tech text-xs sm:text-sm text-[#8A95A5] group-hover:text-white transition-colors">
                        {cap.number}
                      </span>
                      <h4 className="font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-slate-200 transition-colors">
                        {cap.title}
                      </h4>
                    </div>
                    <div className="p-2 rounded-full bg-[#151C2C] border border-white/10 text-white transition-transform duration-200">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 sm:pt-8 pl-8 sm:pl-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                          <div>
                            <p className="text-[#8A95A5] leading-relaxed mb-6">
                              {cap.description}
                            </p>
                            <div className="mb-4">
                              <span className="font-mono-tech text-xs text-white block mb-2 uppercase tracking-wider">
                                {t.capabilities.labels.businessImpact}
                              </span>
                              <p className="text-xs text-[#8A95A5] leading-relaxed bg-[#151C2C]/50 p-3 rounded-lg border border-white/5">
                                {cap.businessValue}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-6">
                            <div>
                              <span className="font-mono-tech text-xs text-white block mb-2 uppercase tracking-wider">
                                {t.capabilities.labels.deliverables}
                              </span>
                              <ul className="space-y-1.5 text-xs text-[#8A95A5]">
                                {cap.deliverables.map((item, dIdx) => (
                                  <li key={dIdx} className="flex items-start gap-2">
                                    <span className="text-white/40 mt-0.5">•</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <span className="font-mono-tech text-xs text-white block mb-2 uppercase tracking-wider">
                                {t.capabilities.labels.technologies}
                              </span>
                              <div className="flex flex-wrap gap-2 text-xs font-mono-tech text-[#8A95A5]">
                                {cap.techStack.map((tech, tIdx) => (
                                  <span
                                    key={tIdx}
                                    className="px-2.5 py-1 bg-[#151C2C] border border-white/10 rounded"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
