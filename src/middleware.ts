import { NextRequest, NextResponse } from 'next/server';

import {
  defaultLocale,
  isLocale,
  type Locale,
  localeCookieName,
  locales,
} from '@/i18n/config';

/** Picks the best supported locale from an Accept-Language header. */
const localeFromAcceptLanguage = (header: string | null): Locale | null => {
  if (!header) return null;

  const preferred = header
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));
      return {
        language: tag.trim().toLowerCase().split('-')[0],
        quality: q ? Number(q.trim().slice(2)) || 0 : 1,
      };
    })
    .filter(({ quality }) => quality > 0)
    .sort((a, b) => b.quality - a.quality);

  return preferred.map(({ language }) => language).find(isLocale) ?? null;
};

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (hasLocale) return NextResponse.next();

  const cookieLocale = request.cookies.get(localeCookieName)?.value;
  const locale: Locale = isLocale(cookieLocale)
    ? cookieLocale
    : localeFromAcceptLanguage(request.headers.get('accept-language')) ??
      defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  url.search = search;

  const response = NextResponse.redirect(url);
  // The target depends on cookie / Accept-Language, so it must not be cached.
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('Vary', 'Accept-Language, Cookie');
  return response;
}

export const config = {
  // Skip Next internals, API routes and any file with an extension
  // (CV PDFs, images, favicon, robots.txt, sitemap.xml...).
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
