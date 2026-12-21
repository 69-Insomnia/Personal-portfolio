/**
 * "Results" cards on service pages: real evidence only.
 *
 * Every figure here comes from a published case study (the `projects` table)
 * or from Google Search Console for this site. Services with no project that
 * demonstrates them (Google Ads, Meta Ads, ecommerce marketing and the
 * Shopify/WooCommerce/WordPress hub) have no entry. An invented result
 * would be worse than no card. Add an entry when a real project gives one.
 *
 * Sources (checked 2026-12-05):
 *  - Nano Store: projects.results — 15,000+ monthly organic visits, 1,000+
 *    ranking keywords.
 *  - This site: Search Console, /services/ecommerce-growth, query "ecommerce
 *    growth expert in nepal", average position 3.2 (6 Nov–3 Dec 2026).
 *  - This site, AI answers: Search Console "Generative AI features" report,
 *    31 Oct–6 Dec 2026: 727 impressions and 48 clicks site-wide, 513
 *    impressions for /services/ecommerce-growth (checked 2026-12-08).
 *  - Resthru, POM's Penthouse, Trip Zone, Star Global Vision: counts and
 *    features stated in each case study's text.
 */
export interface ProofItem {
  value: string;
  label: string;
  source: string;
  href: string;
}

const NANO_VISITS: ProofItem = {
  value: '15,000+',
  label: 'monthly organic visits for an online electronics store',
  source: 'Nano Store case study',
  href: '/work/nano-store-ecommerce-seo',
};
const NANO_KEYWORDS: ProofItem = {
  value: '1,000+',
  label: 'keywords ranking on Google for the same store',
  source: 'Nano Store case study',
  href: '/work/nano-store-ecommerce-seo',
};
const OWN_SITE: ProofItem = {
  value: 'Top 3',
  label: 'on Google for "ecommerce growth expert in Nepal" for this website',
  source: 'Google Search Console, Nov–Dec 2026',
  href: '/services/ecommerce-growth',
};
const OWN_AI_APPEARANCES: ProofItem = {
  value: '727',
  label: 'appearances in Google AI Overviews and AI Mode for this website, 513 of them for the ecommerce growth page',
  source: 'Google Search Console, 31 Oct–6 Dec 2026',
  href: '/services/ecommerce-growth',
};
const OWN_AI_CLICKS: ProofItem = {
  value: '48',
  label: 'visits from Google AI answers to this website in the same five weeks',
  source: 'Google Search Console, 31 Oct–6 Dec 2026',
  href: '/services/ecommerce-growth',
};
/** 2026-12-21: from /blog/meta-ads-whatsapp-chats-nepal (three October campaigns). */
const META_WHATSAPP: ProofItem = {
  value: '306',
  label: 'WhatsApp conversations from three Meta campaigns for US$22.62, about US$0.07 each',
  source: 'Meta Ads WhatsApp campaigns',
  href: '/blog/meta-ads-whatsapp-chats-nepal',
};
const RESTHRU: ProofItem = {
  value: 'QR to bill',
  label: 'restaurant system: QR ordering, kitchen display, POS, eSewa and Khalti, IRD billing',
  source: 'Resthru case study',
  href: '/work/resthru',
};
const TRIP_ZONE: ProofItem = {
  value: '9 tours',
  label: 'tour packages with pricing, filters, FAQ schema and WhatsApp planning',
  source: 'Trip Zone case study',
  href: '/work/trip-zone',
};
const STAR_GLOBAL: ProofItem = {
  value: '14 guides',
  label: 'destination pages for a Kathmandu consultancy, with business schema',
  source: 'Star Global Vision case study',
  href: '/work/starglobalvision',
};
const POMS_ONE_TAP: ProofItem = {
  value: '1 tap',
  label: 'WhatsApp booking from every apartment card, with no form or account',
  source: "POM's Penthouse case study",
  href: '/work/poms-penthouse',
};

export const SERVICE_PROOF: Record<string, ProofItem[]> = {
  'seo-services': [NANO_VISITS, NANO_KEYWORDS, OWN_SITE],
  'ecommerce-growth': [NANO_VISITS, NANO_KEYWORDS, OWN_SITE],
  'digital-marketing': [NANO_VISITS, NANO_KEYWORDS, OWN_SITE],
  'web-development': [RESTHRU, TRIP_ZONE, STAR_GLOBAL],
  'website-developer-nepal': [TRIP_ZONE, STAR_GLOBAL, POMS_ONE_TAP],
  'cro-website-optimisation': [POMS_ONE_TAP, TRIP_ZONE],
  'local-seo': [STAR_GLOBAL],
  'meta-ads': [META_WHATSAPP],
  'ai-search': [OWN_AI_APPEARANCES, OWN_AI_CLICKS, OWN_SITE],
};
