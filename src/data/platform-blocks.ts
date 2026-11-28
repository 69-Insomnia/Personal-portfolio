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
}

export const platformBlocks: PlatformBlock[] = [
  {
    id: 'shopify',
    eyebrow: 'Shopify developer in Nepal',
    title: 'Shopify Store Development',
    summary: 'A hosted store that is quick to launch and easy to run.',
    highlights: [
      'Custom or tuned Shopify theme',
      'eSewa, Khalti and COD alongside cards',
      'Collections and products built for SEO',
    ],
    linkLabel: 'Hire a Shopify developer in Kathmandu',
    detail: {
      heading: 'Shopify developer in Nepal and Kathmandu',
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
    title: 'WooCommerce Development',
    summary: 'A store you fully own, shaped around local checkout.',
    highlights: [
      'Direct eSewa, Khalti and Fonepay setup',
      'Custom checkout, pricing and delivery rules',
      'Hosting, caching and speed tuning',
    ],
    linkLabel: 'Hire a WooCommerce developer in Kathmandu',
    detail: {
      heading: 'WooCommerce developer in Nepal and Kathmandu',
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
    title: 'WordPress Development',
    summary: 'Business and content sites your team can edit themselves.',
    highlights: [
      'Custom theme with editable sections',
      'Service pages, blog and landing pages',
      'Speed and Core Web Vitals fixes',
    ],
    linkLabel: 'Hire a WordPress developer in Kathmandu',
    detail: {
      heading: 'WordPress developer in Nepal and Kathmandu',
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
