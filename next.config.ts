import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');
const publicationFiles = ['./content/**/*'];
const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  // Keystatic discovers the Git-backed entries from the runtime filesystem.
  outputFileTracingIncludes: {
    '/\\[locale\\]': publicationFiles,
    '/\\[locale\\]/\\[\\.\\.\\.segments\\]': publicationFiles,
  },
};

export default withNextIntl(config);
