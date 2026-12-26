/**
 * Keyword anchors for internal links to each service page.
 *
 * Each anchor is the search phrase the page targets, so a link reading
 * "Google Ads expert in Nepal" tells Google what the linked page is about,
 * which a card titled "Google Ads" does not. The 2026-12-05 SEO report found
 * blog and technology pages outranking the service pages they should support.
 * These anchors, used in `KeywordLinks`, point that strength at the service
 * pages.
 */
export interface ServiceAnchor {
  anchor: string;
  note: string;
}

/**
 * Per-page overrides for `KeywordLinks`, keyed by the page's slug. The
 * digital marketing page is aimed at service businesses, so "Ecommerce SEO
 * expert in Nepal" reads wrong there; it links the SEO page with that page's
 * other target phrase instead.
 */
export const SERVICE_ANCHOR_OVERRIDES: Record<string, Record<string, ServiceAnchor>> = {
  // 2026-12-26: every link to ecommerce-marketing said "in Nepal", and the
  // site was not on Google's first two pages for the Kathmandu searches.
  'google-ads': {
    'ecommerce-marketing': {
      anchor: 'Ecommerce marketing expert in Kathmandu',
      note: 'Google, Meta and WhatsApp campaigns run together for online stores.',
    },
  },
  'seo-services': {
    'ecommerce-marketing': {
      anchor: 'E-commerce marketing expert in Kathmandu',
      note: 'Ads and WhatsApp campaigns that bring orders while SEO builds up.',
    },
  },
  'digital-marketing': {
    'seo-services': {
      anchor: 'SEO services in Kathmandu',
      note: 'Technical SEO, on-page SEO and content that bring enquiries and sales from Google.',
    },
  },
};

export const SERVICE_ANCHORS: Record<string, ServiceAnchor> = {
  'web-development': {
    anchor: 'Ecommerce website developer in Nepal',
    note: 'Online stores and React or Next.js websites built in Kathmandu.',
  },
  'website-developer-nepal': {
    anchor: 'Website developer in Nepal',
    note: 'Business websites on WordPress, React and Next.js, built in Kathmandu.',
  },
  'shopify-woocommerce-wordpress': {
    // 2026-12-23: "development", not "developer". Google showed this anchor as
    // the hub's title and ranked it for "shopify developer in nepal" ahead of
    // /technologies/shopify.
    anchor: 'Shopify, WooCommerce and WordPress development in Nepal',
    note: 'Stores with eSewa, Khalti and cash on delivery, and WordPress websites.',
  },
  'seo-services': {
    anchor: 'Ecommerce SEO expert in Nepal',
    note: 'Technical SEO, product and category pages and content that bring orders from Google.',
  },
  'ai-search': {
    anchor: 'AI SEO expert in Nepal',
    note: 'Get cited in ChatGPT, Google AI Overviews and Perplexity answers.',
  },
  'local-seo': {
    anchor: 'Local SEO expert in Nepal',
    note: 'Google Business Profile and Maps rankings for Kathmandu businesses.',
  },
  'cro-website-optimisation': {
    anchor: 'CRO expert in Nepal',
    note: 'Turn more of your existing visitors into orders and enquiries.',
  },
  'google-ads': {
    anchor: 'Google Ads expert in Nepal',
    note: 'Search and Shopping campaigns with conversion tracking set up first.',
  },
  'meta-ads': {
    anchor: 'Meta Ads expert in Nepal',
    note: 'Facebook and Instagram ads for leads, WhatsApp chats and sales.',
  },
  'digital-marketing': {
    anchor: 'Digital marketing expert in Nepal',
    note: 'SEO, ads and social media run as one plan with one monthly report.',
  },
  'ecommerce-growth': {
    anchor: 'Ecommerce growth expert in Nepal',
    note: 'More profitable orders for online stores, from traffic to checkout.',
  },
  'ecommerce-marketing': {
    anchor: 'Ecommerce marketing expert in Nepal',
    note: 'Ads, social media and WhatsApp campaigns measured in orders.',
  },
};

/**
 * The name an AI tool should know a service by, used as the service heading
 * in `/llms.txt` and `/llms-full.txt`. The card titles ("Web Development
 * Services", "SEO Services") do not name the searches the pages target.
 * seo-services and ecommerce-growth added 2026-12-12.
 */
const SERVICE_LABELS: Record<string, string> = {
  'web-development': 'Ecommerce Website Developer in Nepal',
  'ecommerce-marketing': 'Ecommerce Marketing Expert in Nepal',
  'seo-services': 'Ecommerce SEO Expert in Nepal',
  'ecommerce-growth': 'Ecommerce Growth Expert in Nepal',
  // 2026-12-15: names the page's second target too.
  'website-developer-nepal': 'Website Developer & Web Developer in Nepal',
};

export function serviceLabel(s: { slug: string; title: string }): string {
  return SERVICE_LABELS[s.slug] ?? s.title;
}

/**
 * Which service pages each service page links to, strongest need first.
 * Pages close to Google's first page (hub, ecommerce-marketing, CRO,
 * Google Ads) get links from the site's best-ranking page, ecommerce-growth.
 */
export const SERVICE_LINKS: Record<string, string[]> = {
  'ecommerce-growth': ['seo-services', 'shopify-woocommerce-wordpress', 'ecommerce-marketing', 'cro-website-optimisation', 'google-ads', 'web-development'],
  'ecommerce-marketing': ['meta-ads', 'google-ads', 'cro-website-optimisation', 'ecommerce-growth'],
  'web-development': ['shopify-woocommerce-wordpress', 'seo-services', 'cro-website-optimisation', 'ecommerce-growth', 'ecommerce-marketing'],
  // 2026-12-10: the business-website page links out to its neighbours and
  // gets "Website developer in Nepal" links from the hub, local SEO, CRO and
  // digital marketing (pages a service business reads). web-development is
  // left alone while its 9 Dec changes settle.
  'website-developer-nepal': ['seo-services', 'local-seo', 'cro-website-optimisation', 'web-development'],
  'shopify-woocommerce-wordpress': ['web-development', 'website-developer-nepal', 'ecommerce-growth', 'seo-services', 'cro-website-optimisation'],
  'seo-services': ['local-seo', 'ai-search', 'web-development', 'ecommerce-growth', 'ecommerce-marketing'],
  'ai-search': ['seo-services', 'local-seo', 'web-development'],
  'local-seo': ['website-developer-nepal', 'seo-services', 'ai-search', 'google-ads'],
  'cro-website-optimisation': ['web-development', 'website-developer-nepal', 'google-ads', 'meta-ads', 'ecommerce-growth'],
  // 2026-12-09: the two ad pages and digital-marketing now all send
  // "Ecommerce marketing expert in Nepal" to ecommerce-marketing, which had
  // only ecommerce-growth, meta-ads and one homepage link pointing at it.
  'google-ads': ['meta-ads', 'ecommerce-marketing', 'cro-website-optimisation', 'digital-marketing'],
  'meta-ads': ['ecommerce-marketing', 'google-ads', 'digital-marketing'],
  'digital-marketing': ['seo-services', 'google-ads', 'meta-ads', 'website-developer-nepal', 'ecommerce-marketing', 'local-seo'],
};

/**
 * Technology pages each service page also links to. /technologies/woocommerce
 * ranks ~8 for "woocommerce developer nepal" while the hub sits at ~33, so the
 * strongest service pages send that phrase to the technology page.
 * The hub links to all three with their "<platform> developer in Nepal"
 * phrases; its platform cards only use the bare names ("Shopify").
 */
export const SERVICE_TECH_LINKS: Record<string, string[]> = {
  'ecommerce-growth': ['shopify', 'woocommerce'],
  'web-development': ['woocommerce', 'shopify', 'wordpress'],
  'shopify-woocommerce-wordpress': ['shopify', 'woocommerce', 'wordpress'],
  'website-developer-nepal': ['wordpress', 'nextjs', 'react'],
};

/** Blog post → the service page it should send its strength to, first. */
export const POST_PRIMARY_SERVICE: Record<string, string> = {
  'digital-marketing-expert-nepal': 'digital-marketing',
  'ecommerce-website-development-nepal': 'web-development',
  'ecommerce-website-cost-nepal': 'web-development',
  'ecommerce-website-features-checklist-nepal': 'web-development',
  'hire-ecommerce-website-developer-nepal': 'web-development',
  'how-to-grow-ecommerce-in-nepal-2026': 'ecommerce-growth',
  // Ranks ~8.5 for "whatsapp marketing in nepal"; covers orders, eSewa,
  // Khalti and COD, so its strength goes to the store-marketing page.
  'whatsapp-marketing-automation-nepal': 'ecommerce-marketing',
  'ecommerce-seo-checklist-nepal': 'seo-services',
  'meta-ads-whatsapp-chats-nepal': 'meta-ads',
  'google-ads-vs-meta-ads-nepal': 'google-ads',
  'geo-vs-seo-how-to-get-your-website-cited-by-ai-search': 'ai-search',
  'best-ecommerce-marketing-for-small-businesses-2026': 'ecommerce-marketing',
  // 2026-12-12: the remaining ecommerce and SEO posts, so every post on these
  // topics links to the service page that owns its search.
  'ecommerce-website-developer-vs-agency-vs-freelancer-nepal': 'web-development',
  'shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal': 'web-development',
  'how-to-start-online-store-nepal': 'web-development',
  'daraz-vs-own-ecommerce-website-nepal': 'web-development',
  'esewa-khalti-payment-integration-guide': 'web-development',
  'what-does-an-ecommerce-growth-expert-do-nepal': 'ecommerce-growth',
  'how-to-grow-ecommerce-business': 'ecommerce-growth',
  'ecommerce-one-system': 'ecommerce-growth',
  'how-long-does-seo-take': 'seo-services',
  'technical-seo-foundations': 'seo-services',
  // 2026-12-18: the three posts about business websites and web apps (not
  // stores) had no service page, so /services/website-developer-nepal had no
  // in-article links at all. They now send their strength there.
  'hotel-website-direct-bookings-nepal': 'website-developer-nepal',
  'whatsapp-booking-site': 'website-developer-nepal',
  'restaurant-qr-ordering-system-nepal': 'website-developer-nepal',
};

/**
 * Posts whose service link uses a different phrase from the page's main
 * anchor, so the links into /services/web-development carry both
 * "developer" and "development" searches (2026-12-12). The callout adds
 * ", based in Kathmandu", so these stay "in Nepal".
 */
export const POST_ANCHOR_OVERRIDE: Record<string, string> = {
  'whatsapp-marketing-automation-nepal': 'E-commerce marketing expert in Nepal',
  // A restaurant ordering system is a web application, so this one carries
  // the page's second target, "web developer in Nepal".
  'restaurant-qr-ordering-system-nepal': 'Web developer in Nepal',
  'ecommerce-website-development-nepal': 'Ecommerce website development in Nepal',
  'how-to-start-online-store-nepal': 'Ecommerce website development in Nepal',
  'daraz-vs-own-ecommerce-website-nepal': 'Ecommerce website development in Nepal',
  'shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal': 'E-commerce website development in Nepal',
};

/**
 * Case study → the service page it proves. The Nano Store case study shares
 * the phrase "ecommerce SEO expert in Nepal" with /services/seo-services, so
 * it links there with that phrase to say which page should rank for it.
 */
export const PROJECT_PRIMARY_SERVICE: Record<string, string> = {
  'nano-store-ecommerce-seo': 'seo-services',
  'digital-store': 'web-development',
  // 2026-12-10: business websites and a web app, so they prove the
  // business-website page; web-development is ecommerce-only now.
  resthru: 'website-developer-nepal',
  'trip-zone': 'website-developer-nepal',
  starglobalvision: 'website-developer-nepal',
  drillthru: 'website-developer-nepal',
  'poms-penthouse': 'cro-website-optimisation',
};
