import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './i18n.config';

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always',
});

export const config = {
  // Match all pathnames except for
  // - /api routes
  // - /_next (Next.js internals)
  // - /_static (inside /public)
  // - /_vercel (Vercel internals)
  // - Static files (e.g. /favicon.ico, /sitemap.xml, robots.txt, etc.)
  matcher: ['/((?!api|_next|_static|_vercel|.*\\..*).*)'],
};
