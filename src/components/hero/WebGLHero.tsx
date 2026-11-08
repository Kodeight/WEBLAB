import React, { useEffect, useRef, useState } from 'react';
import { Project } from '../../types/portfolio';
import { RibbonScene } from './RibbonScene';
import { RibbonLoader } from './RibbonLoader';
import { CornerNavigation } from './CornerNavigation';
import { useLanguage } from '../../context/LanguageContext';

interface WebGLHeroProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onOpenArchive: () => void;
}

export const WebGLHero: React.FC<WebGLHeroProps> = ({
  projects,
  onSelectProject,
  onOpenArchive,
}) => {
  const { t } = useLanguage();
  const outerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<RibbonScene | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    if (!mountRef.current || projects.length === 0) return;

    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setWebglSupported(false);
        setIsLoading(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      setIsLoading(false);
      return;
    }

    let loadedCount = 0;
    const totalToTrack = projects.length;

    const scene = new RibbonScene({
      container: mountRef.current,
      projects,
      onProjectClick: () => {
        // Tapping/clicking ribbon cards strictly swipes/scrolls, no popup
      },
      onHoverChange: (proj) => {
        setHoveredProject(proj);
      },
      onLoadProgress: (loaded, total) => {
        loadedCount = loaded;
        const totalCount = total || totalToTrack;
        const pct = Math.min(100, Math.round((loadedCount / totalCount) * 100));
        setLoadProgress(pct);
        if (loadedCount >= totalCount) {
          setTimeout(() => setIsLoading(false), 150);
        }
      },
    });

    sceneRef.current = scene;

    return () => {
      scene.destroy();
      sceneRef.current = null;
    };
  }, [projects]);

  useEffect(() => {
    const mountElement = mountRef.current;
    if (!mountElement) return;

    // DESKTOP ONLY: HORIZONTAL WHEEL INTERCEPTION EXCLUSIVELY ON WEBGL RIBBON MOUNT CONTAINER
    const handleWheel = (e: WheelEvent) => {
      // Disable wheel interception on mobile/touch devices completely
      const isMobile = window.innerWidth <= 649 || ('ontouchstart' in window && navigator.maxTouchPoints > 0 && window.innerWidth <= 768);
      if (isMobile) return;

      if (!sceneRef.current || e.ctrlKey) return;
      const scene = sceneRef.current;
      const rawDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      let delta = rawDelta;
      if (e.deltaMode === 1) delta *= 16;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      // Prevent default vertical page scroll ONLY when hovering directly over the ribbon container
      e.preventDefault();
      scene.pushScroll(delta * 1.3);
    };

    // MOBILE VERTICAL TOUCH SWIPE WITH BOUNDARY RELEASE
    let touchStartY = 0;
    let touchStartX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      const isMobile = window.innerWidth <= 649;
      if (!isMobile || !sceneRef.current || e.touches.length !== 1) return;
      const scene = sceneRef.current;
      const maxScroll = scene.getMaxScroll();
      const currentScroll = scene.getTargetScroll();

      const currentY = e.touches[0].clientY;
      const currentX = e.touches[0].clientX;
      const deltaY = touchStartY - currentY;
      const deltaX = touchStartX - currentX;

      // Ensure dominant vertical touch swipe
      if (Math.abs(deltaY) < Math.abs(deltaX) && Math.abs(deltaX) > 8) return;

      const isScrollingDown = deltaY > 0;
      const isScrollingUp = deltaY < 0;

      const canScrollDown = isScrollingDown && currentScroll < maxScroll - 2;
      const canScrollUp = isScrollingUp && currentScroll > 2;

      if (canScrollDown || canScrollUp) {
        e.preventDefault();
        scene.pushScroll(deltaY * 1.5);
        touchStartY = currentY;
      }
    };

    mountElement.addEventListener('wheel', handleWheel, { passive: false });
    mountElement.addEventListener('touchstart', handleTouchStart, { passive: true });
    mountElement.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      mountElement.removeEventListener('wheel', handleWheel);
      mountElement.removeEventListener('touchstart', handleTouchStart);
      mountElement.removeEventListener('touchmove', handleTouchMove);
    };
  }, [projects]);

  const handlePrev = () => {
    sceneRef.current?.prevProject();
  };

  const handleNext = () => {
    sceneRef.current?.nextProject();
  };

  return (
    <section
      id="hero"
      ref={outerRef}
      aria-label="WEBLAB Interactive 3D Work Ribbon"
      className="relative w-full h-screen min-h-[550px] bg-[#0D1321] overflow-hidden select-none max-w-full"
    >
      {/* Full-Screen 3D WebGL Canvas Mount Container */}
      <div
        ref={mountRef}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-0"
      />

      {/* Atmospheric WEBLAB Blue Edge Fade Overlays — Outer Ribbon Viewport Boundary Fades */}
      {/* Desktop Left Edge Fade */}
      <div className="hidden md:block absolute top-0 left-0 bottom-0 w-32 sm:w-44 lg:w-60 bg-gradient-to-r from-[#0D1321] via-[#0D1321]/80 to-transparent pointer-events-none z-10" />

      {/* Desktop Right Edge Fade */}
      <div className="hidden md:block absolute top-0 right-0 bottom-0 w-32 sm:w-44 lg:w-60 bg-gradient-to-l from-[#0D1321] via-[#0D1321]/80 to-transparent pointer-events-none z-10" />

      {/* Mobile Top Edge Fade */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-28 sm:h-36 bg-gradient-to-b from-[#0D1321] via-[#0D1321]/80 to-transparent pointer-events-none z-10" />

      {/* Mobile Bottom Edge Fade */}
      <div className="md:hidden absolute bottom-0 left-0 right-0 h-28 sm:h-36 bg-gradient-to-t from-[#0D1321] via-[#0D1321]/80 to-transparent pointer-events-none z-10" />


      {/* Fallback for WebGL-disabled environments */}
      {!webglSupported && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-black z-20">
          <h2 className="font-display text-3xl font-bold mb-4">{t.drawer.defaultTitle}</h2>
          <p className="text-[#8A95A5] max-w-lg mb-8 text-sm">
            {t.about.intro}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl w-full overflow-y-auto max-h-[70vh] p-4">
            {projects.slice(0, 6).map((proj) => (
              <div
                key={proj.id}
                onClick={() => onSelectProject(proj)}
                className="group cursor-pointer bg-[#151C2C] border border-white/10 rounded-xl overflow-hidden hover:border-white/30 transition-all text-left"
              >
                <img
                  src={proj.desktopImage}
                  alt={proj.title}
                  className="w-full aspect-[16/10] object-cover"
                />
                <div className="p-4">
                  <div className="font-mono-tech text-xs text-[#8A95A5] mb-1">{proj.category}</div>
                  <h3 className="font-display font-semibold text-lg text-white">{proj.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Minimal 3-Dash Loader */}
      <RibbonLoader isLoading={isLoading} progress={loadProgress} />

      {/* Minimal Corner Navigation & Hover Pill */}
      <CornerNavigation
        hoveredProject={hoveredProject}
        onPrev={handlePrev}
        onNext={handleNext}
        onOpenArchive={onOpenArchive}
        totalProjects={projects.length}
      />

      {/* Accessible Screen-Reader List */}
      <main className="sr-only" id="list" aria-label="Featured work">
        <h2>{t.drawer.allProjectsCount}</h2>
        <p>{t.about.intro}</p>
        <ul>
          {projects.map((p) => (
            <li key={p.id}>
              <article>
                <h2>{p.title}</h2>
                <p>{p.category}</p>
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  {t.drawer.visitLive} {p.title}
                </a>
              </article>
            </li>
          ))}
        </ul>
      </main>
    </section>
  );
};
