export interface Project {
  slug: string;
  image: string;
  accent: string;
  tags: string[];
  categories: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
  year: string;
  fr: {
    title: string;
    description: string;
    stack: string;
    highlights: string[];
  };
  en: {
    title: string;
    description: string;
    stack: string;
    highlights: string[];
  };
}

export const projects: Project[] = [
  {
    slug: 'football-manager',
    image: '/images/projects/football-manager.png',
    accent: '#c86b49',
    tags: ['Laravel', 'React', 'TypeScript', 'PostgreSQL', 'Sanctum'],
    categories: ['fullstack', 'api', 'spa'],
    repo: 'https://github.com/BABABODINabile/vortex_foot_api',
    demo: 'https://footballmanager.zabilesoft.com/',
    featured: true,
    year: '2026',
    fr: {
      title: 'FootballManager',
      description:
        "Plateforme complète de gestion de tournois de football : API REST Laravel 12 + interface React, avec RBAC, cycle de vie des matchs, classements automatiques et upload de photos.",
      stack: 'Laravel 12 · React 18 · TypeScript · PostgreSQL · TanStack Query · Zustand · shadcn/ui · react-hook-form + zod',
      highlights: ['RBAC Public / Éditeur / Admin', 'Cycle de vie des matchs (state machine)', 'Classement automatique & upload photos'],
    },
    en: {
      title: 'FootballManager',
      description:
        'Complete football tournament management platform: Laravel 12 REST API + React UI, with RBAC, match lifecycle, automatic standings and photo upload.',
      stack: 'Laravel 12 · React 18 · TypeScript · PostgreSQL · TanStack Query · Zustand · shadcn/ui · react-hook-form + zod',
      highlights: ['RBAC Public / Editor / Admin', 'Match lifecycle (state machine)', 'Automatic standings & photo upload'],
    },
  },
  {
    slug: 'mushaf',
    image: '/images/projects/mushaf.svg',
    accent: '#c86b49',
    tags: ['Laravel', 'React', 'Inertia', 'Plyr'],
    categories: ['fullstack', 'spa'],
    repo: 'https://github.com/BABABODINabile',
    featured: true,
    year: '2026',
    fr: {
      title: 'Mushaf',
      description:
        "Application de lecture et d'écoute du Coran en SPA : lecteur audio global ininterrompu pendant la navigation, navigation sourate à sourate instantanée, thème jour/nuit.",
      stack: 'Laravel · React (Inertia) · Plyr · Cloudflare R2',
      highlights: ['Lecteur audio continu', 'SPA Inertia.js', 'Streaming Cloudflare R2'],
    },
    en: {
      title: 'Mushaf',
      description:
        'Quran reading and listening SPA: global uninterrupted audio player across navigation, instant surah-to-surah navigation, day/night theme.',
      stack: 'Laravel · React (Inertia) · Plyr · Cloudflare R2',
      highlights: ['Uninterrupted audio player', 'Inertia.js SPA', 'Cloudflare R2 streaming'],
    },
  },
  {
    slug: 'gestion-depenses',
    image: '/images/projects/gestion-depenses.svg',
    accent: '#c86b49',
    tags: ['NestJS', 'React', 'MySQL', 'TypeORM'],
    categories: ['fullstack', 'auth'],
    repo: 'https://github.com/BABABODINabile/backendGestionDepenses',
    featured: true,
    year: '2026',
    fr: {
      title: 'Gestion des Dépenses',
      description:
        "Application complète de suivi des dépenses : authentification JWT, rôles et permissions, gestion des catégories et transactions, upload d'attachements.",
      stack: 'NestJS · TypeORM · MySQL · React · JWT',
      highlights: ['Auth JWT & rôles', 'CRUD transactions', 'Architecture modulaire'],
    },
    en: {
      title: 'Expense Tracker',
      description:
        "Complete expense tracking application: JWT authentication, roles and permissions, category and transaction management, file attachments upload.",
      stack: 'NestJS · TypeORM · MySQL · React · JWT',
      highlights: ['JWT auth & roles', 'Transactions CRUD', 'Modular architecture'],
    },
  },
  {
    slug: 'gestion-connaissance',
    image: '/images/projects/gestion-connaissance.svg',
    accent: '#c86b49',
    tags: ['TypeScript', 'API', 'Frontend'],
    categories: ['fullstack'],
    repo: 'https://github.com/BABABODINabile',
    year: '2026',
    fr: {
      title: 'Gestion de Connaissance',
      description:
        'Système de gestion de connaissance : organiser, rechercher et retrouver l’information de manière structurée et efficace.',
      stack: 'TypeScript · API · Frontend',
      highlights: ['Organisation structurée', 'Recherche efficace', 'Interface type-safe'],
    },
    en: {
      title: 'Knowledge Management',
      description:
        'Knowledge management system: organize, search and retrieve information in a structured and efficient way.',
      stack: 'TypeScript · API · Frontend',
      highlights: ['Structured organization', 'Efficient search', 'Type-safe interface'],
    },
  },
  {
    slug: 'memoire',
    image: '/images/projects/memoire.svg',
    accent: '#c86b49',
    tags: ['HTML', 'TypeScript', 'API'],
    categories: ['api'],
    repo: 'https://github.com/BABABODINabile',
    year: '2026',
    fr: {
      title: 'Mémoire',
      description:
        "Projet académique complet : construire une application de bout en bout, de l'API au rendu côté client, avec une documentation soignée.",
      stack: 'HTML · TypeScript · API',
      highlights: ['Application de bout en bout', 'API + UI', 'Projet académique'],
    },
    en: {
      title: 'Mémoire',
      description:
        'Complete academic project: build an application end-to-end, from API to client-side rendering, with clean documentation.',
      stack: 'HTML · TypeScript · API',
      highlights: ['End-to-end application', 'API + UI', 'Academic project'],
    },
  },
];