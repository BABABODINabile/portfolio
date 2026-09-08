export interface TimelineItem {
  type: 'experience' | 'education';
  period: { fr: string; en: string };
  title: { fr: string; en: string };
  org: { fr: string; en: string };
  description: { fr: string; en: string };
}

export const timeline: TimelineItem[] = [
  {
    type: 'experience',
    period: { fr: '2025 — Présent', en: '2025 — Present' },
    title: { fr: 'Développeur Full-Stack', en: 'Full-Stack Developer' },
    org: { fr: 'Projets personnels & académiques', en: 'Personal & academic projects' },
    description: {
      fr: 'Développement d’applications full-stack complètes : API REST sécurisées (Laravel, NestJS), interfaces React, bases de données PostgreSQL et MySQL.',
      en: 'Building complete full-stack applications: secure REST APIs (Laravel, NestJS), React interfaces, PostgreSQL and MySQL databases.',
    },
  },
  {
    type: 'experience',
    period: { fr: '2026', en: '2026' },
    title: { fr: 'Développement d’applications complètes', en: 'Full applications development' },
    org: { fr: 'FootballManager · Mushaf · Gestion des Dépenses', en: 'FootballManager · Mushaf · Expense Tracker' },
    description: {
      fr: 'Conception et mise en production de plateformes complètes : gestion de tournois, lecteur audio global en SPA, application de gestion financière.',
      en: 'Design and production of full platforms: tournament management, global SPA audio player, financial management application.',
    },
  },
  {
    type: 'education',
    period: { fr: '2024 — Présent', en: '2024 — Present' },
    title: { fr: 'Génie Logiciel', en: 'Software Engineering' },
    org: { fr: 'Cotonou, Bénin', en: 'Cotonou, Benin' },
    description: {
      fr: 'Formation en génie logiciel : architecture, modélisation, développement backend et frontend, méthodes agiles, tests unitaires.',
      en: 'Software engineering degree: architecture, modeling, backend and frontend development, agile methods, unit testing.',
    },
  },
  {
    type: 'experience',
    period: { fr: '2025', en: '2025' },
    title: { fr: 'Projets d’équipe & examens', en: 'Team projects & exams' },
    org: { fr: 'Génie Logiciel — Projet Groupe 5', en: 'Software Engineering — Group 5 Project' },
    description: {
      fr: 'Travail en équipe sur de vrais projets : API NestJS avec modules auth, users, rôles, transactions. Gestion via Git/GitHub, organisation Jira.',
      en: 'Teamwork on real projects: NestJS API with auth, users, roles, transactions modules. Managed via Git/GitHub, organized with Jira.',
    },
  },
];