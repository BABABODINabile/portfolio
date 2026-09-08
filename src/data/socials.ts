import type { TechIcon } from './techIcons';

export interface Social {
  key: 'mail' | 'whatsapp' | 'telegram' | 'github' | 'linkedin' | 'facebook';
  href: string;
  /** Valeur affichée sous le label (email, pseudo, URL courte). */
  value: string;
  icon: TechIcon;
}

export const socials: Social[] = [
  {
    key: 'mail',
    href: 'mailto:bababodinabile@gmail.com',
    value: 'bababodinabile@gmail.com',
    icon: { pack: 'lucide', name: 'mail', color: '#EA4335' },
  },
  {
    key: 'whatsapp',
    href: 'https://wa.me/2290169939197',
    value: '+229 01 69 93 91 97',
    icon: { pack: 'simple-icons', name: 'whatsapp', color: '#25D366' },
  },
  {
    key: 'telegram',
    href: 'https://t.me/nabile0',
    value: '@nabile0',
    icon: { pack: 'simple-icons', name: 'telegram', color: '#26A5E4' },
  },
  {
    key: 'github',
    href: 'https://github.com/BABABODINabile',
    value: 'github.com/BABABODINabile',
    icon: { pack: 'simple-icons', name: 'github', mono: true },
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/nabile-bababodi-ab22402a2',
    value: 'linkedin.com/in/nabile-bababodi',
    icon: { pack: 'simple-icons', name: 'linkedin', color: '#0A66C2' },
  },
  {
    key: 'facebook',
    href: 'https://www.facebook.com/nabile.bababodi',
    value: 'facebook.com/nabile.bababodi',
    icon: { pack: 'simple-icons', name: 'facebook', color: '#1877F2' },
  },
];