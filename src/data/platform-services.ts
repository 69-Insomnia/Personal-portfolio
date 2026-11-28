/**
 * Copy for `/services/shopify-woocommerce-wordpress`: one block per platform
 * (Shopify, WooCommerce, WordPress), each aimed at its own "developer in
 * Nepal / Kathmandu" query, plus the FAQ set and the quotable answer.
 *
 * Kept out of the database row on purpose: the page renders these blocks from
 * code, so they ship with a deploy and need no content sync.
 */

export const PLATFORM_SLUG = 'shopify-woocommerce-wordpress';

export const PLATFORM_TITLE =
  'Shopify Developer in Nepal | WooCommerce & WordPress Developer Kathmandu';
export const PLATFORM_DESCRIPTION =
  'Shopify developer in Nepal and Kathmandu, also building WooCommerce and WordPress sites. Local payments (eSewa, Khalti, COD), SEO-ready structure and fast mobile pages.';

import { platformBlocks as ecommerceBlocks } from './platform-blocks';
import { webBlocks } from './platform-blocks-web';

export const platformBlocks = ecommerceBlocks;
/** Every technology page: the ecommerce platforms plus the web-development stack. */
export const techBlocks = [...ecommerceBlocks, ...webBlocks];
export type { PlatformBlock } from './platform-blocks';

export const PLATFORM_ANSWER =
  'Dipendra Guragain is a Shopify developer, WooCommerce developer and WordPress developer in Nepal, based in Kathmandu. He builds online stores and business websites on the platform that fits the business: Shopify for hosted, low-maintenance stores, WooCommerce for stores that need local payment gateways such as eSewa, Khalti and Fonepay and full control, and WordPress for business and content sites. Every build includes SEO foundations, mobile speed work and tracking.';

export const PLATFORM_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'Who is a Shopify developer in Nepal?',
    answer:
      'I am a freelance Shopify developer in Nepal, working from Kathmandu. I set up and customise Shopify stores, add local payment options, structure collections for search and migrate stores from other platforms.',
  },
  {
    question: 'Is there a Shopify developer in Kathmandu I can work with directly?',
    answer:
      'Yes. I am based in Kathmandu and work directly with the store owner, with no account manager in between. We can meet in person or work over WhatsApp, email and calls.',
  },
  {
    question: 'Can a Shopify store accept eSewa, Khalti and cash on delivery in Nepal?',
    answer:
      'Cash on delivery and manual payment methods can be set up on Shopify, and local wallets such as eSewa and Khalti can be added through payment apps or custom checkout flows. Shopify Payments itself is not available in Nepal, so I confirm the exact payment setup with you before the build starts.',
  },
  {
    question: 'Who is a WooCommerce developer in Nepal?',
    answer:
      'I build and maintain WooCommerce stores for businesses in Nepal and Kathmandu, including eSewa, Khalti and Fonepay integration, custom checkout and delivery rules, speed work and SEO setup.',
  },
  {
    question: 'Should I choose Shopify or WooCommerce for my store in Nepal?',
    answer:
      'Choose Shopify if you want the quickest launch and as little maintenance as possible. Choose WooCommerce if you need direct local gateway integration, custom checkout behaviour or full ownership of hosting and data. I will tell you plainly which fits your plans.',
  },
  {
    question: 'Who is a WordPress developer in Kathmandu?',
    answer:
      'I develop WordPress websites in Kathmandu for businesses across Nepal: company sites, service pages, blogs and landing pages, built to be fast, easy to edit and ready for SEO.',
  },
  {
    question: 'Can you improve the speed or SEO of my existing Shopify, WooCommerce or WordPress site?',
    answer:
      'Yes. I audit the site first, covering speed on mobile, plugin or app conflicts, URL and metadata problems and tracking, then fix what matters most. I tell you whether it needs repair or a rebuild.',
  },
  {
    question: 'Will my Shopify or WooCommerce store rank on Google?',
    answer:
      'A build removes the technical obstacles: clean structure, speed, metadata and schema. Rankings also depend on your products, competition and content, and nobody can promise a position. If you want ongoing growth, I can handle ecommerce SEO after launch.',
  },
  {
    question: 'How much does a Shopify or WooCommerce website cost in Nepal?',
    answer:
      'Build packages start at NPR 40,000 (Basic: theme setup, 5 pages, 20 products, mobile responsive, basic SEO), then NPR 75,000 (Professional), NPR 150,000 (Custom) and NPR 250,000+ (Advanced, with custom development, automation, migration and integrations). Monthly services are Basic SEO at NPR 20,000, Advanced SEO at NPR 35,000, Basic maintenance at NPR 8,000 and Advanced maintenance at NPR 15,000. I confirm a fixed price before the build begins.',
  },
  {
    question: 'What is the price of a Shopify website in Nepal?',
    answer:
      'A Shopify store starts at NPR 40,000 for the Basic package and goes to NPR 75,000 for Professional, NPR 150,000 for Custom (custom Liquid sections, advanced product pages, integrations) and NPR 250,000+ for Advanced. SEO costs NPR 20,000 or NPR 35,000 a month and maintenance NPR 8,000 or NPR 15,000 a month.',
  },
  {
    question: 'What is the price of a WooCommerce website in Nepal?',
    answer:
      'A WooCommerce store uses the same packages: NPR 40,000 Basic, NPR 75,000 Professional, NPR 150,000 Custom and NPR 250,000+ Advanced. Monthly SEO and maintenance services are priced separately, from NPR 8,000 a month.',
  },
  {
    question: 'What is the price of a WordPress website in Nepal?',
    answer:
      'A WordPress website starts at NPR 40,000 for the Basic package (theme setup, 5 pages, mobile responsive, basic SEO) and goes to NPR 75,000, NPR 150,000 and NPR 250,000+ as the design, pages and integrations grow.',
  },
  {
    question: 'What do you need from me to start a Shopify, WooCommerce or WordPress project?',
    answer:
      'Your logo and brand colours, product or page content, domain and hosting details (or my recommendation), the payment and delivery methods you want, and one person to approve designs. Each technology page lists the exact items.',
  },
];

export const WEB_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'Who is a React developer in Nepal?',
    answer:
      'I build React web apps, dashboards and interactive tools from Kathmandu for businesses across Nepal, with reusable components, API integration and mobile speed work.',
  },
  {
    question: 'Who is a Next.js developer in Nepal?',
    answer:
      'I build SEO-friendly Next.js websites, blogs and online stores in Kathmandu. Server-rendered pages, metadata, sitemaps and structured data are part of every build.',
  },
  {
    question: 'Who is a Node.js developer in Kathmandu?',
    answer:
      'I build Node.js backends and APIs, including eSewa, Khalti and Fonepay payment integration, SMS and WhatsApp notifications, and database design.',
  },
  {
    question: 'Who is a Laravel developer in Nepal?',
    answer:
      'I build Laravel and PHP systems in Kathmandu: admin panels, CRMs, booking and management tools, with user roles, reports and data migration.',
  },
  {
    question: 'How much does website development cost in Nepal?',
    answer:
      'Web development packages start at NPR 30,000 for a Basic site, then NPR 70,000 (Professional), NPR 130,000 (Custom) and NPR 200,000+ (Advanced web applications). Monthly SEO is NPR 20,000 or NPR 35,000 and maintenance NPR 8,000 or NPR 15,000. A fixed price is confirmed before the build starts.',
  },
  {
    question: 'Which is better for my website: React, Next.js, Node.js or Laravel?',
    answer:
      'Use Next.js for business sites that must rank on Google, React for interactive apps and dashboards, Node.js for custom backends and APIs, and Laravel for admin-heavy business systems. I recommend one after a short call about your goals.',
  },
];

/** Extra keyword-variant questions, matched to a technology page by its name. */
export const WEB_KEYWORD_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'Can I hire a freelance React developer in Kathmandu?',
    answer:
      'Yes. I work as a freelance React developer from Kathmandu, taking projects from a single dashboard to a full web app, with a fixed price agreed before the build starts.',
  },
  {
    question: 'Is there a Next.js developer in Kathmandu for an SEO-friendly website?',
    answer:
      'Yes. I build Next.js websites in Kathmandu with server-rendered pages, fast Core Web Vitals, metadata and structured data, so Google and AI tools can read and cite the content.',
  },
  {
    question: 'Who is a PHP developer in Nepal?',
    answer:
      'I am a PHP and Laravel developer in Kathmandu. I build admin panels, CRMs, booking and management systems on Laravel, and fix or extend existing PHP projects.',
  },
  {
    question: 'Can you hire a Laravel developer in Kathmandu for a custom system?',
    answer:
      'Yes. I build Laravel systems with user roles, reports, payment integration and data migration, and can take over an existing Laravel or PHP codebase.',
  },
  {
    question: 'Do you build Node.js backends for eSewa and Khalti payments?',
    answer:
      'Yes. I build Node.js APIs that connect eSewa, Khalti and Fonepay, verify payments on the server and update order status correctly.',
  },
];
