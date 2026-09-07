export interface Skill {
  name: string;
  icon: string;
}

export interface SkillCategory {
  key: 'frontend' | 'backend' | 'tools';
  accent: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    key: 'frontend',
    accent: '#de9375',
    skills: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Shadcn/ui', icon: 'shadcn' },
      { name: 'HTML / CSS', icon: 'html' },
    ],
  },
  {
    key: 'backend',
    accent: '#c86b49',
    skills: [
      { name: 'Laravel', icon: 'laravel' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'PHP', icon: 'php' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
    ],
  },
  {
    key: 'tools',
    accent: '#a84e2c',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Docker', icon: 'docker' },
      { name: 'REST API', icon: 'api' },
      { name: 'JWT / Sanctum', icon: 'jwt' },
      { name: 'Jira', icon: 'jira' },
    ],
  },
];