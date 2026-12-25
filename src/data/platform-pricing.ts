/**
 * Published prices for the Shopify, WooCommerce and WordPress pages, supplied
 * by the site owner. One-off build packages plus monthly services, in NPR.
 *
 * The Shopify package wording is the owner's. The WooCommerce and WordPress
 * pages reuse the same tiers and prices, with the Shopify-only "Liquid"
 * reference replaced by neutral wording.
 */

export interface PricePackage {
  name: string;
  npr: number;
  /** `true` renders a "+" after the figure ("NPR 250,000+"). */
  open?: boolean;
  included: string;
}

export interface MonthlyService {
  name: string;
  npr: number;
}

/** `basicNpr`: stores (Shopify, WooCommerce) start at NPR 60,000, WordPress sites at NPR 40,000. */
const packages = (custom: string, basicNpr: number): PricePackage[] => [
  {
    name: 'Basic',
    npr: basicNpr,
    included: 'Theme setup, 5 pages, 20 products, mobile responsive, basic SEO',
  },
  {
    name: 'Professional',
    npr: 75000,
    included: 'Customized theme, 10–15 pages, 50 products, collections, analytics',
  },
  {
    name: 'Custom',
    npr: 150000,
    included: custom,
  },
  {
    name: 'Advanced',
    npr: 250000,
    open: true,
    included: 'Advanced functionality, custom development, automation, migration and integrations',
  },
];

export const PACKAGES_BY_PLATFORM: Record<string, PricePackage[]> = {
  shopify: packages('Custom Liquid sections, advanced product pages, integrations, custom design', 60000),
  woocommerce: packages('Custom theme sections, advanced product pages, integrations, custom design', 60000),
  wordpress: packages('Custom theme sections, advanced page layouts, integrations, custom design', 40000).map(
    (pack) =>
      pack.name === 'Basic'
        ? { ...pack, included: 'Theme setup, 5 pages, mobile responsive, contact form, basic SEO' }
        : pack.name === 'Professional'
          ? { ...pack, included: 'Customized theme, 10–15 pages, blog, service pages, analytics' }
          : pack,
  ),
};

/**
 * What each store package is called on /services/web-development, in package
 * order (Basic, Professional, Custom, Advanced). The price table and the
 * package boxes both use these names.
 */
export const STORE_TYPES = [
  'Starter online store',
  'Growing online store',
  'Custom-designed store',
  'Advanced store or custom build',
];

export const MONTHLY_SERVICES: MonthlyService[] = [
  { name: 'Basic SEO', npr: 15000 },
  { name: 'Advanced SEO', npr: 35000 },
  { name: 'Basic maintenance', npr: 8000 },
  { name: 'Advanced maintenance', npr: 15000 },
];

export const formatPrice = (npr: number, open?: boolean) =>
  `NPR ${npr.toLocaleString('en-US')}${open ? '+' : ''}`;

/** Short "about me" line used under the pricing on each platform page. */
export const ABOUT_SHORT =
  'Dipendra Guragain is a Shopify developer, WooCommerce developer and WordPress developer in Nepal, based in Kathmandu. He builds online stores and business websites on the platform that fits the business, and every build includes SEO foundations, mobile speed work and tracking.';

/** Short third-person blurb shown under the main call to action. */
export const PLATFORM_BLURB: Record<string, { place: string; sets: string }> = {
  shopify: {
    place: 'a Shopify developer in Nepal and Shopify website developer in Kathmandu',
    sets: 'eSewa, Khalti, cash on delivery and bank transfer, plus delivery rates, GA4 and Meta Pixel tracking and SEO-ready collections',
  },
  woocommerce: {
    place: 'a WooCommerce developer in Nepal and WooCommerce website developer in Kathmandu',
    sets: 'eSewa, Khalti, Fonepay, cash on delivery and bank transfer, plus delivery rules, GA4 and Meta Pixel tracking and SEO-ready categories',
  },
  wordpress: {
    place: 'a WordPress developer in Nepal and WordPress website developer in Kathmandu',
    sets: 'contact forms, WhatsApp buttons, GA4 and Meta Pixel tracking, speed fixes and SEO-ready pages',
  },
};

/**
 * Web-development packages. The owner set the two ends (NPR 40,000 basic,
 * NPR 200,000 advanced); the two middle tiers are interpolated.
 */
const webPackages = (): PricePackage[] => [
  {
    name: 'Basic',
    npr: 40000,
    included: 'Up to 5 pages, responsive design, contact form, basic SEO and launch',
  },
  {
    name: 'Professional',
    npr: 70000,
    included: '10–15 pages, custom design, blog or CMS, analytics and speed optimisation',
  },
  {
    name: 'Custom',
    npr: 130000,
    included: 'Custom features, user accounts, database, third-party integrations and payments',
  },
  {
    name: 'Advanced',
    npr: 200000,
    open: true,
    included: 'Full web application, custom backend, automation, migration and integrations',
  },
];

for (const id of ['react', 'nextjs', 'nodejs', 'laravel']) {
  PACKAGES_BY_PLATFORM[id] = webPackages();
}

Object.assign(PLATFORM_BLURB, {
  react: {
    place: 'a React developer in Kathmandu, Nepal',
    sets: 'reusable components, dashboards, API integrations and fast mobile layouts',
  },
  nextjs: {
    place: 'a Next.js developer in Kathmandu, Nepal',
    sets: 'server-rendered pages, SEO foundations, blogs, payments and Core Web Vitals tuning',
  },
  nodejs: {
    place: 'a Node.js developer in Kathmandu, Nepal',
    sets: 'APIs, databases, eSewa, Khalti and Fonepay payments, SMS and WhatsApp notifications',
  },
  laravel: {
    place: 'a Laravel and PHP developer in Kathmandu, Nepal',
    sets: 'admin panels, user roles, reports, data migration and payment integrations',
  },
});

export const WEB_ABOUT_SHORT =
  'Dipendra Guragain is a web developer in Nepal, based in Kathmandu. He builds business websites, web apps and online stores with React, Next.js, Node.js and Laravel, and every build includes SEO foundations, mobile speed work and tracking.';
