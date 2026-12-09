import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['fr', 'en', 'es', 'de'],
  defaultLocale: 'fr',
  localePrefix: 'always'  // ← TRÈS IMPORTANT : force toujours /fr, /en, etc.
});