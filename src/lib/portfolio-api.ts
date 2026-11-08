import { Project } from '../types/portfolio';

// Verified local image map to prevent any cross-origin CORS canvas errors
const LOCAL_IMAGE_MAP: Record<string, string> = {
  '1': '/projects/1_cloudjets.webp',
  '3': '/projects/3_umi.webp',
  '994b047999e6': '/projects/994b047999e6_958773e0d87e.webp',
  '2': '/projects/2_7.webp',
  '6ab0494c6ada': '/projects/6ab0494c6ada_abe1f9ed852a.webp',
  '1958a3d8b1eb': '/projects/1958a3d8b1eb_f86ef87840be.webp',
  'f657b7ab6f81': '/projects/f657b7ab6f81_cb2688f2bc65.webp',
  'ecc640728952': '/projects/ecc640728952_1e511d2d0672.webp',
  '117123e7340a': '/projects/117123e7340a_6699e8909f7d.webp',
  'f86bab51dd9c': '/projects/f86bab51dd9c_27e92d8fce10.webp',
  '6': '/projects/6_10.webp',
  '7': '/projects/7_slr.webp',
  '11': '/projects/11_ipdf.webp',
  '5': '/projects/5_s.webp',
  '8': '/projects/8_nexus.webp',
  '4': '/projects/4_4.webp',
  '10': '/projects/10_radi.webp',
  '9': '/projects/9_9.webp',
  '12': '/projects/12_glamourl.webp',
  '13': '/projects/innotech.webp',
  '14': '/projects/14_lt.webp',
  '15': '/projects/15_gw.webp',
};

// Verified curated portfolio dataset for WEBLAB
export const DEFAULT_PROJECTS: Project[] = [
  {
    id: '994b047999e6',
    number: '01',
    title: 'PIDZERIA',
    slug: 'pidzeria',
    category: 'Restaurant Management System & KDS',
    mainCategory: 'Web Application & SaaS',
    tech: ['Next.js', 'PostgreSQL', 'Tailwind'],
    link: 'https://pidzeria.vercel.app/',
    desktopImage: '/projects/994b047999e6_958773e0d87e.webp',
    published: true,
  },
  {
    id: '1',
    number: '02',
    title: 'Cloud Jets',
    slug: 'cloud-jets',
    category: 'Booking & Fleet Platform',
    mainCategory: 'Web Application & SaaS',
    tech: ['React', 'Tailwind', 'Vite'],
    link: 'https://cloud-jets.vercel.app/',
    desktopImage: '/projects/1_cloudjets.webp',
    published: true,
  },
  {
    id: '3',
    number: '03',
    title: 'UMI 海味',
    slug: 'umi',
    category: 'Japanese Fine Dining & Experience',
    mainCategory: 'Site Vitrine',
    tech: ['React', 'WebGL', 'Motion'],
    link: 'https://umi-lounge.vercel.app/',
    desktopImage: '/projects/3_umi.webp',
    published: true,
  },
  {
    id: '2',
    number: '04',
    title: 'Eclipse',
    slug: 'eclipse',
    category: 'Luxury Timepiece E-Commerce',
    mainCategory: 'E-Commerce',
    tech: ['React', 'Next.js', 'Three.js'],
    link: 'https://eclipse-timepiece.vercel.app/',
    desktopImage: '/projects/2_7.webp',
    published: true,
  },
  {
    id: '6ab0494c6ada',
    number: '05',
    title: 'Atlas',
    slug: 'atlas',
    category: 'Global Marketplace Storefront & CMS',
    mainCategory: 'E-Commerce',
    tech: ['React', 'Next.js', 'Node.js'],
    link: 'https://atlas-dz.vercel.app',
    desktopImage: '/projects/6ab0494c6ada_abe1f9ed852a.webp',
    published: true,
  },
  {
    id: '1958a3d8b1eb',
    number: '06',
    title: 'SmiLab',
    slug: 'smilab',
    category: 'Dental Clinic Appointment Platform',
    mainCategory: 'Web Application & SaaS',
    tech: ['TypeScript', 'React', 'Tailwind'],
    link: 'https://smilab-clinic.vercel.app/',
    desktopImage: '/projects/1958a3d8b1eb_f86ef87840be.webp',
    published: true,
  },
  {
    id: 'f657b7ab6f81',
    number: '07',
    title: 'Le Bardo',
    slug: 'le-bardo',
    category: 'Architectural Vitrine & Concept',
    mainCategory: 'Site Vitrine',
    tech: ['React', 'Framer Motion'],
    link: 'https://le-bardo-home.vercel.app/',
    desktopImage: '/projects/f657b7ab6f81_cb2688f2bc65.webp',
    published: true,
  },
  {
    id: 'ecc640728952',
    number: '08',
    title: 'Camille',
    slug: 'camille',
    category: 'Editorial Studio Portfolio',
    mainCategory: 'Site Vitrine',
    tech: ['React', 'Next.js', 'Three.js'],
    link: 'https://weblabz.vercel.app/',
    desktopImage: '/projects/ecc640728952_1e511d2d0672.webp',
    published: true,
  },
  {
    id: '117123e7340a',
    number: '09',
    title: 'Lioreve',
    slug: 'lioreve',
    category: 'Architecture & Spatial Design Vitrine',
    mainCategory: 'Site Vitrine',
    tech: ['React', 'Tailwind'],
    link: 'https://lioreve.vercel.app/',
    desktopImage: '/projects/117123e7340a_6699e8909f7d.webp',
    published: true,
  },
  {
    id: '6',
    number: '10',
    title: 'ZEST',
    slug: 'zest',
    category: 'Modern Beverage E-commerce',
    mainCategory: 'E-Commerce',
    tech: ['React', 'Next.js'],
    link: 'https://zest-teal.vercel.app/',
    desktopImage: '/projects/6_10.webp',
    published: true,
  },
  {
    id: '7',
    number: '11',
    title: 'Sellara',
    slug: 'sellara',
    category: 'Wordpress Theme & Framework',
    mainCategory: 'Site Vitrine',
    tech: ['WordPress', 'PHP', 'Tailwind'],
    link: 'https://dev-sellara.pantheonsite.io/',
    desktopImage: '/projects/7_slr.webp',
    published: true,
  },
  {
    id: '9',
    number: '12',
    title: 'Chronos',
    slug: 'chronos',
    category: 'Smartwatch Launch Experience',
    mainCategory: 'Site Vitrine',
    tech: ['React', 'Next.js', 'Motion'],
    link: 'https://chronos-sw.vercel.app/',
    desktopImage: '/projects/9_9.webp',
    published: true,
  },
  {
    id: '11',
    number: '13',
    title: 'InfinityPDF',
    slug: 'infinitypdf',
    category: 'High Performance Document Engine',
    mainCategory: 'Web Application & SaaS',
    tech: ['React', 'WebAssembly'],
    link: 'https://infinitypdf.vercel.app/',
    desktopImage: '/projects/11_ipdf.webp',
    published: true,
  },
  {
    id: '8',
    number: '14',
    title: 'Nexus Control',
    slug: 'nexus-control',
    category: 'Deep Tech & Command Dashboard',
    mainCategory: 'Web Application & SaaS',
    tech: ['React', 'Vite', 'Tailwind'],
    link: 'https://nexus-control-nine.vercel.app/',
    desktopImage: '/projects/8_nexus.webp',
    published: true,
  },
];

export function getMainCategory(project: Project): 'Site Vitrine' | 'E-Commerce' | 'Web Application & SaaS' {
  if (project.mainCategory) return project.mainCategory;
  const cat = (project.category || '').toLowerCase();
  if (cat.includes('e-commerce') || cat.includes('storefront') || cat.includes('marketplace')) {
    return 'E-Commerce';
  }
  if (
    cat.includes('system') ||
    cat.includes('kds') ||
    cat.includes('platform') ||
    cat.includes('dashboard') ||
    cat.includes('engine') ||
    cat.includes('software') ||
    cat.includes('app')
  ) {
    return 'Web Application & SaaS';
  }
  return 'Site Vitrine';
}

export function resolveImageUrl(id: string, path: string | undefined): string {
  if (LOCAL_IMAGE_MAP[id]) {
    return LOCAL_IMAGE_MAP[id];
  }
  if (!path) return '';
  const basename = path.split('?')[0].split('/').pop() || '';
  if (basename) {
    return `/projects/${basename}`;
  }
  return path;
}

export async function fetchPortfolioProjects(): Promise<Project[]> {
  return Promise.resolve(DEFAULT_PROJECTS);
}
