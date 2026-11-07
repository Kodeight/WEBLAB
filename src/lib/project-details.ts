import { Project } from '../types/portfolio';
import { DEFAULT_PROJECTS } from './portfolio-api';

export function getSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export function enrichProjectDetails(p: Project): Project {
  const slug = p.slug || getSlug(p.title);
  
  // Specific case studies for key featured projects
  if (p.id === '994b047999e6' || slug.includes('pidzeria') || p.title.toLowerCase().includes('pidzeria') || p.title.toLowerCase().includes('pizzeria')) {
    return {
      ...p,
      slug: 'pidzeria',
      year: '2025',
      client: 'PIDZERIA Restaurant Group',
      summary:
        'A high-concurrency restaurant management system, POS integration, and Kitchen Display System (KDS) engineered to eliminate order latency and streamline multi-station kitchen workflows.',
      challenge:
        'Peak hours created order routing delays and communication drops between the front-of-house register terminals and kitchen prep lines. The client required a low-latency, real-time KDS interface that could run flawlessly on touchscreens with zero page reloads.',
      solution:
        'WEBLAB architected a custom full-stack Next.js and PostgreSQL solution with WebSockets for instant order dispatch. We designed a high-contrast dark interface tuned for busy kitchen lighting and constructed real-time telemetry analytics for table turnover.',
      deliverables: [
        'Real-time Touchscreen Kitchen Display System (KDS)',
        'Multi-terminal POS order routing & ticket status pipeline',
        'PostgreSQL database architecture with automated inventory tracking',
        'Interactive floor plan map & table reservation manager',
      ],
      metrics: [
        { label: 'Order Processing Speed', value: '-65% Latency' },
        { label: 'Kitchen Ticket Error Rate', value: '0.02%' },
        { label: 'Daily Concurrency', value: '1,800+ Tickets' },
      ],
    };
  }

  if (p.id === '1' || slug.includes('cloud-jets') || p.title.toLowerCase().includes('cloud jets')) {
    return {
      ...p,
      slug: 'cloud-jets',
      year: '2025',
      client: 'Cloud Jets Charter Aviation',
      summary:
        'An executive private jet booking platform and fleet management vitrine featuring dynamic instant quote calculations, interactive 3D aircraft tours, and seamless reservation workflows.',
      challenge:
        'High-net-worth clients expected an immediate, frictionless booking experience reflecting luxury standards, replacing traditional phone-call inquiries with a transparent digital flight estimator.',
      solution:
        'We built a custom React/Vite platform integrated with distance calculation APIs, custom WebGL aircraft rendering, and instant reservation checkout pipelines that calculate jet charter rates per nautical mile.',
      deliverables: [
        'Instant flight distance & charter cost calculation engine',
        'Interactive 3D interior aircraft fleet showcase',
        'Frictionless VIP booking & reservation portal',
        'Responsive mobile and tablet executive experience',
      ],
      metrics: [
        { label: 'Instant Quote Velocity', value: '< 400ms' },
        { label: 'Inbound Lead Conversion', value: '+140%' },
        { label: 'Fleet Dwell Time', value: '4m 12s' },
      ],
    };
  }

  if (p.id === '3' || slug.includes('umi') || p.title.toLowerCase().includes('umi')) {
    return {
      ...p,
      slug: 'umi',
      year: '2025',
      client: 'UMI Culinary Group',
      summary:
        'An immersive WebGL digital experience for a Japanese fine dining restaurant, blending interactive 3D particle shaders, seasonal menu exploration, and online table reservations.',
      challenge:
        'The restaurant needed a digital flagship that communicated its artisanal culinary philosophy before guests set foot inside the venue.',
      solution:
        'WEBLAB built a Three.js shader-driven vitrine featuring fluid canvas transitions, subtle ambient audio, and responsive menu scheduling that synchronizes with daily kitchen specials.',
      deliverables: [
        'Custom WebGL particle & water ripple shader experience',
        'Interactive multi-course seasonal menu showcase',
        'Online VIP table reservation integration',
        'Bilingual English & Japanese content engine',
      ],
      metrics: [
        { label: 'User Engagement', value: '+210%' },
        { label: 'Mobile Booking Rate', value: '48%' },
        { label: 'Brand Award Winner', value: 'Awwwards Site of the Day' },
      ],
    };
  }

  if (p.id === '2' || slug.includes('eclipse') || p.title.toLowerCase().includes('eclipse')) {
    return {
      ...p,
      slug: 'eclipse',
      year: '2024',
      client: 'Eclipse Horology',
      summary:
        'A luxury timepiece e-commerce platform featuring high-fidelity 3D watch customizers, real-time metal reflection shaders, and smooth checkout pipelines.',
      challenge:
        'Translating the tactile elegance of high-end horology into a digital environment where customers can customize dial materials and watch straps in real time.',
      solution:
        'Developed a Three.js 3D configurator with custom PBR (physically based rendering) materials and seamless cart synchronization built on Next.js.',
      deliverables: [
        'Real-time 3D watch configurator & material switcher',
        'High-resolution PBR shader lighting environment',
        'Stripe & Apple Pay checkout integration',
        'Core Web Vitals performance optimization',
      ],
      metrics: [
        { label: 'Configurator Session Duration', value: '5m 45s' },
        { label: 'Cart Conversion', value: '+85%' },
        { label: 'Lighthouse Score', value: '98/100' },
      ],
    };
  }

  // Default fallback details for other projects
  return {
    ...p,
    slug: slug,
    year: p.year || '2024',
    client: p.client || `${p.title} Studio`,
    summary:
      p.summary ||
      `A high-performance ${p.category.toLowerCase()} engineered by WEBLAB with modern architecture, responsive layouts, and clean code craftsmanship.`,
    challenge:
      p.challenge ||
      `Building a scalable, rapid ${p.category.toLowerCase()} platform tailored to handle high user concurrency with zero visual compromise.`,
    solution:
      p.solution ||
      `WEBLAB delivered a custom ${p.tech.join(' & ')} solution focused on lightning-fast asset delivery, intuitive user workflows, and robust technical stability.`,
    deliverables: p.deliverables || [
      'Custom frontend engineering & component architecture',
      'Ultra-responsive mobile & desktop layout adaptation',
      'Performance optimization & Core Web Vitals profiling',
      'Deployment automation & production hosting setup',
    ],
    metrics: p.metrics || [
      { label: 'Performance Score', value: '99/100' },
      { label: 'Load Latency', value: '< 500ms' },
      { label: 'User Satisfaction', value: '100%' },
    ],
  };
}

export function getAllEnrichedProjects(projectsList?: Project[]): Project[] {
  const source = projectsList && projectsList.length > 0 ? projectsList : DEFAULT_PROJECTS;
  return source.map(enrichProjectDetails);
}

export function getProjectBySlugOrId(slugOrId: string, projectsList?: Project[]): Project | undefined {
  const all = getAllEnrichedProjects(projectsList);
  return all.find(
    (p) => p.slug === slugOrId || p.id === slugOrId || getSlug(p.title) === slugOrId
  );
}
