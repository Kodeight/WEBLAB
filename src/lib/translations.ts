export type Language = 'en' | 'fr';

export interface Translations {
  seo: {
    title: string;
    description: string;
  };
  nav: {
    capabilities: string;
    about: string;
    contact: string;
    allProjects: string;
    letsTalk: string;
    scrollHint: string;
    loading: string;
  };
  capabilities: {
    tag: string;
    heading: string;
    outcomes: {
      speed: {
        title: string;
        desc: string;
      };
      conversion: {
        title: string;
        desc: string;
      };
      scale: {
        title: string;
        desc: string;
      };
    };
    methodology: {
      tag: string;
      title: string;
      desc: string;
      cta: string;
    };
    labels: {
      businessImpact: string;
      deliverables: string;
      technologies: string;
    };
    items: Array<{
      id: string;
      number: string;
      title: string;
      description: string;
      deliverables: string[];
      techStack: string[];
      businessValue: string;
    }>;
  };
  about: {
    tag: string;
    headingLine1: string;
    headingLine2: string;
    intro: string;
    pillars: Array<{
      title: string;
      desc: string;
    }>;
    card: {
      tag: string;
      title: string;
      desc: string;
    };
  };
  contact: {
    tag: string;
    heading: string;
    subheading: string;
    directTitle: string;
    locationLabel: string;
    locationValue: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      serviceLabel: string;
      serviceOptions: string[];
      detailsLabel: string;
      detailsPlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      successTitle: string;
      successMessage: string;
      resetBtn: string;
    };
    marquee: string[];
  };
  footer: {
    tagline: string;
    rights: string;
    nav: {
      hero: string;
      capabilities: string;
      about: string;
      contact: string;
      top: string;
    };
  };
  drawer: {
    archiveTag: string;
    defaultTitle: string;
    visitLive: string;
    techStack: string;
    allProjectsCount: string;
    allCategory: string;
    close: string;
  };
  categories: {
    all: string;
    siteVitrine: string;
    eCommerce: string;
    webAppSaas: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    seo: {
      title: 'WEBLAB – Creative Lab & Website Development Agency',
      description:
        'WEBLAB is an independent creative engineering studio and website development agency crafting immersive WebGL 3D digital experiences, high-performance web applications, and digital flagship platforms.',
    },
    nav: {
      capabilities: 'CAPABILITIES',
      about: 'ABOUT / STUDIO',
      contact: 'CONTACT',
      allProjects: 'ALL PROJECTS',
      letsTalk: "LET'S TALK",
      scrollHint: 'SCROLL OR DRAG TO EXPLORE RIBBON',
      loading: 'LOADING ARCHIVE',
    },
    capabilities: {
      tag: '01 // CAPABILITIES',
      heading: 'WE ENGINEER DIGITAL ASSETS.',
      outcomes: {
        speed: {
          title: 'SPEED',
          desc: 'Engineered with minimal bundle footprints and optimized render cycles for immediate responsiveness.',
        },
        conversion: {
          title: 'CONVERSION',
          desc: 'Strategic layout architecture, micro-interactions, and clear visual hierarchy that guide user action.',
        },
        scale: {
          title: 'SCALE',
          desc: 'Clean modular codebases built with enterprise TypeScript and flexible architectures ready for growth.',
        },
      },
      methodology: {
        tag: 'METHODOLOGY',
        title: 'Precision Engineering Meets Creative Taste.',
        desc: 'Every deliverable from WEBLAB is conceived as a long-term commercial asset. We reject disposable web templates in favor of bespoke software craftsmanship.',
        cta: 'DISCUSS YOUR SPECIFICATION',
      },
      labels: {
        businessImpact: 'Business Impact',
        deliverables: 'Deliverables',
        technologies: 'Technologies',
      },
      items: [
        {
          id: 'web-dev',
          number: '01',
          title: 'Website Development',
          description:
            'We craft bespoke, lightning-fast digital flagship websites tailored to represent your brand with architectural precision, clean semantic code, and uncompromising responsiveness.',
          deliverables: [
            'Custom React & Next.js architectures',
            'Ultra-responsive viewport adaptations',
            'Flawless Core Web Vitals optimization',
            'Headless CMS & structured content engines',
          ],
          techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
          businessValue:
            'Sub-second load times that directly lower bounce rates, boost user dwell time, and maximize inbound lead qualification.',
        },
        {
          id: 'creative-dev',
          number: '02',
          title: 'Creative Development & UI/UX',
          description:
            'Blending art direction with computational design. We construct immersive WebGL 3D environments, kinetic typography, and fluid micro-interactions that leave an indelible impression.',
          deliverables: [
            'Custom Three.js & GLSL shader experiences',
            'Kinetic motion choreography & micro-interactions',
            'High-fidelity digital brand styling',
            'Audio-reactive & spatial interaction mechanics',
          ],
          techStack: ['Three.js', 'GLSL', 'Framer Motion', 'Canvas API', 'WebGL'],
          businessValue:
            'Transforms passive page visits into memorable brand storytelling, elevating perceived authority and premium market positioning.',
        },
        {
          id: 'ecommerce',
          number: '03',
          title: 'E-commerce Solutions',
          description:
            'Engineered for maximum transactional velocity. We design and build seamless digital storefronts with friction-free checkout flows and customized product visualizers.',
          deliverables: [
            'High-conversion product showcases',
            'Frictionless multi-step or single-page checkouts',
            'Interactive 3D product previews',
            'Secure payment gateway integrations',
          ],
          techStack: ['Shopify Liquid / Hydrogen', 'Stripe', 'Next.js Commerce', 'Tailwind'],
          businessValue:
            'Directly accelerates checkout completion, reduces cart abandonment, and provides seamless buyer experiences across all devices.',
        },
        {
          id: 'custom-software',
          number: '04',
          title: 'Custom Software Development',
          description:
            'Full-stack digital tools, client portals, and administrative command centers designed to streamline complex business logic into intuitive operational interfaces.',
          deliverables: [
            'Bespoke web applications & management portals',
            'Real-time data visualization dashboards',
            'Robust REST & GraphQL API integrations',
            'Role-based access control and security protocols',
          ],
          techStack: ['Node.js', 'PostgreSQL', 'Express', 'React', 'REST APIs'],
          businessValue:
            'Replaces scattered manual workflows with scalable proprietary software that multiplies internal team leverage.',
        },
        {
          id: 'seo-performance',
          number: '05',
          title: 'Technical SEO & Performance Engineering',
          description:
            'Deep architectural search engine optimization ensuring your digital platforms dominate search engine result pages with rich structured snippets and near-zero latency.',
          deliverables: [
            'Schema.org JSON-LD structured data graph',
            'Automated semantic tag & OpenGraph generation',
            'Server-side rendering (SSR) & static pre-rendering',
            'Performance profiling & bundle size optimization',
          ],
          techStack: ['JSON-LD', 'Schema.org', 'Lighthouse', 'Edge Caching'],
          businessValue:
            'Sustainable organic search acquisition that captures high-intent traffic without recurring advertising spend.',
        },
      ],
    },
    about: {
      tag: '02 // STUDIO PHILOSOPHY',
      headingLine1: 'DIGITAL IDEAS.',
      headingLine2: 'ENGINEERED TO PERFORM.',
      intro:
        'WEBLAB operates at the intersection of creative direction, 3D interaction, and full-stack software development. We build digital flagships, web applications, and immersive experiences that command attention while achieving tangible commercial outcomes.',
      pillars: [
        {
          title: 'Creative Direction',
          desc: 'We reject off-the-shelf templates and generic formulas. Every interface is sculpted with bespoke typography, spatial composition, and calculated motion to articulate your distinct identity.',
        },
        {
          title: 'Technical Engineering',
          desc: 'Behind visual finesse lies uncompromising engineering: strict TypeScript typing, custom WebGL shaders, semantic markup, and optimal asset delivery pipelines that execute with sub-millisecond precision.',
        },
        {
          title: 'Business Impact',
          desc: 'Visual distinction without performance is meaningless. We build platforms designed for discoverability, top search engine indexing, rapid conversion flows, and scalable long-term maintainability.',
        },
      ],
      card: {
        tag: 'STUDIO ARCHITECTURE',
        title: 'An Independent Creative Engineering Lab',
        desc: 'As an independent digital engineering laboratory, WEBLAB collaborates directly with ambitious brands, modern studios, and tech founders globally to bring complex digital visions to life.',
      },
    },
    contact: {
      tag: '03 // INITIATE COLLABORATION',
      heading: 'START A NEW EXPERIMENT.',
      subheading:
        "Have an idea, a project or a challenge worth solving? Let's build something meaningful together.",
      directTitle: 'STUDIO LOCATION',
      locationLabel: 'LOCATION & TIMEZONE',
      locationValue: 'Available Worldwide // Remote',
      form: {
        nameLabel: 'Your Name *',
        namePlaceholder: 'Your name',
        emailLabel: 'Your Email *',
        emailPlaceholder: 'Your email address',
        serviceLabel: 'Primary Service Interest',
        serviceOptions: [
          'Website Development',
          'Creative Development & WebGL',
          'E-commerce Solutions',
          'Custom Software Development',
          'Technical SEO & Performance',
        ],
        detailsLabel: 'Project Details / Goals',
        detailsPlaceholder:
          'Tell us about your brand, timeframe, and what you want to build...',
        submitBtn: 'INITIATE PROJECT',
        submittingBtn: 'PROCESSING...',
        successTitle: 'Experiment Initiated.',
        successMessage:
          'Thank you for reaching out. We have received your specifications and will respond directly to your email within 24 hours.',
        resetBtn: 'SEND ANOTHER INQUIRY',
      },
      marquee: [
        'WEBSITE DEVELOPMENT // CREATIVE LAB // DIGITAL EXPERIENCES //',
        'HIGH-PERFORMANCE WEBGL // BESPOKE UI/UX // TECHNICAL ARCHITECTURE //',
        'WEBSITE DEVELOPMENT // CREATIVE LAB // DIGITAL EXPERIENCES //',
        'HIGH-PERFORMANCE WEBGL // BESPOKE UI/UX // TECHNICAL ARCHITECTURE //',
      ],
    },
    footer: {
      tagline:
        'Creative Lab & Website Development. Sculpting digital experiences where design meets precision engineering.',
      rights: 'All rights reserved.',
      nav: {
        hero: 'HERO RIBBON',
        capabilities: 'CAPABILITIES',
        about: 'ABOUT / STUDIO',
        contact: 'CONTACT',
        top: 'TOP',
      },
    },
    drawer: {
      archiveTag: 'PORTFOLIO ARCHIVE',
      defaultTitle: 'All Project Records',
      visitLive: 'VISIT LIVE',
      techStack: 'Technology Stack',
      allProjectsCount: 'ALL PROJECTS',
      allCategory: 'ALL',
      close: 'Close drawer',
    },
    categories: {
      all: 'ALL PROJECTS',
      siteVitrine: 'SITE VITRINE',
      eCommerce: 'E-COMMERCE',
      webAppSaas: 'WEB APPLICATION & SAAS',
    },
  },
  fr: {
    seo: {
      title: 'WEBLAB – Agence de Développement Web & Laboratoire Créatif',
      description:
        'WEBLAB est un studio indépendant d’ingénierie créative et de développement web concevant des expériences 3D WebGL immersives, des applications web haute performance et des plateformes phares.',
    },
    nav: {
      capabilities: 'EXPERTISES',
      about: 'À PROPOS / STUDIO',
      contact: 'CONTACT',
      allProjects: 'TOUS LES PROJETS',
      letsTalk: 'PARLONS-EN',
      scrollHint: 'DÉFILEZ OU GLISSEZ POUR EXPLORER LE RUBAN',
      loading: 'CHARGEMENT DES ARCHIVES',
    },
    capabilities: {
      tag: '01 // EXPERTISES & SAVOIR-FAIRE',
      heading: 'NOUS CONÇEVONS DES ACTIFS NUMÉRIQUES.',
      outcomes: {
        speed: {
          title: 'VITESSE',
          desc: 'Conçu avec un volume de code minimal et des cycles de rendu ultra-optimisés pour une réactivité immédiate.',
        },
        conversion: {
          title: 'CONVERSION',
          desc: 'Architecture ergonomique stratégique, micro-interactions soignées et hiérarchie visuelle guidant l’action.',
        },
        scale: {
          title: 'ÉVOLUTIVITÉ',
          desc: 'Bases de code modulaires en TypeScript d’entreprise et architectures pérennes prêtes pour la croissance.',
        },
      },
      methodology: {
        tag: 'MÉTHODOLOGIE',
        title: 'L’Ingénierie de Précision Rencontre le Goût Créatif.',
        desc: 'Chaque réalisation signée WEBLAB est pensée comme un actif commercial durable. Nous rejetons les modèles jetables au profit d’un artisanat logiciel sur-mesure.',
        cta: 'DISCUTER DE VOTRE CAHIER DES CHARGES',
      },
      labels: {
        businessImpact: 'Impact Commercial',
        deliverables: 'Livrables',
        technologies: 'Technologies',
      },
      items: [
        {
          id: 'web-dev',
          number: '01',
          title: 'Développement Web',
          description:
            'Nous concevons des sites vitrines et flagships numériques sur-mesure, conçus pour incarner votre marque avec rigueur architecturale, code sémantique et réactivité totale.',
          deliverables: [
            'Architectures personnalisées React & Next.js',
            'Adaptations ultra-réactives sur tous les écrans',
            'Optimisation parfaite des Core Web Vitals',
            'CMS headless & moteurs de contenu structuré',
          ],
          techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
          businessValue:
            'Des temps de chargement inférieurs à la seconde qui réduisent le taux de rebond et maximisent la qualification des prospects qualifiés.',
        },
        {
          id: 'creative-dev',
          number: '02',
          title: 'Développement Créatif & UI/UX',
          description:
            'Fusion entre direction artistique et design informatique. Nous créons des univers 3D WebGL immersifs, une typographie cinétique et des micro-interactions inoubliables.',
          deliverables: [
            'Expériences Three.js & shaders GLSL sur-mesure',
            'Chorégraphie de mouvement & micro-interactions',
            'Identité visuelle numérique haut de gamme',
            'Mécaniques d’interaction audio-réactives et spatiales',
          ],
          techStack: ['Three.js', 'GLSL', 'Framer Motion', 'Canvas API', 'WebGL'],
          businessValue:
            'Transforme les visites passives en narration de marque mémorable, renforçant l’autorité perçue et le positionnement premium.',
        },
        {
          id: 'ecommerce',
          number: '03',
          title: 'Solutions E-commerce',
          description:
            'Conçu pour une vitesse de transaction maximale. Nous créons des boutiques en ligne sans friction avec des parcours d’achat fluides et des visualisateurs de produits personnalisés.',
          deliverables: [
            'Vitrines de produits à fort taux de conversion',
            'Tunnels de paiement simplifiés en une page',
            'Aperçus de produits interactifs en 3D',
            'Intégrations de paiement hautement sécurisées',
          ],
          techStack: ['Shopify Liquid / Hydrogen', 'Stripe', 'Next.js Commerce', 'Tailwind'],
          businessValue:
            'Accélère directement la finalisation des commandes, réduit les abandons de panier et offre une expérience d’achat sans accroc.',
        },
        {
          id: 'custom-software',
          number: '04',
          title: 'Développement Logiciel Sur-Mesure',
          description:
            'Outils métiers full-stack, portails clients et tableaux de bord de pilotage conçus pour rationaliser la logique opérationnelle dans des interfaces intuitives.',
          deliverables: [
            'Applications web & espaces d’administration dédiés',
            'Tableaux de bord de visualisation en temps réel',
            'Intégration d’API REST & GraphQL robustes',
            'Contrôle d’accès par rôle et protocoles de sécurité',
          ],
          techStack: ['Node.js', 'PostgreSQL', 'Express', 'React', 'REST APIs'],
          businessValue:
            'Remplace les processus manuels dispersés par un logiciel propriétaire évolutif démultipliant l’efficacité opérationnelle de vos équipes.',
        },
        {
          id: 'seo-performance',
          number: '05',
          title: 'SEO Technique & Ingénierie de Performance',
          description:
            'Optimisation architecturale avancée pour les moteurs de recherche garantissant la visibilité n°1 sur Google grâce aux données structurées et à une latence minimale.',
          deliverables: [
            'Graphe de données structurées Schema.org JSON-LD',
            'Génération sémantique OpenGraph & Twitter Cards',
            'Rendu côté serveur (SSR) et pré-génération statique',
            'Audit complet de performance et réduction du bundle',
          ],
          techStack: ['JSON-LD', 'Schema.org', 'Lighthouse', 'Edge Caching'],
          businessValue:
            'Acquisition organique pérenne captant du trafic à forte intention sans dépendance aux budgets publicitaires récurrents.',
        },
      ],
    },
    about: {
      tag: '02 // PHILOSOPHIE DU STUDIO',
      headingLine1: 'DES IDÉES NUMÉRIQUES.',
      headingLine2: 'CONÇUES POUR PERFORMER.',
      intro:
        'WEBLAB opère à la croisée de la direction artistique, de l’interaction 3D et du développement logiciel full-stack. Nous concevons des vitrines de prestige, des applications web et des expériences immersives qui captivent l’attention tout en atteignant des objectifs commerciaux concrets.',
      pillars: [
        {
          title: 'Direction Artistique',
          desc: 'Nous refusons les gabarits standardisés et les solutions toutes faites. Chaque interface est sculptée avec une typographie exclusive, une composition spatiale et une dynamique réfléchie.',
        },
        {
          title: 'Ingénierie Technique',
          desc: 'Derrière l’élégance visuelle réside une ingénierie intransigeante : typage TypeScript strict, shaders WebGL sur-mesure, balisage sémantique et pipelines d’actifs exécutés à la milliseconde.',
        },
        {
          title: 'Impact Commercial',
          desc: 'La distinction visuelle sans performance n’a aucun sens. Nous bâtissons des plateformes conçues pour l’indexation Google, des tunnels de conversion fluides et une maintenabilité à long terme.',
        },
      ],
      card: {
        tag: 'ARCHITECTURE DU STUDIO',
        title: 'Un Laboratoire Créatif & Technique Indépendant',
        desc: 'En tant que laboratoire d’ingénierie numérique indépendant, WEBLAB collabore directement avec des marques ambitieuses, des studios contemporains et des fondateurs de technologies dans le monde entier pour donner vie à des visions audacieuses.',
      },
    },
    contact: {
      tag: '03 // LANCER UNE COLLABORATION',
      heading: 'DÉMARRER UNE NOUVELLE EXPÉRIENCE.',
      subheading:
        'Vous avez une idée, un projet ou un défi à relever ? Bâtissons quelque chose d’exceptionnel ensemble.',
      directTitle: 'LOCALISATION DU STUDIO',
      locationLabel: 'LOCALISATION & FUSEAU',
      locationValue: 'Disponible dans le monde entier // Distanciel',
      form: {
        nameLabel: 'Votre Nom *',
        namePlaceholder: 'Votre nom complet',
        emailLabel: 'Votre E-mail *',
        emailPlaceholder: 'Votre adresse e-mail',
        serviceLabel: 'Expertise Recherchée',
        serviceOptions: [
          'Développement Web',
          'Développement Créatif & WebGL',
          'Solutions E-commerce',
          'Développement Logiciel Sur-Mesure',
          'SEO Technique & Performance',
        ],
        detailsLabel: 'Détails du Projet / Objectifs',
        detailsPlaceholder:
          'Présentez-nous votre marque, vos délais et ce que vous souhaitez accomplir...',
        submitBtn: 'INITIER LE PROJET',
        submittingBtn: 'TRAITEMENT EN COURS...',
        successTitle: 'Expérience Initiée.',
        successMessage:
          'Merci pour votre prise de contact. Nous avons bien reçu vos spécifications et vous répondrons directement par e-mail dans les 24 heures.',
        resetBtn: 'ENVOYER UN AUTRE MESSAGE',
      },
      marquee: [
        'DÉVELOPPEMENT WEB // LABORATOIRE CRÉATIF // EXPÉRIENCES NUMÉRIQUES //',
        'WEBGL HAUTE PERFORMANCE // UI/UX SUR-MESURE // ARCHITECTURE TECHNIQUE //',
        'DÉVELOPPEMENT WEB // LABORATOIRE CRÉATIF // EXPÉRIENCES NUMÉRIQUES //',
        'WEBGL HAUTE PERFORMANCE // UI/UX SUR-MESURE // ARCHITECTURE TECHNIQUE //',
      ],
    },
    footer: {
      tagline:
        'Laboratoire Créatif & Développement Web. Sculpter des expériences numériques où le design rencontre l’ingénierie de précision.',
      rights: 'Tous droits réservés.',
      nav: {
        hero: 'RUBAN HERO',
        capabilities: 'EXPERTISES',
        about: 'À PROPOS / STUDIO',
        contact: 'CONTACT',
        top: 'HAUT DE PAGE',
      },
    },
    drawer: {
      archiveTag: 'ARCHIVES DES PROJETS',
      defaultTitle: 'Tous les projets réalisés',
      visitLive: 'VOIR LE SITE',
      techStack: 'Technologies Utilisées',
      allProjectsCount: 'TOUS LES PROJETS',
      allCategory: 'TOUS',
      close: 'Fermer le panneau',
    },
    categories: {
      all: 'TOUS LES PROJETS',
      siteVitrine: 'SITE VITRINE',
      eCommerce: 'E-COMMERCE',
      webAppSaas: 'APPLICATION WEB & SAAS',
    },
  },
};
