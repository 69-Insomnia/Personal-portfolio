export interface PlatformBlock {
  id: string;
  /** Which service page lists this card. Defaults to the ecommerce platforms. */
  group?: 'ecommerce' | 'web';
  eyebrow: string;
  title: string;
  /** One line for the compact card. */
  summary: string;
  /** Three short points for the compact card. */
  highlights: string[];
  linkLabel: string;
  detail: {
    heading: string;
    paragraphs: string[];
    included: Array<{ title: string; text: string }>;
    steps: string[];
    bestFor: string;
    notFor: string;
    /** What the client needs to supply before the build can start. */
    requirements: string[];
  };
  /**
   * ISO date the technology page copy last changed. Drives the sitemap
   * `lastmod`, the page's `dateModified` and the visible "Last updated" line,
   * so all three report the same edit. Left unset when nobody has dated it.
   */
  updatedAt?: string;
  /** Longer line for `/llms.txt`, where the card summary is too short to stand alone. */
  llmSummary?: string;
  /** Short facts rendered as a definition list on the technology page. */
  facts?: Array<{ label: string; value: string }>;
  /**
   * A section on the technology page only (the hub renders just the card), for
   * the hiring-intent searches the platform overview does not answer.
   */
  /**
   * One self-contained answer (about 135–170 words) shown high on the page,
   * under a question heading: the passage shape AI answers quote.
   */
  explainer?: { heading: string; answer: string };
  /** A small comparison table, e.g. freelancer vs agency vs DIY. */
  comparison?: {
    heading: string;
    columns: string[];
    rows: Array<{ label: string; values: string[] }>;
  };
  hire?: {
    heading: string;
    intro: string;
    points: Array<{ heading: string; text: string }>;
    related: Array<{ label: string; href: string }>;
  };
}

export const platformBlocks: PlatformBlock[] = [
  {
    id: 'shopify',
    eyebrow: 'Shopify developer in Nepal',
    title: 'Shopify Store & Website Development',
    summary: 'A hosted store that is quick to launch and easy to run.',
    updatedAt: '2026-12-03',
    llmSummary:
      'Dipendra Guragain is a freelance Shopify developer in Nepal and Shopify website developer in Kathmandu. He handles Shopify store and website development, redesigns and migrations, checkout with cash on delivery, bank transfer and local wallets, SEO-ready collections, and GA4 and Meta Pixel tracking.',
    facts: [
      { label: 'Who', value: 'Dipendra Guragain, freelance Shopify developer and Shopify website developer' },
      { label: 'Based in', value: 'Kathmandu, Nepal. Works with stores anywhere in Nepal and remotely' },
      { label: 'Builds', value: 'New Shopify stores, redesigns, migrations and custom Liquid sections' },
      { label: 'Payments', value: 'Cash on delivery, bank transfer, and eSewa or Khalti through apps or a custom flow' },
      { label: 'Included', value: 'SEO-ready collections, metadata and schema, GA4 and Meta Pixel, app and speed review' },
    ],
    explainer: {
      heading: 'What does a Shopify developer in Nepal do?',
      answer:
        'A Shopify developer in Nepal builds and sets up online stores on Shopify for businesses that sell to Nepali customers. Dipendra Guragain is a freelance Shopify developer and Shopify website developer in Kathmandu. The work covers choosing or customising the theme, building mobile-first product and collection pages, and planning checkout around how people in Nepal pay: Shopify Payments is not offered in Nepal, so stores use cash on delivery, bank transfer, and eSewa or Khalti through apps or a custom flow. A Shopify website developer also sets up delivery zones and shipping rates, SEO-ready collections, metadata and schema, and GA4 and Meta Pixel tracking tested with a real order. New stores are built on a development store you review before launch, and existing stores can be migrated from WooCommerce or Instagram selling without losing the URLs that already rank. Packages start at NPR 40,000, with the price fixed before work begins.',
    },
    comparison: {
      heading: 'Freelance Shopify developer vs agency vs doing it yourself in Nepal',
      columns: ['Freelance Shopify developer', 'Agency', 'Do it yourself'],
      rows: [
        { label: 'Who you work with', values: ['The person who builds the store', 'An account manager, with the build passed to a team', 'Only you'] },
        { label: 'Price', values: ['Fixed before work starts, from NPR 40,000', 'Usually higher, to cover the team and overheads', 'Shopify plan and apps only'] },
        { label: 'Local payments', values: ['COD, bank transfer and eSewa or Khalti planned before design', 'Depends on the agency', 'You set up and test them yourself'] },
        { label: 'SEO and tracking', values: ['Collections, schema, GA4 and Meta Pixel included', 'Often sold as a separate service', 'Up to you'] },
        { label: 'After launch', values: ['Support window, monthly maintenance optional', 'Support contract', 'You fix issues yourself'] },
      ],
    },
    hire: {
      heading: 'Hire a Shopify developer in Nepal',
      intro:
        'Most Shopify stores in Nepal do not need an agency. They need one Shopify developer who knows the platform, plans checkout around local payments and stays reachable after launch. That is the work I do from Kathmandu, for brands across Nepal and for international stores working remotely.',
      points: [
        {
          heading: 'Shopify website development',
          text: 'A Shopify website is more than a theme with products added. As your Shopify website developer I plan the pages, menus and collections around what your customers search for, build mobile-first product and collection templates, and write the shipping, returns and contact pages Nepali buyers check before they order.',
        },
        {
          heading: 'Shopify store development and migration',
          text: 'New stores are built on a development store you review before launch. Existing stores can be redesigned or rebuilt, and products, customers and redirects can be moved from WooCommerce, another platform or Instagram and Facebook selling without losing the URLs that already rank.',
        },
        {
          heading: 'A Shopify freelancer, not an agency',
          text: 'As a freelance Shopify developer in Nepal I work with you directly: the person you brief is the person who builds the store. Scope and price are fixed before work starts, and after launch you get a short support window, with monthly maintenance if you want it.',
        },
        {
          heading: 'A Shopify ecommerce developer who also does growth',
          text: 'I also run ecommerce SEO, Google Ads and Meta Ads, so the store is built to be marketed from day one: GA4 and Meta Pixel events are tested with a real order, collections are structured for search, and product pages are written to convert on a phone.',
        },
      ],
      related: [
        { label: 'Shopify vs WooCommerce vs a custom store in Nepal', href: '/blog/shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal' },
        { label: 'Ecommerce developer vs agency vs freelancer in Nepal', href: '/blog/ecommerce-website-developer-vs-agency-vs-freelancer-nepal' },
        { label: 'Ecommerce SEO checklist for Nepal', href: '/blog/ecommerce-seo-checklist-nepal' },
        { label: 'Nano Store ecommerce SEO case study', href: '/work/nano-store-ecommerce-seo' },
      ],
    },
    highlights: [
      'Custom or tuned Shopify theme',
      'eSewa, Khalti and COD alongside cards',
      'Collections and products built for SEO',
    ],
    linkLabel: 'Hire a Shopify developer in Kathmandu',
    detail: {
      heading:
        'Freelance Shopify developer in Kathmandu, building Shopify stores and websites for brands across Nepal with local payments, SEO and tracking set up properly.',
      paragraphs: [
        'Shopify takes hosting, security, uptime and platform updates off your plate, which is why it suits first stores and small teams. You spend your time on products and orders, not on keeping software running.',
        'The catch in Nepal is payments. Shopify Payments is not offered here, so checkout needs to be planned around cash on delivery, bank transfer and the local wallet options available through apps or a custom flow. I settle that with you before design starts, so nothing surprises you at launch.',
        'I build the theme around your catalogue rather than dropping products into a template, then keep the app list short so the store stays fast and the monthly bill stays small.',
      ],
      included: [
        { title: 'Theme and storefront', text: 'A custom theme or a heavily tuned one, with mobile-first product and collection pages.' },
        { title: 'Payments and delivery', text: 'Cash on delivery, bank transfer and local wallet options, plus delivery zones and shipping rates.' },
        { title: 'Catalogue structure', text: 'Collections, tags, filters and product templates organised around how customers search.' },
        { title: 'SEO and tracking', text: 'Clean URLs, metadata, schema, plus Google Analytics and Meta Pixel set up properly.' },
        { title: 'App review', text: 'Only the apps that earn their place, so pages do not slow down.' },
        { title: 'Migration', text: 'Move products, customers and redirects from WooCommerce, another platform or Instagram selling.' },
      ],
      steps: [
        'Short call to understand the catalogue, customers and payment needs',
        'Fixed scope and price, agreed before any build work',
        'Design and theme build on a development store you can review',
        'Payments, delivery and tracking set up and test-ordered',
        'Launch, then a short support window for fixes',
      ],
      bestFor:
        'First stores, small teams, and owners who want to manage products and orders without a developer.',
      notFor:
        'Stores that need direct code-level integration with a local payment gateway; WooCommerce fits that better.',
      requirements: [
        'Logo, brand colours and any existing design preferences',
        'Product list with names, prices, photos and descriptions (a spreadsheet is fine)',
        'Business details for policies: delivery areas, returns and contact information',
        'Payment plan: cash on delivery, bank transfer or a wallet, plus your delivery partner',
        'A Shopify plan on your own account, so you own the store from day one',
        'One person who can approve designs and answer questions quickly',
      ],
    },
  },
  {
    id: 'woocommerce',
    eyebrow: 'WooCommerce developer in Nepal',
    title: 'WooCommerce Store & Website Development',
    summary: 'A store you fully own, shaped around local checkout.',
    updatedAt: '2026-12-03',
    llmSummary:
      'Dipendra Guragain is a freelance WooCommerce developer in Nepal and WooCommerce website developer in Kathmandu. He builds WooCommerce stores with eSewa, Khalti and Fonepay connected directly, custom checkout and delivery rules, hosting and speed work, security and backups, and SEO-ready categories.',
    facts: [
      { label: 'Who', value: 'Dipendra Guragain, freelance WooCommerce developer and WooCommerce website developer' },
      { label: 'Based in', value: 'Kathmandu, Nepal. Works with stores anywhere in Nepal and remotely' },
      { label: 'Builds', value: 'New WooCommerce stores, redesigns, migrations and custom checkout logic' },
      { label: 'Payments', value: 'eSewa, Khalti and Fonepay connected directly, plus bank transfer and cash on delivery' },
      { label: 'Included', value: 'Hosting and caching, plugin audit, security and backups, SEO-ready categories, GA4 and Meta Pixel' },
    ],
    explainer: {
      heading: 'What does a WooCommerce developer in Nepal do?',
      answer:
        'A WooCommerce developer in Nepal builds online stores on WordPress with the WooCommerce plugin, for businesses that want full control over checkout, hosting and data. Dipendra Guragain is a freelance WooCommerce developer and WooCommerce website developer in Kathmandu. The main reason Nepali stores choose WooCommerce is payments: eSewa, Khalti and Fonepay can be connected directly and tested end to end with real orders, alongside bank transfer and cash on delivery. A WooCommerce website developer also writes the checkout rules a store actually needs, such as delivery by district, minimum orders, wholesale prices or deposit payments, and sets up fast hosting, security, backups and updates so plugins do not break the store. Every build includes SEO-ready categories and product pages and GA4 and Meta Pixel tracking. Packages start at NPR 40,000, with the scope and price fixed before work begins.',
    },
    comparison: {
      heading: 'WooCommerce vs Shopify for an online store in Nepal',
      columns: ['WooCommerce', 'Shopify'],
      rows: [
        { label: 'Local payments', values: ['eSewa, Khalti and Fonepay connected directly', 'Shopify Payments is not offered in Nepal; COD, bank transfer and wallets through apps or a custom flow'] },
        { label: 'Hosting', values: ['Your own hosting, chosen and tuned for speed', 'Hosted by Shopify, with security and uptime handled for you'] },
        { label: 'Checkout rules', values: ['Delivery by district, minimum orders, wholesale and deposit payments', 'Limited to what Shopify and its apps allow'] },
        { label: 'Maintenance', values: ['Plugin, WordPress and security updates needed', 'Platform updates handled by Shopify'] },
        { label: 'Best for', values: ['Stores that need local gateways and full control', 'First stores and small teams that want low maintenance'] },
        { label: 'Starting price', values: ['From NPR 40,000', 'From NPR 40,000'] },
      ],
    },
    hire: {
      heading: 'Hire a WooCommerce developer in Nepal',
      intro:
        'WooCommerce gives you more control than any other store platform, and more ways for things to go wrong: slow hosting, plugin conflicts and payment plugins that break after an update. A WooCommerce developer plans for those at the start. That is the work I do from Kathmandu, for stores across Nepal and for international brands working remotely.',
      points: [
        {
          heading: 'WooCommerce website development',
          text: 'As your WooCommerce website developer I plan the categories, product types and pages around how your customers search and buy, then build a theme that stays fast on mid-range phones. Variable products, bundles and bulk imports are set up so a large catalogue stays easy to manage.',
        },
        {
          heading: 'eSewa, Khalti and Fonepay integration',
          text: 'Local wallets are connected directly and tested end to end with real orders, alongside bank transfer and cash on delivery. Rules for delivery by district, minimum orders, wholesale prices or deposit payments are written to match how you actually sell.',
        },
        {
          heading: 'Hosting, speed and maintenance',
          text: 'A WooCommerce store is only as fast as its hosting and plugin list. I set it up on solid hosting with caching, image handling and only the plugins it needs, then keep it updated, backed up and secure on a monthly plan if you want one person to call.',
        },
        {
          heading: 'A WooCommerce freelancer who also does growth',
          text: 'As a freelance WooCommerce developer in Nepal I work with you directly, with scope and price fixed before work starts. Because I also run ecommerce SEO, Google Ads and Meta Ads, categories are structured for search and GA4 and Meta Pixel events are tested with a real order before launch.',
        },
      ],
      related: [
        { label: 'eSewa and Khalti payment integration for websites in Nepal', href: '/blog/esewa-khalti-payment-integration-guide' },
        { label: 'Shopify vs WooCommerce vs a custom store in Nepal', href: '/blog/shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal' },
        { label: 'How to start an online store in Nepal', href: '/blog/how-to-start-online-store-nepal' },
        { label: 'Ecommerce developer vs agency vs freelancer in Nepal', href: '/blog/ecommerce-website-developer-vs-agency-vs-freelancer-nepal' },
      ],
    },
    highlights: [
      'Direct eSewa, Khalti and Fonepay setup',
      'Custom checkout, pricing and delivery rules',
      'Hosting, caching and speed tuning',
    ],
    linkLabel: 'Hire a WooCommerce developer in Kathmandu',
    detail: {
      heading:
        'Freelance WooCommerce developer in Kathmandu, handling WooCommerce store development for brands across Nepal with eSewa, Khalti and Fonepay checkout, fast hosting and SEO set up properly.',
      paragraphs: [
        'WooCommerce is a plugin that turns a WordPress site into a store. You own the code, the data and the hosting, which gives the most freedom of any platform and is the main reason Nepali merchants pick it.',
        'That freedom matters most at checkout. Local gateways such as eSewa, Khalti and Fonepay can be connected directly, and rules for delivery by district, minimum orders, wholesale prices or deposit payments can be written to match how you actually sell.',
        'The trade-off is upkeep: hosting, backups, updates and plugin conflicts are your responsibility. I set the store up on solid hosting with caching and security in place, and can look after it afterwards if you want one person to call.',
      ],
      included: [
        { title: 'Gateway integration', text: 'eSewa, Khalti, Fonepay, bank transfer and cash on delivery connected and tested end to end.' },
        { title: 'Custom checkout logic', text: 'Delivery by district, order minimums, wholesale or tiered pricing, and deposit or partial payments.' },
        { title: 'Product setup', text: 'Variable products, bundles, bulk import and category structure that suits large catalogues.' },
        { title: 'Hosting and speed', text: 'Server choice, caching, image handling and database cleanup for mid-range phones.' },
        { title: 'Plugin audit', text: 'Remove overlapping plugins, fix conflicts and keep only what the store needs.' },
        { title: 'Security and backups', text: 'Updates, firewall, scheduled backups and a restore you have actually tested.' },
      ],
      steps: [
        'Review how you sell today: payments, delivery, pricing rules',
        'Choose hosting and plan the plugin stack',
        'Build and style the store on a staging copy',
        'Connect gateways and run test orders with each method',
        'Go live, hand over admin training and set up backups',
      ],
      bestFor:
        'Stores that need local gateways, custom pricing or delivery rules, or full control over hosting and data.',
      notFor: 'Owners who want zero maintenance; a hosted Shopify store removes most of that work.',
      requirements: [
        'Logo, brand colours and any existing design preferences',
        'Product list with names, prices, photos and descriptions (a spreadsheet is fine)',
        'Domain name and hosting, or approval for me to recommend and set them up in your name',
        'Merchant accounts for the gateways you want (eSewa, Khalti, Fonepay) and your delivery rules',
        'Admin access to the current site, if this is a migration',
        'One person who can approve designs and answer questions quickly',
      ],
    },
  },
  {
    id: 'wordpress',
    eyebrow: 'WordPress developer in Nepal',
    title: 'WordPress Website Design & Development',
    summary: 'Business and content sites your team can edit themselves.',
    updatedAt: '2026-12-03',
    llmSummary:
      'Dipendra Guragain is a freelance WordPress developer in Nepal and WordPress website developer in Kathmandu. He designs and builds fast WordPress websites for businesses, clinics, schools and publishers, with custom themes staff can edit, service and location pages, blogs, lead forms, Core Web Vitals fixes and redesigns that keep existing rankings.',
    facts: [
      { label: 'Who', value: 'Dipendra Guragain, freelance WordPress developer and WordPress website developer' },
      { label: 'Based in', value: 'Kathmandu, Nepal. Works with businesses anywhere in Nepal and remotely' },
      { label: 'Builds', value: 'Business websites, service and landing pages, blogs, redesigns and migrations' },
      { label: 'Editing', value: 'Custom theme with sections your team can edit without breaking the layout' },
      { label: 'Included', value: 'SEO-ready page structure and schema, contact forms, WhatsApp buttons, GA4 and Meta Pixel, speed work' },
    ],
    explainer: {
      heading: 'What does a WordPress developer in Nepal do?',
      answer:
        'A WordPress developer in Nepal designs and builds business websites on WordPress that the business can update itself, without calling a developer for every change. Dipendra Guragain is a freelance WordPress developer and WordPress website developer in Kathmandu, working with companies, clinics, schools, agencies and publishers across Nepal. The work covers a custom theme with sections your team can edit without breaking the layout, service, about, location and landing pages planned around real searches, a blog, and contact forms and WhatsApp buttons with tracking that reports real enquiries. Many WordPress sites in Nepal are slow because of a heavy theme and a long plugin list, so a WordPress website developer keeps the build lean and fixes Core Web Vitals on mobile. Old sites can be redesigned while keeping their URLs and redirects, so existing Google rankings are not lost. Packages start at NPR 40,000, with the price fixed before work begins.',
    },
    comparison: {
      heading: 'Freelance WordPress developer vs agency vs doing it yourself in Nepal',
      columns: ['Freelance WordPress developer', 'Agency', 'Do it yourself'],
      rows: [
        { label: 'Who you work with', values: ['The person who builds the site', 'An account manager, with the build passed to a team', 'Only you'] },
        { label: 'Price', values: ['Fixed before work starts, from NPR 40,000', 'Usually higher, to cover the team and overheads', 'Hosting, theme and plugins only'] },
        { label: 'Speed', values: ['Lean theme, few plugins, Core Web Vitals checked on mobile', 'Depends on the agency', 'Often slowed by heavy themes and many plugins'] },
        { label: 'SEO and tracking', values: ['Headings, schema, service pages and tracking included', 'Often sold as a separate service', 'Up to you'] },
        { label: 'Editing', values: ['Sections your team can edit, plus a walkthrough', 'Varies; some builds need the agency for changes', 'You edit everything yourself'] },
      ],
    },
    hire: {
      heading: 'Hire a WordPress developer in Nepal',
      intro:
        'A WordPress site is easy to start and easy to slow down. A WordPress website developer keeps it lean, structured for search and simple for your team to edit, so it does not need rebuilding a year later. That is the work I do from Kathmandu, for businesses across Nepal and for international clients working remotely.',
      points: [
        {
          heading: 'WordPress website design and development',
          text: 'As your WordPress website developer in Nepal I design the site around your brand and the searches you want to appear for, then build it on a purpose-made theme or a trimmed builder setup, with optimised images and only the plugins that do a real job.',
        },
        {
          heading: 'Business, service and landing pages',
          text: 'Company sites, clinics, schools, agencies and publishers get service, about, location and landing pages planned around real searches, plus contact forms and WhatsApp buttons with conversion tracking that reports real enquiries.',
        },
        {
          heading: 'Speed fixes, redesigns and migration',
          text: 'Slow WordPress sites usually carry a heavy theme and a long plugin list. I fix Core Web Vitals on mobile, or rebuild an old site while keeping its URLs and redirects, so the rankings it already has are not lost.',
        },
        {
          heading: 'A WordPress freelancer, not an agency',
          text: 'As a freelance WordPress developer in Nepal I work with you directly, with scope and price fixed before work starts. Because I also do SEO, the site launches with proper headings, schema and tracking, and a short walkthrough so your team can edit it with confidence.',
        },
      ],
      related: [
        { label: 'Fix these technical SEO foundations first', href: '/blog/technical-seo-foundations' },
        { label: 'Hotel website and SEO in Nepal: more direct bookings', href: '/blog/hotel-website-direct-bookings-nepal' },
        { label: 'Web development services in Nepal', href: '/services/web-development' },
        { label: 'Local SEO services in Nepal', href: '/services/local-seo' },
      ],
    },
    highlights: [
      'Custom theme with editable sections',
      'Service pages, blog and landing pages',
      'Speed and Core Web Vitals fixes',
    ],
    linkLabel: 'Hire a WordPress developer in Kathmandu',
    detail: {
      heading:
        'Freelance WordPress developer in Kathmandu, building fast, SEO-ready WordPress websites for businesses across Nepal that your team can edit without a developer.',
      paragraphs: [
        'WordPress powers a large share of the web and remains the most practical choice when the site is about your business rather than a shopping cart: company sites, clinics, schools, agencies, publishers and lead-generation pages.',
        'Many WordPress sites in Nepal are slow because they carry a heavy theme and a long plugin list. I build lean: a purpose-made theme or a trimmed builder setup, optimised images, and only the plugins that do a real job.',
        'The site is structured for search from the first day, with proper heading order, service and location pages, and schema, so it is not rebuilt later to fix what should have been there at the start.',
      ],
      included: [
        { title: 'Custom theme', text: 'Designed around your brand with sections your team can edit without breaking the layout.' },
        { title: 'Page structure', text: 'Service, about, location and landing pages planned around the searches you want to appear for.' },
        { title: 'Blog and content', text: 'A clean blog setup with categories, internal linking and author details.' },
        { title: 'Forms and leads', text: 'Contact forms, WhatsApp buttons and conversion tracking that report real enquiries.' },
        { title: 'Speed work', text: 'Image handling, caching and script cleanup to pass Core Web Vitals on mobile.' },
        { title: 'Redesign and migration', text: 'Rebuild an old site while keeping URLs and redirects so existing rankings are not lost.' },
      ],
      steps: [
        'Map the pages and goals of the site with you',
        'Fixed scope and price, agreed before the build',
        'Design and build on a private staging site',
        'SEO, speed and tracking checks before launch',
        'Launch and a short walkthrough so your team can edit confidently',
      ],
      bestFor:
        'Businesses, clinics, schools and publishers that need a fast site staff can update themselves.',
      notFor:
        'Large product catalogues with complex checkout; WooCommerce or Shopify suit those better.',
      requirements: [
        'Logo, brand colours and any existing design preferences',
        'Page content: text, photos and team or service details (I can help shape the copy)',
        'Domain name and hosting, or approval for me to recommend and set them up in your name',
        'The searches or services you most want to be found for',
        'Admin access to the current site, if this is a redesign',
        'One person who can approve designs and answer questions quickly',
      ],
    },
  },
];
