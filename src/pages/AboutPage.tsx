import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass, Code, Sparkles, ShieldCheck, Cpu, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedText } from '../components/ui/AnimatedText';
import { Footer } from '../components/layout/Footer';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  const pillars = [
    {
      title: '01 // Creative Direction',
      desc: 'We reject template formulas and generic layouts. Every interface is sculpted with bespoke typography, spatial composition, and calculated motion that articulate your distinct commercial identity.',
      icon: <Compass className="w-6 h-6 text-white" />,
    },
    {
      title: '02 // Technical Engineering',
      desc: 'Behind visual finesse lies uncompromising software engineering: strict TypeScript typing, custom WebGL shaders, semantic markup, and optimal asset delivery pipelines executing with sub-millisecond precision.',
      icon: <Code className="w-6 h-6 text-white" />,
    },
    {
      title: '03 // Commercial Impact',
      desc: 'Visual distinction without performance is meaningless. We build platforms designed for top search engine indexing, rapid conversion flows, and scalable long-term maintainability.',
      icon: <Sparkles className="w-6 h-6 text-white" />,
    },
  ];

  const techStackGroups = [
    { name: 'Core Architectures', items: ['React 19', 'Next.js 15', 'TypeScript 5.x', 'Vite 8', 'Node.js', 'PostgreSQL'] },
    { name: 'Graphics & Motion', items: ['Three.js', 'GLSL Shaders', 'WebGL 2.0', 'Framer Motion', 'GSAP', 'Canvas API'] },
    { name: 'Styling & Systems', items: ['Tailwind CSS v4', 'CSS Modules', 'Radix UI', 'Shadcn UI', 'Responsive Viewports'] },
    { name: 'Performance & SEO', items: ['Schema.org JSON-LD', 'Lighthouse 100', 'Edge CDN', 'WebSockets', 'WebAssembly'] },
  ];

  return (
    <div className="min-h-screen bg-[#0D1321] pt-28 sm:pt-36 text-white selection:bg-white selection:text-[#0D1321]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-28">
        {/* Banner */}
        <div className="mb-20 max-w-4xl">
          <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block mb-3">
            01 // ABOUT WEBLAB CREATIVE LAB
          </span>
          <AnimatedText
            text="PRECISION ENGINEERING MEETS CREATIVE TASTE."
            className="font-display text-[clamp(1.5rem,6.8vw,2.6rem)] sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white block leading-[1.06] sm:leading-none mb-6"
          />
          <p className="text-sm min-[400px]:text-base sm:text-xl text-[#8A95A5] font-light leading-relaxed">
            WEBLAB operates at the intersection of art direction, 3D interaction, and full-stack web software development. We build digital flagships, web applications, and immersive experiences that command attention while achieving tangible commercial outcomes.
          </p>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-8 bg-[#151C2C]/50 border border-white/10 rounded-2xl space-y-4 hover:border-white/25 transition-colors shadow-xl"
            >
              <div className="p-3 bg-[#0D1321] border border-white/10 rounded-xl w-fit">
                {pillar.icon}
              </div>
              <h3 className="font-display font-bold text-lg min-[400px]:text-xl text-white pt-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#8A95A5] leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Studio Origins & Leadership */}
        <div className="p-8 sm:p-12 bg-[#151C2C]/60 border border-white/10 rounded-3xl mb-24 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block">
                STUDIO ARCHITECTURE
              </span>
              <h2 className="font-display text-xl min-[400px]:text-2xl sm:text-4xl font-bold text-white">
                An Independent Creative Engineering Lab
              </h2>
              <p className="text-xs sm:text-sm text-[#8A95A5] leading-relaxed">
                As an independent digital engineering laboratory, WEBLAB collaborates directly with ambitious brands, modern studios, and tech founders globally to bring complex digital visions to life.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-4 shrink-0">
              <Link
                to="/contact"
                className="px-6 py-3.5 bg-white text-[#0D1321] hover:bg-slate-200 rounded-xl font-mono-tech text-xs font-bold uppercase tracking-wider text-center transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                <span>WORK WITH WEBLAB</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Technology Infrastructure */}
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <Terminal className="w-5 h-5 text-white" />
            <h2 className="font-display text-lg min-[400px]:text-xl sm:text-2xl font-bold text-white">
              Studio Technology Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStackGroups.map((group, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#151C2C]/40 border border-white/10 rounded-xl space-y-4"
              >
                <span className="font-mono-tech text-xs font-bold text-white block uppercase tracking-wider">
                  {group.name}
                </span>
                <ul className="space-y-2 text-xs text-[#8A95A5] font-mono-tech">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
