import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Zap, Layers, ShoppingBag, Terminal, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedText } from '../components/ui/AnimatedText';
import { Footer } from '../components/layout/Footer';

export const ServicesPage: React.FC = () => {
  const { t } = useLanguage();

  const servicesList = [
    {
      slug: 'web-development',
      icon: <Layers className="w-6 h-6 text-white" />,
      number: '01',
      title: t.capabilities.items[0]?.title || 'Website Development',
      desc: t.capabilities.items[0]?.description,
      deliverables: t.capabilities.items[0]?.deliverables,
      tech: t.capabilities.items[0]?.techStack,
      impact: t.capabilities.items[0]?.businessValue,
    },
    {
      slug: 'creative-dev-webgl',
      icon: <Zap className="w-6 h-6 text-white" />,
      number: '02',
      title: t.capabilities.items[1]?.title || 'Creative Development & WebGL',
      desc: t.capabilities.items[1]?.description,
      deliverables: t.capabilities.items[1]?.deliverables,
      tech: t.capabilities.items[1]?.techStack,
      impact: t.capabilities.items[1]?.businessValue,
    },
    {
      slug: 'ecommerce',
      icon: <ShoppingBag className="w-6 h-6 text-white" />,
      number: '03',
      title: t.capabilities.items[2]?.title || 'E-commerce Solutions',
      desc: t.capabilities.items[2]?.description,
      deliverables: t.capabilities.items[2]?.deliverables,
      tech: t.capabilities.items[2]?.techStack,
      impact: t.capabilities.items[2]?.businessValue,
    },
    {
      slug: 'custom-software',
      icon: <Terminal className="w-6 h-6 text-white" />,
      number: '04',
      title: t.capabilities.items[3]?.title || 'Custom Software Development',
      desc: t.capabilities.items[3]?.description,
      deliverables: t.capabilities.items[3]?.deliverables,
      tech: t.capabilities.items[3]?.techStack,
      impact: t.capabilities.items[3]?.businessValue,
    },
    {
      slug: 'seo-performance',
      icon: <Search className="w-6 h-6 text-white" />,
      number: '05',
      title: t.capabilities.items[4]?.title || 'Technical SEO & Performance',
      desc: t.capabilities.items[4]?.description,
      deliverables: t.capabilities.items[4]?.deliverables,
      tech: t.capabilities.items[4]?.techStack,
      impact: t.capabilities.items[4]?.businessValue,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D1321] pt-28 sm:pt-36 text-white selection:bg-white selection:text-[#0D1321]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-28">
        {/* Banner */}
        <div className="mb-20 max-w-4xl">
          <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block mb-3">
            01 // AGENCY EXPERTISES & CAPABILITIES
          </span>
          <AnimatedText
            text="FULL-STACK CAPABILITIES."
            className="font-display text-[clamp(1.5rem,6.8vw,2.6rem)] sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white block leading-[1.06] sm:leading-none mb-6"
          />
          <p className="text-sm min-[400px]:text-base sm:text-lg text-[#8A95A5] font-light leading-relaxed">
            We partner with forward-thinking businesses and brands to engineer digital products, custom WebGL experiences, and high-performance web architecture that drive commercial leverage.
          </p>
        </div>

        {/* Services List Grid */}
        <div className="space-y-12">
          {servicesList.map((service, idx) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-12 bg-[#151C2C]/50 border border-white/10 rounded-3xl relative hover:border-white/25 transition-colors shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Column: Number, Title, Overview */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold text-[#8A95A5] tracking-widest">
                      SERVICE // {service.number}
                    </span>
                    <div className="p-3 bg-[#0D1321] border border-white/10 rounded-xl">
                      {service.icon}
                    </div>
                  </div>

                  <h2 className="font-display text-xl min-[400px]:text-2xl sm:text-4xl font-bold text-white">
                    {service.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#8A95A5] leading-relaxed">
                    {service.desc}
                  </p>

                  <div className="pt-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#0D1321] hover:bg-slate-200 rounded-lg font-mono-tech text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
                    >
                      <span>SPECIFICATION & DETAILS</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Right Column: Deliverables & Business Impact */}
                <div className="lg:col-span-7 space-y-6 lg:pl-6 lg:border-l lg:border-white/10">
                  <div>
                    <span className="font-mono-tech text-xs text-white block mb-3 uppercase tracking-wider">
                      PRIMARY DELIVERABLES
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#8A95A5]">
                      {service.deliverables?.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5 text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <span className="font-mono-tech text-xs text-[#8A95A5] block mb-2 uppercase tracking-wider">
                      COMMERCIAL VALUE
                    </span>
                    <p className="text-xs text-[#8A95A5] leading-relaxed bg-[#0D1321]/60 p-4 rounded-xl border border-white/5">
                      {service.impact}
                    </p>
                  </div>

                  <div>
                    <span className="font-mono-tech text-xs text-white block mb-2 uppercase tracking-wider">
                      TECHNOLOGY STACK
                    </span>
                    <div className="flex flex-wrap gap-2 text-xs font-mono-tech text-[#8A95A5]">
                      {service.tech?.map((t, tIdx) => (
                        <span key={tIdx} className="px-2.5 py-1 bg-[#0D1321] border border-white/10 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};
