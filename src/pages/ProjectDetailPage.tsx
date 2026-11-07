import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, ArrowRight, CheckCircle2, Zap, Layers } from 'lucide-react';
import { Project } from '../types/portfolio';
import { getProjectBySlugOrId, getAllEnrichedProjects } from '../lib/project-details';
import { AnimatedText } from '../components/ui/AnimatedText';
import { Footer } from '../components/layout/Footer';

interface ProjectDetailPageProps {
  projects: Project[];
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projects }) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  const allProjects = getAllEnrichedProjects(projects);
  const project = slug ? getProjectBySlugOrId(slug, allProjects) : undefined;

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0D1321] pt-36 pb-28 px-6 text-center text-white flex flex-col items-center justify-center">
        <Layers className="w-12 h-12 text-[#8A95A5] mb-4" />
        <h1 className="font-display text-3xl font-bold mb-2">Case Study Not Found</h1>
        <p className="text-[#8A95A5] text-sm mb-8">
          The project record "{slug}" does not exist in the active archive.
        </p>
        <Link
          to="/work"
          className="px-6 py-3 bg-white text-[#0D1321] font-mono-tech text-xs font-bold rounded-lg"
        >
          RETURN TO ARCHIVE
        </Link>
      </div>
    );
  }

  // Find previous and next projects for bottom navigation bar
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  return (
    <div className="min-h-screen bg-[#0D1321] pt-28 sm:pt-36 text-white selection:bg-white selection:text-[#0D1321]">
      <article className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-28">
        {/* Back Link */}
        <Link
          to="/work"
          className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#8A95A5] hover:text-white transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO ALL CASE STUDIES</span>
        </Link>

        {/* Case Study Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-[#8A95A5] uppercase mb-4">
            <span className="px-2.5 py-1 bg-[#151C2C] border border-white/10 rounded text-white font-bold">
              PROJ {project.number}
            </span>
            <span>// {project.category}</span>
            <span>// {project.year || '2025'}</span>
          </div>

          <AnimatedText
            text={project.title}
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white block leading-[1.02] mb-6"
          />

          <p className="text-lg sm:text-2xl text-[#8A95A5] font-light max-w-3xl leading-relaxed mb-8">
            {project.summary}
          </p>

          {/* Primary Action Row */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-white text-[#0D1321] hover:bg-slate-200 rounded-xl font-display font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-xl transition-all"
            >
              <span>VISIT LIVE WEBSITE</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="font-mono-tech text-xs text-[#8A95A5] px-4 py-3 bg-[#151C2C]/50 border border-white/10 rounded-xl">
              CLIENT: <span className="text-white font-semibold">{project.client}</span>
            </div>
          </div>
        </div>

        {/* Key Business Metrics Row */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 sm:p-8 bg-[#151C2C]/50 border border-white/10 rounded-2xl mb-16 shadow-2xl">
            {project.metrics.map((m, i) => (
              <div key={i} className="space-y-1">
                <span className="font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider block">
                  {m.label}
                </span>
                <span className="font-display text-2xl sm:text-3xl font-black text-white">
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* High-Res Hero Image Banner */}
        <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0D1321] shadow-2xl mb-20">
          <img
            src={project.desktopImage}
            alt={`${project.title} Desktop Showcase`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1321] via-transparent to-transparent opacity-40" />
        </div>

        {/* Narrative Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          {/* Left Column: Tech Stack & Deliverables */}
          <div className="lg:col-span-5 space-y-8">
            {/* Tech Stack */}
            <div className="p-8 bg-[#151C2C]/60 border border-white/10 rounded-2xl space-y-4">
              <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block">
                TECHNOLOGY STACK
              </span>
              <div className="flex flex-wrap gap-2 font-mono-tech text-xs">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-[#0D1321] border border-white/10 text-white rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Deliverables Checklist */}
            {project.deliverables && (
              <div className="p-8 bg-[#151C2C]/60 border border-white/10 rounded-2xl space-y-4">
                <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block">
                  KEY DELIVERABLES
                </span>
                <ul className="space-y-3 text-xs sm:text-sm text-[#8A95A5]">
                  {project.deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Challenge & Solution */}
          <div className="lg:col-span-7 space-y-12">
            {/* Challenge */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider">
                <Zap className="w-4 h-4 text-white" />
                <span>01 // THE CHALLENGE</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Overcoming Latency & User Friction
              </h2>
              <p className="text-sm sm:text-base text-[#8A95A5] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="space-y-4 pt-8 border-t border-white/10">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider">
                <Layers className="w-4 h-4 text-white" />
                <span>02 // THE WEBLAB SOLUTION</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Bespoke Full-Stack Engineering
              </h2>
              <p className="text-sm sm:text-base text-[#8A95A5] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>
        </div>

        {/* Next / Previous Case Study Navigation Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-12 border-t border-white/10">
          <Link
            to={`/work/${prevProject.slug || prevProject.id}`}
            className="p-6 bg-[#151C2C]/40 hover:bg-[#151C2C] border border-white/10 rounded-2xl transition-colors group flex flex-col justify-between space-y-2"
          >
            <div className="flex items-center gap-2 font-mono-tech text-xs text-[#8A95A5]">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>PREVIOUS CASE STUDY</span>
            </div>
            <div className="font-display font-bold text-lg text-white group-hover:text-slate-200">
              {prevProject.title}
            </div>
          </Link>

          <Link
            to={`/work/${nextProject.slug || nextProject.id}`}
            className="p-6 bg-[#151C2C]/40 hover:bg-[#151C2C] border border-white/10 rounded-2xl transition-colors group flex flex-col items-end text-right justify-between space-y-2"
          >
            <div className="flex items-center gap-2 font-mono-tech text-xs text-[#8A95A5]">
              <span>NEXT CASE STUDY</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
            <div className="font-display font-bold text-lg text-white group-hover:text-slate-200">
              {nextProject.title}
            </div>
          </Link>
        </div>
      </article>

      <Footer />
    </div>
  );
};
