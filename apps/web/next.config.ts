import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  output: 'standalone',  // ← AJOUTER CETTE LIGNE
  experimental: {
    optimizePackageImports: ['@prisma/client'],
  },
};

export default withNextIntl(nextConfig);