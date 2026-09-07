export interface TechIcon {
  /** Iconify icon set: 'simple-icons' for official brand logos, 'lucide' for concept fallbacks. */
  pack: 'simple-icons' | 'lucide';
  /** Icon name within the set. */
  name: string;
  /** Official brand hex color. Omitted for mono icons (rendered in currentColor). */
  color?: string;
  /** Mono flag for black/official-dark logos: render in currentColor instead of a fixed hex. */
  mono?: boolean;
}

export const techIcons: Record<string, TechIcon> = {
  // --- Skills: official brand logos ---
  react: { pack: 'simple-icons', name: 'react', color: '#61DAFB' },
  typescript: { pack: 'simple-icons', name: 'typescript', color: '#3178C6' },
  vite: { pack: 'simple-icons', name: 'vite', color: '#646CFF' },
  tailwind: { pack: 'simple-icons', name: 'tailwindcss', color: '#06B6D4' },
  shadcn: { pack: 'simple-icons', name: 'shadcnui', mono: true },
  html: { pack: 'simple-icons', name: 'html5', color: '#E34F26' },
  laravel: { pack: 'simple-icons', name: 'laravel', color: '#FF2D20' },
  nestjs: { pack: 'simple-icons', name: 'nestjs', color: '#E0234E' },
  nodejs: { pack: 'simple-icons', name: 'nodedotjs', color: '#5FA04E' },
  php: { pack: 'simple-icons', name: 'php', color: '#777BB4' },
  mysql: { pack: 'simple-icons', name: 'mysql', color: '#4479A1' },
  postgresql: { pack: 'simple-icons', name: 'postgresql', color: '#4169E1' },
  git: { pack: 'simple-icons', name: 'git', color: '#F05032' },
  github: { pack: 'simple-icons', name: 'github', mono: true },
  docker: { pack: 'simple-icons', name: 'docker', color: '#2496ED' },
  jira: { pack: 'simple-icons', name: 'jira', color: '#0052CC' },
  typeorm: { pack: 'simple-icons', name: 'typeorm', color: '#FE0803' },
  inertia: { pack: 'simple-icons', name: 'inertia', color: '#9553E9' },

  // --- Concepts without a brand logo: minimal lucide fallbacks ---
  api: { pack: 'lucide', name: 'plug' },
  jwt: { pack: 'lucide', name: 'lock' },
  sanctum: { pack: 'lucide', name: 'shield' },
  frontend: { pack: 'lucide', name: 'layout-panel-left' },
  spa: { pack: 'lucide', name: 'layout-panel-left' },
  rest: { pack: 'lucide', name: 'route' },
  cloud: { pack: 'lucide', name: 'cloud' },
  gitci: { pack: 'lucide', name: 'git-branch' },
  plyr: { pack: 'lucide', name: 'play' },
};

/**
 * Resolve an icon for a skill key or a project tag
 * (tags are matched case-insensitively, e.g. 'PostgreSQL' → 'postgresql').
 */
export function resolveTechIcon(key: string): TechIcon | undefined {
  return techIcons[key.toLowerCase()];
}

/**
 * Inline style for an icon: brand hex, or currentColor for mono/fallback icons
 * so they inherit the surrounding text color (accent, terracotta node, etc.).
 */
export function iconStyle(tech: TechIcon): string | undefined {
  if (tech.mono) return 'color: var(--color-text-secondary)';
  return tech.color ? `color: ${tech.color}` : undefined;
}