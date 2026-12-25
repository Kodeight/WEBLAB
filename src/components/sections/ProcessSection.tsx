import React from 'react';
import { motion } from 'motion/react';
import { Compass, Layers, Code, Rocket } from 'lucide-react';
import { AnimatedText } from '../ui/AnimatedText';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Technical Specification & Strategy',
      desc: 'We analyze your commercial goals, define user user-flows, select optimal tech stacks, and produce a transparent architectural blueprint before writing code.',
      icon: <Compass className="w-5 h-5 text-white" />,
    },
    {
      number: '02',
      title: 'Architectural UI/UX & Motion Prototype',
      desc: 'We craft bespoke visual identity layouts, responsive spatial compositions, and kinetic micro-interactions tuned to express your unique brand authority.',
      icon: <Layers className="w-5 h-5 text-white" />,
    },
    {
      number: '03',
      title: 'Precision Full-Stack & WebGL Engineering',
      desc: 'Using TypeScript, React/Next.js, and custom GLSL shaders, we construct modular, high-speed software with minimal bundle sizes and sub-second load times.',
      icon: <Code className="w-5 h-5 text-white" />,
    },
    {
      number: '04',
      title: 'QA Profiling & Production Deployment',
      desc: 'Rigorous cross-device testing, Schema.org JSON-LD SEO validation, Lighthouse optimization, and automated CI/CD deployment to global edge networks.',
      icon: <Rocket className="w-5 h-5 text-white" />,
    },
  ];

  return (
    <section className="relative w-full py-28 sm:py-36 px-6 sm:px-12 lg:px-20 bg-[#0D1321] border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block mb-3">
            03 // AGENCY METHODOLOGY
          </span>
          <AnimatedText
            text="OUR 4-STAGE ENGINE."
            className="font-display text-[clamp(1.5rem,6.8vw,2.6rem)] sm:text-5xl md:text-6xl font-black tracking-tight text-white block leading-[1.06] sm:leading-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-8 bg-[#151C2C]/50 border border-white/10 rounded-2xl relative space-y-4 hover:border-white/25 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-white/40">
                  PHASE {step.number}
                </span>
                <div className="p-2.5 bg-[#0D1321] border border-white/10 rounded-lg text-white">
                  {step.icon}
                </div>
              </div>

              <h3 className="font-display font-bold text-lg min-[400px]:text-xl text-white pt-2">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#8A95A5] leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
