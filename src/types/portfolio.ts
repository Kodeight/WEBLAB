export interface Project {
  id: string;
  number: string;
  title: string;
  slug?: string;
  category: string;
  mainCategory?: 'Site Vitrine' | 'E-Commerce' | 'Web Application & SaaS';
  tech: string[];
  link: string;
  desktopImage: string;
  mobileImage?: string;
  preview?: string;
  published: boolean;
  aspectRatio?: number;
  year?: string;
  client?: string;
  summary?: string;
  challenge?: string;
  solution?: string;
  deliverables?: string[];
  metrics?: Array<{ label: string; value: string }>;
}

export interface PortfolioContent {
  hero?: {
    name: string;
    tagline: string;
    resumeUrl?: string;
  };
  about?: {
    text: string;
  };
  services?: Array<{
    id: string;
    title: string;
    number: string;
    description: string;
  }>;
  contact?: {
    email: string;
    phone: string;
    location: string;
  };
  projects: Project[];
  updatedAt?: string;
}
