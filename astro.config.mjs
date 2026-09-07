// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://nabile-bababodi.dev',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap(),
    icon({
      include: {
        'simple-icons': [
          'react',
          'typescript',
          'vite',
          'tailwindcss',
          'shadcnui',
          'html5',
          'laravel',
          'nestjs',
          'nodedotjs',
          'php',
          'mysql',
          'postgresql',
          'git',
          'github',
          'docker',
          'jira',
          'typeorm',
          'inertia',
          'whatsapp',
          'telegram',
          'linkedin',
          'facebook',
        ],
        lucide: [
          'plug',
          'lock',
          'shield',
          'layout-panel-left',
          'route',
          'cloud',
          'git-branch',
          'play',
          'mail',
          'database',
        ],
      },
    }),
  ],
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  build: {
    format: 'directory',
  },
});
