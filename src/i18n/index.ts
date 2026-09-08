import fr from '../i18n/fr.json';
import en from '../i18n/en.json';

export const locales = ['fr', 'en'] as const;
export type Lang = (typeof locales)[number];

export const dictionaries = {
  fr,
  en,
} as const;

export type Dictionary = (typeof dictionaries)['fr'];

export function getI18n(lang: Lang): Dictionary {
  return dictionaries[lang];
}