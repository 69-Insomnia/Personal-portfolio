import type { BlogPost, Project, Service } from '@/types';

/**
 * The site's internal link graph, written down in one place.
 *
 * Every page had a "related" block of exactly one kind: services linked to
 * other services, projects to other projects, articles to other articles. The
 * site therefore had three separate loops and no edges between them, which is
 * the shape that leaves a crawler able to reach everything but unable to tell
 * what relates to what — a service page and the case study proving it was
 * built were two clicks apart with nothing pointing either way.
 *
 * The relationships are listed explicitly rather than computed from shared
 * categories. A rule like "same category means related" would have put
 * `poms-penthouse` next to a study-abroad consultancy because both are tagged
 * Web Development, which is true and useless. These are the pairs where one
 * page genuinely answers a question the other raises.
 *
 * Nothing here is invented: every link points at work that appears in
 * `src/data/projects.ts`, `src/data/blog.ts` and `src/data/services.ts`, and
 * each pairing is justified by what those files already say the project
 * involved. Where a service has no project that demonstrates it, the list is
 * empty and the block is not rendered — an empty "Related work" heading, or a
 * padded one, is worse than its absence.
 */
interface Relations {
  services: string[];
  projects: string[];
  posts: string[];
}

const EMPTY: Relations = { services: [], projects: [], posts: [] };

/**
 * Service → the work that proves it, and the writing that explains it.
 *
 * `drillthru` appears under `digital-marketing` and `google-ads` because its
 * recorded scope names Google Ads, Meta Ads and search; `trip-zone`'s names
 * technical SEO; `poms-penthouse`'s names none, so it is listed only under
 * `web-development`, where the build itself is the evidence.
 */
const SERVICE_RELATIONS: Record<string, Relations> = {
  'web-development': {
    ...EMPTY,
    // Digital Store first (2026-12-09): a full online store build with eSewa,
    // Khalti and COD checkout, the most direct proof for "ecommerce website
    // developer in Nepal". Nano Store is SEO work on a store, not a build.
    projects: ['digital-store', 'nano-store-ecommerce-seo', 'drillthru', 'trip-zone', 'starglobalvision', 'poms-penthouse', 'resthru'],
    posts: ['ecommerce-website-development-nepal', 'ecommerce-website-cost-nepal', 'hire-ecommerce-website-developer-nepal', 'ecommerce-website-features-checklist-nepal', 'shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal', 'esewa-khalti-payment-integration-guide', 'ecommerce-website-developer-vs-agency-vs-freelancer-nepal'],
  },
  // 2026-12-10: the business-website page. Its examples are the business
  // sites and the web app; the posts are about how those sites were built.
  'website-developer-nepal': {
    ...EMPTY,
    projects: ['trip-zone', 'starglobalvision', 'poms-penthouse', 'drillthru', 'resthru'],
    posts: ['whatsapp-booking-site', 'technical-seo-foundations', 'esewa-khalti-payment-integration-guide'],
  },
  'seo-services': {
    ...EMPTY,
    // Nano Store first: it is the pure SEO case study — product pages,
    // technical fixes and keyword mapping for an online store.
    projects: ['nano-store-ecommerce-seo', 'drillthru', 'trip-zone'],
    posts: ['ecommerce-seo-checklist-nepal', 'technical-seo-foundations', 'how-to-grow-ecommerce-in-nepal-2026'],
  },
  'ai-search': {
    ...EMPTY,
    // No project is presented as AI-search work, and claiming one would be.
    // The article is the honest lead here.
    posts: ['geo-vs-seo-how-to-get-your-website-cited-by-ai-search', 'technical-seo-foundations'],
  },
  'meta-ads': {
    ...EMPTY,
    posts: ['meta-ads-whatsapp-chats-nepal', 'how-meta-ads-work-2026', 'google-ads-vs-meta-ads-nepal'],
  },
  'google-ads': {
    ...EMPTY,
    projects: ['drillthru'],
    posts: ['google-ads-vs-meta-ads-nepal', 'ecommerce-one-system'],
  },
  'ecommerce-growth': {
    ...EMPTY,
    // The organic half of the funnel this service sells: an online store
    // grown through product and category SEO, with the figures to show it.
    projects: ['nano-store-ecommerce-seo'],
    // The step-by-step guide is the written version of this service's pitch,
    // and it links back here from its own closing section.
    posts: ['ecommerce-one-system', 'how-to-grow-ecommerce-in-nepal-2026', 'how-to-grow-ecommerce-business'],
  },
  'ecommerce-marketing': {
    ...EMPTY,
    projects: ['nano-store-ecommerce-seo'],
    // The WhatsApp guide ranks ~8.5 for "whatsapp marketing in nepal", so this
    // page links to it rather than adding a WhatsApp section that would
    // compete with it (2026-12-09).
    posts: ['best-ecommerce-marketing-for-small-businesses-2026', 'whatsapp-marketing-automation-nepal', 'meta-ads-whatsapp-chats-nepal', 'how-meta-ads-work-2026'],
  },
  'digital-marketing': {
    ...EMPTY,
    projects: ['drillthru'],
    // The hiring guide argues for this service directly and links into it from
    // its own closing section, so the edge runs both ways.
    posts: ['ecommerce-one-system', 'digital-marketing-expert-nepal'],
  },
};

/**
 * Project → the service it demonstrates and the article it illustrates.
 *
 * This is the direction that was missing entirely. A case study is the only
 * page on the site with first-hand evidence on it, and it was linking to other
 * case studies instead of to the service it exists to support.
 */
const PROJECT_RELATIONS: Record<string, Relations> = {
  // A full store build: the process guide uses it as its worked example.
  'digital-store': {
    ...EMPTY,
    services: ['web-development', 'shopify-woocommerce-wordpress'],
    posts: ['ecommerce-website-development-nepal', 'ecommerce-website-features-checklist-nepal', 'esewa-khalti-payment-integration-guide'],
  },
  'nano-store-ecommerce-seo': {
    ...EMPTY,
    services: ['seo-services', 'ecommerce-growth'],
    // The article sets out the technical checks this case study performed;
    // the growth guide is the same work written as advice a reader can act on,
    // and it asks readers to demand proof of real Nepali ecommerce work —
    // this page is that proof.
    posts: ['technical-seo-foundations', 'how-to-grow-ecommerce-in-nepal-2026'],
  },
  drillthru: {
    ...EMPTY,
    services: ['website-developer-nepal', 'seo-services', 'digital-marketing', 'google-ads'],
    posts: ['technical-seo-foundations'],
  },
  'trip-zone': {
    ...EMPTY,
    services: ['website-developer-nepal', 'seo-services'],
    posts: ['technical-seo-foundations'],
  },
  starglobalvision: {
    ...EMPTY,
    services: ['website-developer-nepal'],
    posts: ['technical-seo-foundations'],
  },
  'poms-penthouse': {
    ...EMPTY,
    services: ['website-developer-nepal'],
    // The article is about this build specifically.
    posts: ['whatsapp-booking-site'],
  },
  resthru: {
    ...EMPTY,
    // A full-stack build, so the build service is the edge; no article on the
    // site covers restaurant systems, so there is no honest post to pair.
    services: ['website-developer-nepal'],
  },
};

/**
 * Article → the service it argues for and the project it came out of.
 *
 * `whatsapp-booking-site` and `poms-penthouse` are the same piece of work seen
 * from two sides, and linking them is the clearest single edge on the site.
 */
const POST_RELATIONS: Record<string, Relations> = {
  // The process guide (2026-12-09). Digital Store is the build it walks
  // through as its worked example.
  'ecommerce-website-development-nepal': {
    ...EMPTY,
    services: ['web-development', 'shopify-woocommerce-wordpress'],
    projects: ['digital-store', 'nano-store-ecommerce-seo'],
  },
  // The three "ecommerce website developer in Nepal" articles (2026-12-05).
  'ecommerce-website-cost-nepal': {
    ...EMPTY,
    services: ['web-development', 'shopify-woocommerce-wordpress'],
    projects: ['nano-store-ecommerce-seo', 'resthru'],
  },
  'ecommerce-website-features-checklist-nepal': {
    ...EMPTY,
    services: ['web-development', 'seo-services'],
    projects: ['nano-store-ecommerce-seo'],
  },
  'hire-ecommerce-website-developer-nepal': {
    ...EMPTY,
    services: ['web-development', 'shopify-woocommerce-wordpress'],
    projects: ['nano-store-ecommerce-seo', 'resthru'],
  },
  'how-to-grow-ecommerce-in-nepal-2026': {
    ...EMPTY,
    // The brief's own instruction: link from the article to the service page
    // and back again. The Nano case study is where these steps were applied
    // to a real store — the first-hand evidence the guide tells readers to
    // look for.
    services: ['ecommerce-growth', 'seo-services'],
    projects: ['nano-store-ecommerce-seo'],
  },
  'technical-seo-foundations': {
    ...EMPTY,
    services: ['seo-services', 'ai-search'],
    projects: ['drillthru'],
  },
  'whatsapp-booking-site': {
    ...EMPTY,
    services: ['web-development'],
    projects: ['poms-penthouse'],
  },
  'ecommerce-one-system': {
    ...EMPTY,
    services: ['ecommerce-growth', 'digital-marketing'],
    projects: [],
  },
  'digital-marketing-expert-nepal': {
    ...EMPTY,
    // The service this guide argues for first, then the two channels it tells
    // readers to ask about most. DrillThru is the case study the "My results"
    // section points at, so that edge is written into the prose itself.
    services: ['digital-marketing', 'seo-services', 'google-ads'],
    projects: ['drillthru'],
  },
};

/**
 * Resolves a list of slugs against whatever the caller is actually rendering.
 *
 * Taking the live lists as arguments rather than importing the static files is
 * deliberate: the same pages are served from Supabase when it has rows, and a
 * related block that silently vanished because it was matched against the
 * fallback data would be worse than no block at all.
 */
function pick<T extends { slug: string }>(items: T[], slugs: string[]): T[] {
  const bySlug = new Map(items.map((item) => [item.slug, item]));
  return slugs.flatMap((slug) => {
    const match = bySlug.get(slug);
    return match ? [match] : [];
  });
}

export function relatedToService(
  serviceSlug: string,
  all: { projects: Project[]; posts: BlogPost[] },
): { projects: Project[]; posts: BlogPost[] } {
  const relations = SERVICE_RELATIONS[serviceSlug] ?? EMPTY;
  return {
    projects: pick(all.projects, relations.projects),
    posts: pick(all.posts, relations.posts),
  };
}

export function relatedToProject(
  projectSlug: string,
  all: { services: Service[]; posts: BlogPost[] },
): { services: Service[]; posts: BlogPost[] } {
  const relations = PROJECT_RELATIONS[projectSlug] ?? EMPTY;
  return {
    services: pick(all.services, relations.services),
    posts: pick(all.posts, relations.posts),
  };
}

export function relatedToPost(
  postSlug: string,
  all: { services: Service[]; projects: Project[] },
): { services: Service[]; projects: Project[] } {
  const relations = POST_RELATIONS[postSlug] ?? EMPTY;
  return {
    services: pick(all.services, relations.services),
    projects: pick(all.projects, relations.projects),
  };
}
