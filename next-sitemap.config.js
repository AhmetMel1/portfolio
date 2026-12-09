const siteUrl = (
  process.env.SITE_URL || 'https://www.ahmetmelihtemiz.com'
).replace(/\/$/, '');

const locales = ['en', 'tr'];
const defaultLocale = 'en';

/** Every localized page lists all language versions plus x-default. */
const alternateRefs = [
  ...locales.map((locale) => ({
    href: `${siteUrl}/${locale}`,
    hreflang: locale,
    hrefIsAbsolute: true,
  })),
  {
    href: `${siteUrl}/${defaultLocale}`,
    hreflang: 'x-default',
    hrefIsAbsolute: true,
  },
];

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
  },
  transform: async (config, path) => ({
    loc: path,
    changefreq: config.changefreq,
    priority: config.priority,
    lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    alternateRefs: locales.some((locale) => path === `/${locale}`)
      ? alternateRefs
      : [],
  }),
};
