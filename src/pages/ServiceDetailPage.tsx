import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Zap, Shield, Terminal, Rocket } from 'lucide-react';
import { Project } from '../types/portfolio';
import { AnimatedText } from '../components/ui/AnimatedText';
import { Footer } from '../components/layout/Footer';

interface ServiceDetailPageProps {
  projects: Project[];
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ projects }) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  const serviceData: Record<
    string,
    {
      title: string;
      subtitle: string;
      tagline: string;
      overview: string;
      deliverables: string[];
      methodology: Array<{ title: string; desc: string }>;
      tech: string[];
      impact: string;
      recommendedProjectIds: string[];
    }
  > = {
    'web-development': {
      title: 'Website Development & Flagships',
      subtitle: 'Bespoke Digital Flagships Built For Scale',
      tagline: 'We construct lightning-fast digital flagship websites with architectural precision.',
      overview:
        'WEBLAB engineers bespoke web platforms using modern React, Next.js, and enterprise TypeScript architectures. Every line of code is structured for sub-second load times, flawless viewport responsiveness, and clean semantic SEO.',
      deliverables: [
        'Custom React & Next.js frontend architecture',
        'Headless CMS content modeling & multi-language support',
        'Responsive viewport layout adaptation across all mobile & desktop screens',
        'Core Web Vitals profiling (Lighthouse 95+ performance)',
        'Server-side rendering (SSR) & static site pre-rendering',
      ],
      methodology: [
        { title: '01. Content Architecture', desc: 'Defining clear data schemas and structured content models.' },
        { title: '02. Viewport Composition', desc: 'Surgical CSS layout design with zero cumulative layout shifts.' },
        { title: '03. Performance Tuning', desc: 'Code splitting, dynamic asset preloading, and edge caching.' },
      ],
      tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'GraphQL'],
      impact: 'Sub-second page speeds that directly boost search engine rankings, reduce bounce rates, and increase conversion rates.',
      recommendedProjectIds: ['1', '6ab0494c6ada', '117123e7340a'],
    },
    'creative-dev-webgl': {
      title: 'Creative Development & WebGL 3D',
      subtitle: 'Immersive 3D Shader Environments & Motion',
      tagline: 'Blending fine art direction with real-time 3D computational graphics.',
      overview:
        'We design and develop custom WebGL 3D environments, kinetic typography engines, and interactive particle shaders that transform passive page scrolling into an unforgettable brand experience.',
      deliverables: [
        'Custom Three.js & GLSL fragment shader experiences',
        '3D object procedural animation & matrix deformation',
        'Kinetic motion choreography & scroll-triggered reveals',
        'GPU performance optimization & WebGL context loss handling',
        'Audio-reactive & spatial cursor interaction mechanics',
      ],
      methodology: [
        { title: '01. Shader Prototyping', desc: 'Custom GLSL vertex and fragment shader mathematical drafting.' },
        { title: '02. Matrix Physics', desc: 'Simulating realistic inertia, spring damping, and momentum.' },
        { title: '03. GPU Optimization', desc: 'Minimizing draw calls and memory footprint for mobile 60fps.' },
      ],
      tech: ['Three.js', 'GLSL Shaders', 'Framer Motion', 'Canvas API', 'WebGL 2.0'],
      impact: 'Unmatched visual distinction that elevates brand authority, increases session duration, and earns industry recognition.',
      recommendedProjectIds: ['3', '2', 'ecc640728952'],
    },
    ecommerce: {
      title: 'E-commerce Solutions',
      subtitle: 'Frictionless Digital Storefronts & Checkout',
      tagline: 'Engineered for high transactional velocity and rapid checkout completion.',
      overview:
        'We build high-converting digital storefronts with custom product visualizers, frictionless cart workflows, and secure payment integrations built to handle high peak traffic.',
      deliverables: [
        'Custom Shopify Liquid / Hydrogen & Next.js storefronts',
        'Frictionless single-page or multi-step checkout flows',
        'Interactive 3D product configurators & variant selectors',
        'Automated inventory & payment gateway integrations (Stripe, Apple Pay)',
        'Conversion rate optimization (CRO) & cart abandonment telemetry',
      ],
      methodology: [
        { title: '01. Friction Audit', desc: 'Eliminating every unnecessary click between product selection and payment.' },
        { title: '02. PBR Product Previews', desc: 'Ultra-realistic 3D product materials and lighting.' },
        { title: '03. Checkout Security', desc: 'PCI-compliant tokenized payment pipelines.' },
      ],
      tech: ['Shopify Liquid / Hydrogen', 'Stripe', 'Next.js Commerce', 'Tailwind CSS'],
      impact: 'Directly reduces cart abandonment, accelerates checkout completion, and boosts average order value.',
      recommendedProjectIds: ['2', '6', '7'],
    },
    'custom-software': {
      title: 'Custom Software & KDS Systems',
      subtitle: 'Enterprise Command Centers & Workflows',
      tagline: 'Transforming complex operational logic into intuitive web software.',
      overview:
        'Full-stack management applications, Kitchen Display Systems (KDS), multi-terminal POS integrations, and real-time administrative dashboards engineered for high reliability.',
      deliverables: [
        'Real-time touchscreen Kitchen Display Systems (KDS)',
        'Full-stack management portals & operational dashboards',
        'PostgreSQL & Node.js database architectures with WebSockets',
        'Role-based security protocols & audit logs',
        'REST & GraphQL API integration pipelines',
      ],
      methodology: [
        { title: '01. Operational Mapping', desc: 'Studying actual employee workflows to eliminate UI friction.' },
        { title: '02. Realtime WebSockets', desc: 'Instant multi-screen synchronization without polling latency.' },
        { title: '03. Database Schema Design', desc: 'Normalized SQL relational data models with strict ACID guarantees.' },
      ],
      tech: ['Next.js', 'PostgreSQL', 'Node.js', 'Express', 'TypeScript', 'WebSockets'],
      impact: 'Replaces scattered manual tasks with scalable software that drastically cuts operational latency and error rates.',
      recommendedProjectIds: ['994b047999e6', '8', '1958a3d8b1eb'],
    },
    'seo-performance': {
      title: 'Technical SEO & Performance',
      subtitle: 'Dominating Search Engine Indexing & Core Web Vitals',
      tagline: 'Deep architectural SEO ensuring #1 visibility on Google search.',
      overview:
        'We optimize your website architecture with complete Schema.org JSON-LD structured data graphs, semantic tags, OpenGraph social cards, and near-zero latency delivery.',
      deliverables: [
        'Schema.org JSON-LD structured data graph implementation',
        'Automated semantic metadata & OpenGraph / Twitter cards',
        'Core Web Vitals latency reduction (LCP < 1.2s, FID < 10ms, CLS 0)',
        'Robots.txt, Sitemap.xml, and canonical URL structure',
        'Lighthouse 100/100 performance profiling',
      ],
      methodology: [
        { title: '01. Schema Graphing', desc: 'Modeling complete JSON-LD semantic data entities for Google search crawlers.' },
        { title: '02. Asset Minification', desc: 'Zero unused CSS/JS and webp image compression.' },
        { title: '03. Latency Auditing', desc: 'Continuous profiling on edge networks.' },
      ],
      tech: ['JSON-LD', 'Schema.org', 'Lighthouse', 'Edge CDN Caching', 'Vite'],
      impact: 'Sustainable organic search traffic acquisition that captures high-intent customers without recurring ad spend.',
      recommendedProjectIds: ['1', '994b047999e6', 'f86bab51dd9c'],
    },
  };

  const service = slug ? serviceData[slug] : undefined;

  if (!service) {
    return (
      <div className="min-h-screen bg-[#0D1321] pt-36 pb-28 px-6 text-center text-white flex flex-col items-center justify-center">
        <Terminal className="w-12 h-12 text-[#8A95A5] mb-4" />
        <h1 className="font-display text-3xl font-bold mb-2">Service Record Not Found</h1>
        <p className="text-[#8A95A5] text-sm mb-8">
          The requested service specification "{slug}" does not exist.
        </p>
        <Link
          to="/services"
          className="px-6 py-3 bg-white text-[#0D1321] font-mono-tech text-xs font-bold rounded-lg"
        >
          RETURN TO SERVICES
        </Link>
      </div>
    );
  }

  // Related projects
  const relatedProjects = projects.filter((p) => service.recommendedProjectIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#0D1321] pt-28 sm:pt-36 text-white selection:bg-white selection:text-[#0D1321]">
      <article className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-28">
        {/* Back Link */}
        <Link
          to="/services"
          className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#8A95A5] hover:text-white transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO ALL SERVICES</span>
        </Link>

        {/* Header */}
        <div className="mb-16">
          <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block mb-3">
            AGENCY SPECIFICATION // {slug?.toUpperCase()}
          </span>
          <AnimatedText
            text={service.title}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white block leading-none mb-6"
          />
          <p className="text-lg sm:text-2xl text-[#8A95A5] font-light max-w-3xl leading-relaxed mb-8">
            {service.overview}
          </p>

          <Link
            to="/contact"
            className="px-6 py-3.5 bg-white text-[#0D1321] hover:bg-slate-200 rounded-xl font-display font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-xl transition-colors"
          >
            <span>INITIATE {service.title.toUpperCase()} PROJECT</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Deliverables & Impact 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-7 p-8 sm:p-10 bg-[#151C2C]/60 border border-white/10 rounded-2xl space-y-6 shadow-2xl">
            <h2 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-white" />
              <span>Full Technical Scope & Deliverables</span>
            </h2>
            <ul className="space-y-4 text-xs sm:text-sm text-[#8A95A5]">
              {service.deliverables.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 bg-[#151C2C]/60 border border-white/10 rounded-2xl space-y-4 shadow-2xl">
              <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block">
                COMMERCIAL VALUE
              </span>
              <p className="text-sm text-[#8A95A5] leading-relaxed">
                {service.impact}
              </p>
            </div>

            <div className="p-8 bg-[#151C2C]/60 border border-white/10 rounded-2xl space-y-4 shadow-2xl">
              <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block">
                PRIMARY TECH STACK
              </span>
              <div className="flex flex-wrap gap-2 font-mono-tech text-xs">
                {service.tech.map((t, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-[#0D1321] border border-white/10 text-white rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Methodology */}
        <div className="p-8 sm:p-12 bg-[#151C2C]/40 border border-white/10 rounded-3xl mb-20 space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Engineering Methodology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.methodology.map((m, idx) => (
              <div key={idx} className="p-6 bg-[#0D1321] border border-white/10 rounded-xl space-y-2">
                <h3 className="font-display font-bold text-base text-white">{m.title}</h3>
                <p className="text-xs text-[#8A95A5] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Case Studies for this Service */}
        {relatedProjects.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-white">
                Featured Case Studies
              </h2>
              <Link to="/work" className="font-mono-tech text-xs text-[#8A95A5] hover:text-white">
                VIEW ALL PROJECTS →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.id}
                  to={`/work/${proj.slug || proj.id}`}
                  className="p-4 bg-[#151C2C]/50 border border-white/10 rounded-xl hover:border-white/30 transition-all group block"
                >
                  <img
                    src={proj.desktopImage}
                    alt={proj.title}
                    className="w-full aspect-[16/10] object-cover rounded-lg mb-3"
                  />
                  <span className="font-mono-tech text-[10px] text-[#8A95A5] uppercase block">
                    {proj.category}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-slate-200">
                    {proj.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <Footer />
    </div>
  );
};
