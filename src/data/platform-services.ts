/**
 * Copy for `/services/shopify-woocommerce-wordpress`: one block per platform
 * (Shopify, WooCommerce, WordPress), each aimed at its own "developer in
 * Nepal / Kathmandu" query, plus the FAQ set and the quotable answer.
 *
 * Kept out of the database row on purpose: the page renders these blocks from
 * code, so they ship with a deploy and need no content sync.
 */

export const PLATFORM_SLUG = 'shopify-woocommerce-wordpress';

/*
 * History of this head:
 *
 * 2026-11-29: retargeted away from "Shopify Developer in Nepal | WooCommerce &
 * WordPress Developer Kathmandu" because those were the exact head terms of
 * /technologies/shopify, /woocommerce and /wordpress, so the hub competed with
 * all three. "Development" rather than "Developer" kept it off the exact
 * "<platform> Developer in Nepal" phrases; the hub targeted the three-platform
 * comparison intent and linked down to each technology page.
 *
 * 2026-12-07: the hub ranked ~8 with 44 impressions and 0 clicks in a week,
 * so the title and description lead with prices and local payments to earn
 * the click.
 *
 * 2026-12-30: the owner's brief puts the three head terms back on this URL —
 * "shopify developer in nepal", "woocommerce developer in nepal" and
 * "wordpress developer in nepal" all target /services/shopify-woocommerce-
 * wordpress now. The title keeps the price hook and switches "Development"
 * for "Developer", which contains "WordPress Developer in Nepal" intact; the
 * exact phrases for all three platforms live in the H1, the Service schema's
 * alternateName, the "In short" answer and PLATFORM_HUB_FAQS below, because
 * no 60-character title can hold three full "… Developer in Nepal" phrases.
 *
 * The trade-off is deliberate and worth watching: /technologies/shopify,
 * /woocommerce and /wordpress still publish those same three titles, so the
 * site now has two candidate URLs per query. Check Search Console after the
 * change — if the technology pages lose their impressions to the hub, the
 * retarget belongs on them instead of here.
 */
export const PLATFORM_TITLE =
  'Shopify, WooCommerce & WordPress Developer in Nepal: Prices';
export const PLATFORM_DESCRIPTION =
  'Shopify, WooCommerce and WordPress developer in Nepal: online stores from NPR 60,000 and WordPress sites from NPR 40,000, with eSewa, Khalti and COD set up.';

import { platformBlocks as ecommerceBlocks } from './platform-blocks';
import { webBlocks } from './platform-blocks-web';

export const platformBlocks = ecommerceBlocks;
/** Every technology page: the ecommerce platforms plus the web-development stack. */
export const techBlocks = [...ecommerceBlocks, ...webBlocks];
export type { PlatformBlock } from './platform-blocks';

/**
 * The quotable answer, written around the three queries this URL targets
 * (2026-12-30): each "<platform> developer in Nepal" phrase appears in full,
 * because this is the passage an answer engine lifts first.
 */
export const PLATFORM_ANSWER =
  'Dipendra Guragain is a Shopify developer in Nepal, a WooCommerce developer in Nepal and a WordPress developer in Nepal, working from Kathmandu. He builds on the platform that fits the business: Shopify for hosted, low-maintenance stores, WooCommerce for stores that need eSewa, Khalti and Fonepay connected directly and full control, and WordPress for business sites a team can edit. Every build includes SEO foundations, mobile speed work and tracking, so the site is readable by Google and by AI search from the day it launches. Online stores start from NPR 60,000 and WordPress websites from NPR 40,000, with the price fixed before work starts.';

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
    question: 'Who is a WordPress developer in Nepal?',
    answer:
      'Dipendra Guragain is a WordPress developer in Nepal, based in Kathmandu. He builds fast WordPress business websites from NPR 40,000, set up for SEO and easy editing, and WooCommerce stores with eSewa, Khalti and cash on delivery.',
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
      'Shopify and WooCommerce store packages start at NPR 60,000 and WordPress websites at NPR 40,000 (Basic: theme setup, 5 pages, mobile responsive, basic SEO), then NPR 75,000 (Professional), NPR 150,000 (Custom) and NPR 250,000+ (Advanced, with custom development, automation, migration and integrations). Monthly services are Basic SEO at NPR 15,000, Advanced SEO at NPR 35,000, Basic maintenance at NPR 8,000 and Advanced maintenance at NPR 15,000. I confirm a fixed price before the build begins.',
  },
  {
    question: 'What is the price of a Shopify website in Nepal?',
    answer:
      'A Shopify store starts at NPR 60,000 for the Basic package and goes to NPR 75,000 for Professional, NPR 150,000 for Custom (custom Liquid sections, advanced product pages, integrations) and NPR 250,000+ for Advanced. SEO costs NPR 15,000 or NPR 35,000 a month and maintenance NPR 8,000 or NPR 15,000 a month.',
  },
  {
    question: 'What is the price of a WooCommerce website in Nepal?',
    answer:
      'A WooCommerce store uses the same packages: NPR 60,000 Basic, NPR 75,000 Professional, NPR 150,000 Custom and NPR 250,000+ Advanced. Monthly SEO and maintenance services are priced separately, from NPR 8,000 a month.',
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

/**
 * The hub's own questions for the three head terms this URL targets
 * (2026-12-30). They are not copies of the technology pages' questions:
 * PLATFORM_FAQS' "Who is a <platform> developer in Nepal?" set stays filtered
 * out of the hub (see the merge in services/[slug]/page.tsx), and these three
 * are written from the angle only this page has — one developer who works on
 * all three platforms, and the price of each.
 */
export const PLATFORM_HUB_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'Is there a Shopify developer in Nepal who also builds WooCommerce and WordPress sites?',
    answer:
      'Yes. I am Dipendra Guragain, a Shopify developer in Nepal based in Kathmandu who also builds WooCommerce stores and WordPress websites, so the three platforms are compared, built and looked after by one person rather than three suppliers. I tell you plainly which fits how you sell: Shopify for a hosted store you barely maintain, WooCommerce when you need eSewa, Khalti or Fonepay connected directly, WordPress when a team has to edit the site itself. Shopify and WooCommerce stores start at NPR 60,000 and WordPress websites at NPR 40,000, fixed before the build begins.',
  },
  {
    question: 'Can I hire a WooCommerce developer in Nepal for eSewa, Khalti and Fonepay checkout?',
    answer:
      'Yes. As a WooCommerce developer in Nepal I connect eSewa, Khalti and Fonepay to the store directly rather than through a workaround, write the delivery, minimum-order and wholesale rules you actually sell by, and test every payment method with a real order before launch. If you would rather not manage hosting, updates and backups, a hosted Shopify store is the alternative — I build both and will say which one your plans deserve.',
  },
  {
    question: 'Who is the right WordPress developer in Nepal for a business website?',
    answer:
      'The right WordPress developer in Nepal for a business site builds lean: a custom theme your team can edit without breaking the layout, service and location pages planned around the searches you want to appear for, proper heading order and schema, and speed work for the mid-range phones most visitors in Nepal use. That is the work I do from Kathmandu, from NPR 40,000, and I redesign existing WordPress sites while keeping their URLs and redirects so the rankings they already have are not lost.',
  },
];

/**
 * Keyword-variant questions for the ecommerce technology pages only (the hub
 * does not render these), matched to a page by its name like `WEB_KEYWORD_FAQS`.
 * Keep the platform name in the question: it is what the filter matches on.
 */
export const PLATFORM_KEYWORD_FAQS: Array<{ question: string; answer: string }> = [
  {
    question: 'Who is a Shopify website developer in Nepal?',
    answer:
      'I am Dipendra Guragain, a Shopify website developer in Nepal. I plan, design and build complete Shopify websites and stores for Nepali businesses, with local payment and delivery setup, SEO-ready structure and fast mobile pages.',
  },
  {
    question: 'Is there a Shopify website developer in Kathmandu?',
    answer:
      'Yes. I am a Shopify website developer based in Kathmandu, building Shopify stores for businesses in the valley and across Nepal. You can meet in person or work remotely over WhatsApp and calls.',
  },
  {
    question: 'Is there a Shopify expert in Kathmandu?',
    answer:
      'Yes. I am a Shopify expert based in Kathmandu, covering store setup, theme customisation, apps, migrations, speed and SEO, so the advice and the build come from the same person.',
  },
  {
    question: 'Who is the best Shopify developer in Nepal?',
    answer:
      'The best choice is a developer who shows live Shopify stores they built, explains local payment options honestly, fixes the price in writing and stays reachable after launch. I work that way as a professional Shopify developer in Kathmandu, and you can review every store on a development site before it goes live.',
  },
  {
    question: 'Do you offer professional Shopify development in Nepal, or is it a Shopify development company?',
    answer:
      'I offer professional Shopify development as an individual specialist rather than a large company. You work directly with the person building your store, which means faster decisions and no account-manager layer, with the same scope, fixed price and support a Shopify development company would give.',
  },
  {
    question: 'Who is a Shopify expert in Nepal?',
    answer:
      'I am Dipendra Guragain, a Shopify expert and Shopify developer in Nepal, based in Kathmandu. I build and customise Shopify stores, plan checkout around cash on delivery, bank transfer and local wallets, structure collections for Google and AI search, and set up GA4 and Meta Pixel tracking that is tested with a real order.',
  },
  {
    question: 'Can I hire a freelance Shopify developer in Nepal?',
    answer:
      'Yes. I work as a Shopify freelancer in Nepal, so you deal with the person building your store rather than an account manager. Scope and price are fixed before work starts, builds start at NPR 60,000, and you review everything on a development store before launch.',
  },
  {
    question: 'What is the difference between a Shopify expert and a Shopify developer?',
    answer:
      'The terms overlap. A Shopify developer builds the store: theme code, Liquid sections, apps and integrations. A Shopify expert also advises on the decisions around it, such as which plan and apps to use, how to structure the catalogue and how the store will be found and marketed. I do both, so the advice and the build come from the same person.',
  },
  {
    question: 'What does Shopify website development include?',
    answer:
      'Theme setup or a custom theme, product and collection templates, navigation, policy and contact pages, payment and delivery setup, SEO basics (clean URLs, metadata and schema), GA4 and Meta Pixel tracking, and a test order before launch. Larger builds add custom Liquid sections, migrations and integrations.',
  },
  {
    question: 'Do you work with Shopify store owners outside Kathmandu?',
    answer:
      'Yes. I am based in Kathmandu and can work with store owners anywhere in Nepal, whether in Pokhara, Chitwan, Butwal or Biratnagar, over WhatsApp, calls and screen sharing. International brands can hire me remotely in the same way.',
  },
  {
    question: 'Who is a WooCommerce website developer in Nepal?',
    answer:
      'I am Dipendra Guragain, a WooCommerce website developer in Nepal. I plan, design and build complete WooCommerce websites and online stores for Nepali businesses, with eSewa, Khalti and Fonepay checkout, delivery rules, fast hosting and SEO-ready structure.',
  },
  {
    question: 'Is there a WooCommerce developer in Kathmandu?',
    answer:
      'Yes. I am a WooCommerce developer and website developer based in Kathmandu, working directly with store owners in the valley and across Nepal in person or over WhatsApp and calls.',
  },
  {
    question: 'Who is the best WooCommerce developer in Nepal?',
    answer:
      'Look for a developer who shows live WooCommerce stores, integrates local gateways directly rather than relying on workarounds, fixes the price in writing and keeps the store secure and updated after launch. I work that way, and you review everything on a staging site before it goes live.',
  },
  {
    question: 'Who is a WooCommerce expert in Nepal?',
    answer:
      'I am Dipendra Guragain, a WooCommerce expert and WooCommerce developer in Nepal, based in Kathmandu. I build and fix WooCommerce stores, connect eSewa, Khalti and Fonepay directly, write custom checkout and delivery rules, and set up hosting, caching, backups and tracking that is tested with a real order.',
  },
  {
    question: 'Can I hire a freelance WooCommerce developer in Nepal?',
    answer:
      'Yes. I work as a WooCommerce freelancer in Nepal, so you deal with the person building your store rather than an account manager. Scope and price are fixed before work starts, builds start at NPR 60,000, and you review everything on a staging copy before launch.',
  },
  {
    question: 'Can WooCommerce accept eSewa, Khalti and Fonepay in Nepal?',
    answer:
      'Yes. eSewa, Khalti and Fonepay can be connected to WooCommerce directly, through existing plugins or a custom plugin when the available ones are out of date, alongside bank transfer and cash on delivery. You need a merchant account with each provider, and I test every method with a real order before launch.',
  },
  {
    question: 'What does WooCommerce website development include?',
    answer:
      'Hosting setup or a review of your current hosting, a fast theme, product and category structure, eSewa, Khalti, Fonepay, bank transfer and cash on delivery, delivery rules, SEO basics (clean URLs, metadata and schema), GA4 and Meta Pixel tracking, security and backups, and a test order with each payment method before launch.',
  },
  {
    question: 'Who looks after hosting, updates and backups for a WooCommerce store?',
    answer:
      'WooCommerce is self-hosted, so that is your responsibility or that of someone you hire. I set up hosting, caching, security and scheduled backups at launch, and can keep the store updated and backed up on a monthly maintenance plan from NPR 8,000 a month.',
  },
  {
    question: 'Who is a WordPress expert in Nepal?',
    answer:
      'I am Dipendra Guragain, a WordPress expert and WordPress developer in Nepal, based in Kathmandu. I design and build fast WordPress websites for businesses, clinics, schools and publishers, with custom themes your team can edit, pages planned around real searches, and SEO, speed and tracking set up before launch.',
  },
  {
    question: 'Can I hire a freelance WordPress developer in Nepal?',
    answer:
      'Yes. I work as a WordPress freelancer in Nepal, so you deal with the person building your site rather than an account manager. Scope and price are fixed before work starts, websites start at NPR 40,000, and you review the site on a private staging copy before launch.',
  },
  {
    question: 'What does WordPress website development include?',
    answer:
      'A custom or trimmed theme with editable sections, service, about, location and landing pages, a blog, contact forms and WhatsApp buttons, SEO basics (heading structure, metadata and schema), GA4 and Meta Pixel tracking, speed work for mobile, and a short walkthrough so your team can edit the site.',
  },
  {
    question: 'Can you redesign my WordPress website without losing Google rankings?',
    answer:
      'Yes. I rebuild the site on a private staging copy, keep the URLs that already rank or redirect each old URL to its new page, and carry over titles and metadata, so the rankings the site already has are not lost to the redesign.',
  },
  {
    question: 'Is WordPress a good choice for a business website in Nepal?',
    answer:
      'Yes, when the site is about your business rather than a shopping cart: company sites, clinics, schools, agencies and publishers. Staff can update it themselves, and it ranks well when it is built lean. For a large catalogue with complex checkout, a dedicated store platform fits better.',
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
      'Web development packages start at NPR 40,000 for a Basic site, then NPR 70,000 (Professional), NPR 130,000 (Custom) and NPR 200,000+ (Advanced web applications). Monthly SEO is NPR 20,000 or NPR 35,000 and maintenance NPR 8,000 or NPR 15,000. A fixed price is confirmed before the build starts.',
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
