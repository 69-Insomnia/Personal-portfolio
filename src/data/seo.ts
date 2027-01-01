import type { BlogPost, Project, SEOData, SeoMeta, Service } from '@/types';
import { profile } from '@/data/profile';
import { isoDate } from '@/utils/dates';

/**
 * Production origin for canonical tags, Open Graph URLs, the sitemap, robots.txt
 * and every JSON-LD `@id`.
 *
 * This used to be a hardcoded `https://example.com`, which shipped a canonical
 * pointing at a domain we do not own on every page — the single most damaging
 * value you can put in a canonical tag, because it tells Google the real copy
 * of each page lives somewhere else.
 *
 * The replacement was a localhost fallback plus a `console.warn`, which turned
 * out to be barely better. The warning only reaches someone reading a build
 * log, and the site went to production with every canonical, every `og:url`,
 * every JSON-LD `@id`, the whole of `sitemap.xml` and the `Sitemap:` line in
 * `robots.txt` pointing at `http://localhost:3000` — 18 occurrences on the home
 * page alone.
 *
 * So the origin is now resolved from whatever the environment can actually
 * tell us, and in production a total failure to resolve is a build error rather
 * than a quiet downgrade to a domain that does not exist. A build that fails is
 * recoverable in a minute; a site that tells Google its real pages live on
 * localhost is not.
 */

/**
 * Vercel sets both of these to a bare hostname, no protocol.
 *
 * `VERCEL_PROJECT_PRODUCTION_URL` is the stable production domain and is
 * present on preview and development deploys too, which is why it is tried
 * first: it makes a preview build canonicalise to production, so preview URLs
 * cannot be indexed as duplicates of the live pages.
 *
 * `VERCEL_URL` is that specific deployment's hostname, so it changes on every
 * push. It is only a last resort — a self-consistent origin beats a wrong one,
 * but a per-deploy origin in a sitemap is not something to opt into.
 */
const VERCEL_ORIGIN_VARS = ['VERCEL_PROJECT_PRODUCTION_URL', 'VERCEL_URL'] as const;
const PRODUCTION_ORIGIN = 'https://dipendraguragain.tech';

function vercelOrigin(): string | undefined {
  for (const name of VERCEL_ORIGIN_VARS) {
    const value = process.env[name]?.trim();
    if (!value) continue;
    // Tolerate a protocol being set on the variable even though Vercel omits it.
    return `https://${value.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }
  return undefined;
}

/**
 * Origins that are real on a developer's machine and meaningless anywhere else.
 *
 * This guard exists because the previous version of this function trusted
 * `NEXT_PUBLIC_SITE_URL` unconditionally, and the site then shipped with every
 * canonical, `og:url`, JSON-LD `@id`, the whole sitemap and the `Sitemap:` line
 * in robots.txt pointing at `http://localhost:3000` — including into `llms.txt`,
 * which the AI crawlers allowlisted in `robots.ts` read. The production build
 * guard below never fired, because the configured-value branch returned first.
 * A guard that only catches "nothing resolved" does not catch "resolved to
 * something that cannot be fetched."
 */
const LOOPBACK_ORIGIN =
  /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?$/i;

/**
 * Rejects anything that is not an absolute `http(s)://host` origin.
 *
 * A bare `dipendraguragain.tech` (no protocol) is the other way this value gets
 * set wrong, and it produces canonical tags like `dipendraguragain.tech/about`
 * — relative strings that resolve against the *current* page and are therefore
 * worse than no canonical at all.
 */
function isUsableOrigin(value: string): boolean {
  if (LOOPBACK_ORIGIN.test(value)) return false;
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}

function resolveSiteUrl(): string {
  /**
   * The browser cannot recover the production origin.
   *
   * Every variable that identifies it — Vercel's `VERCEL_PROJECT_PRODUCTION_URL`
   * and `VERCEL_URL` — is server-only and reads as `undefined` in the client
   * bundle. `NEXT_PUBLIC_SITE_URL` is the only one that survives, and if it
   * holds a rejected value we have nothing left to try.
   *
   * This matters more than it looks: this module is evaluated at module scope
   * during hydration, so an uncaught error here does not fail one component, it
   * fails the whole React tree and Next.js replaces the entire page with its
   * built-in global error screen. That is exactly what happened — the server
   * rendered perfect HTML and every real browser showed "This page couldn't
   * load", which no crawler could see because the HTML was never the problem.
   *
   * So the browser never throws. It falls back to whatever origin it is
   * actually on, which is at worst a preview URL and is always self-consistent.
   */
  const isBrowser = typeof window !== 'undefined';
  const isProduction = process.env.NODE_ENV === 'production';

  // An explicit value always wins: it is the only way to point the site at a
  // custom domain that is not the one the host thinks it is serving. In
  // production it has to be a usable absolute origin, otherwise it is skipped
  // in favour of the host's own variables rather than being trusted.
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '');
  if (configured) {
    if (isUsableOrigin(configured)) return configured;
    // In development a loopback value is correct and expected.
    if (!isProduction && LOOPBACK_ORIGIN.test(configured)) return configured;
  }

  const vercel = vercelOrigin();
  if (vercel) return vercel;

  /**
   * The build-failure guard applies only to a hosted build.
   *
   * `next build` loads `.env.local` in every environment, and a developer's
   * `.env.local` correctly holds `http://localhost:3000`. Failing the build on
   * that value would break local production builds to protect an artifact that
   * is never deployed. On Vercel the host's own variables have already resolved
   * above, so reaching here means the deploy genuinely cannot name itself —
   * which is the case worth failing loudly for.
   */
  if (isProduction && process.env.VERCEL) {
    const rejected =
      configured && !isUsableOrigin(configured)
        ? ` NEXT_PUBLIC_SITE_URL was set to "${configured}", which is not a ` +
          'usable public origin and has been ignored.'
        : '';

    throw new Error(
      '[seo] Cannot resolve the site origin.' +
        rejected +
        ' Set NEXT_PUBLIC_SITE_URL to the production origin (absolute, no ' +
        'trailing slash) in the deploy environment, and note that because it ' +
        'is a NEXT_PUBLIC_* variable it is inlined at build time — changing ' +
        'it requires a redeploy, not a restart. Canonical tags, og:url, ' +
        'sitemap.xml, robots.txt, llms.txt and every JSON-LD @id are built ' +
        'from it. See .env.example.',
    );
  }

  // A local production build has no Vercel host variables. Never let a
  // developer's localhost `.env.local` become a canonical, sitemap or schema
  // origin in that build; use this site's verified production domain instead.
  if (isProduction) return PRODUCTION_ORIGIN;

  if (isBrowser) return window.location.origin;

  return 'http://localhost:3000';
}

/**
 * The single source of truth for who this site is about.
 *
 * Every one of these was previously restated wherever it was needed — the name
 * in the layout, the title in the Person node, the location in three separate
 * places — which is how `sameAs` ended up describing an entity whose job title
 * disagreed with the one on the page. Reading them from one object means a
 * corrected title cannot leave four stale copies behind it.
 *
 * `role` is the entity's positioning line, and it is deliberately different
 * from `profile.title` (the navbar's tracked micro-type, which has to stay
 * short enough to sit under a name). This is the version that goes into a
 * heading, a `jobTitle` and a meta description.
 */
export const identity = {
  name: profile.name,
  /**
   * The entity's positioning line, and the reason it changed.
   *
    * The site had described ecommerce SEO work in its profile and page copy,
    * while `jobTitle` on the Person node described only web development. The
   * structured title now matches the site's demonstrated SEO and ecommerce
   * growth specialization, giving search engines and answer engines a more
   * consistent entity signal.
   *
   * It is deliberately different from `profile.title` (the navbar's tracked
   * micro-type, which has to stay short enough to sit under a name). This is
   * the version that goes into a heading, a `jobTitle` and a meta description.
   *
   * 2026-12-14: "Ecommerce Specialists in Kathmandu, Nepal" → the homepage's
   * target phrase, as the H1 words it. The navbar byline sits inside the
   * site-wide link to "/", so this line is the anchor text every page gives
   * the homepage; it was plural ("Specialists") and never said "expert".
   */
  role: 'Ecommerce Expert in Nepal & Kathmandu',
  /**
   * The second line under the name, in the navbar and the footer only.
   *
   * `role` stays the single value the Person node publishes as `jobTitle`, so
   * the schema carries one job title rather than two — and the mobile menu
   * keeps the one line, because a menu item has no room for a byline. The
   * navbar and the footer are where a visitor decides what this site is, and
   * the build work is half of that answer.
   *
   * Shorter than `role` on purpose: the brand column is sized by its longest
   * line, and this one has to sit inside it without pushing the centred nav.
   */
  roleSecondary: 'Web Developer in Kathmandu, Nepal',
  location: profile.location,
 email: profile.email,
 telephone: profile.whatsapp,
} as const;

export const site = {
  url: resolveSiteUrl(),
  name: identity.name,
  locale: 'en_US',
};

/**
 * The one-line summary under the name in `/llms.txt` and `/llms-full.txt` —
 * the first thing a language model reads about the entity.
 *
 * It used to be `profile.title` ("Ecommerce Growth Expert"), which named one
 * service and not the homepage's own search. This names every role the site
 * has a page for, in the words people search, with both spellings of
 * "ecommerce" once. `profile.title` stays as it is: it is the navbar's
 * micro-type and has to stay short.
 */
export const LLMS_TAGLINE =
  'Ecommerce (e-commerce) expert in Nepal, based in Kathmandu: ecommerce website developer, ecommerce growth expert, ecommerce marketing expert and ecommerce SEO expert for online stores.';

/**
 * The social profiles that identify this person elsewhere.
 *
 * Exported so `sameAs`, the contact page and the footer resolve to one list
 * rather than three filters over the same object that can disagree about
 * whether an empty string counts as a profile.
 */
export const socialProfiles: string[] = Object.values(profile.socialLinks).filter(
  (href): href is string => typeof href === 'string' && href.trim().length > 0,
);

/** 1200×630, served from `public/`. Absolute downstream via `metadataBase`. */
export const DEFAULT_OG_IMAGE = '/og-image.png';

/**
 * Titles lead with the query, not the name. A portfolio for someone who is not
 * yet a known entity gains nothing from brand-first titles, and the site's
 * focus is on generic-plus-place queries such as ecommerce SEO specialist
 * Kathmandu, Shopify SEO Nepal and Meta Ads Kathmandu.
 *
 * The `keywords` array that used to live on these objects is gone. Google has
 * ignored the keywords meta tag for years, so it was never a ranking lever —
 * it was a list of the terms the page was aiming at, published in the one place
 * a competitor can read them for free. `buildMetadata` no longer emits the tag;
 * these arrays had no reader left.
 */
export const defaultSEO: SEOData = {
  title: 'Ecommerce Growth Expert in Nepal | Shopify SEO, CRO & Google Ads Specialist',
  description:
    'Dipendra Guragain is an ecommerce growth specialist in Kathmandu, Nepal helping online stores rank on Google, increase conversion rate, and grow revenue with ecommerce SEO, Shopify SEO, WooCommerce SEO, CRO, and Google and Meta Ads.',
  canonical: site.url,
};

/**
 * The homepage.
 *
 * Title and description mirror the values `generateMetadata` enforces on this
 * route, so the admin panel's "static page SEO" preview shows what actually
 * ships rather than a different sentence the page then overrides. They are
 * still separate constants from `defaultSEO`: changing what the site says by
 * default should not silently rewrite the homepage, and the reverse.
 *
 * The homepage is re-targeted at "Ecommerce Specialist in Nepal" and
 * "Ecommerce Expert in Nepal" as the primary pair; `defaultSEO` keeps the
 * broader growth phrasing it uses as the site-wide fallback.
 */
export const homeSEO: SEOData = {
  title: 'Ecommerce Expert in Nepal | Ecommerce Specialist in Kathmandu',
  description:
    'Dipendra Guragain is an ecommerce specialist in Nepal and an ecommerce expert in Kathmandu helping online stores grow with SEO, Google Ads, Meta Ads and CRO.',
  /**
   * The full target list for this route — the ten primary expert/specialist
   * × Nepal/Kathmandu × growth combinations plus the secondary SEO/consultant
   * cluster. Emitted explicitly by `generateMetadata` (buildMetadata does not
   * emit `keywords`), and mirrored in the `seo_meta` row, which is the value
   * that actually ships when the database is reachable.
   */
  keywords: [
    'Ecommerce Expert & Growth',
    'E-commerce Expert in Nepal',
    'E-commerce Specialist in Kathmandu',
    'Ecommerce Expert in Nepal',
    'Ecommerce Expert in Kathmandu',
    'Ecommerce Growth Expert in Nepal',
    'Ecommerce Growth Expert in Kathmandu',
    'Ecommerce Specialist in Nepal',
    'Ecommerce Specialist in Kathmandu',
    'Ecommerce Growth Specialist in Nepal',
    'Ecommerce Growth Specialist in Kathmandu',
    'Ecommerce Consultant in Nepal',
    'Ecommerce Consultant in Kathmandu',
    'Ecommerce Business Consultant in Nepal',
    'Ecommerce Strategist in Kathmandu',
    'Ecommerce Management Expert in Nepal',
  ],
  canonical: `${site.url}/`,
};

/**
 * The `/about` page.
 *
 * Retargeted at "Ecommerce Expert in Nepal" — the query this page is meant to
 * rank for — with the city kept in both the title and the description because
 * the second half of the target pair is "ecommerce expert in Kathmandu". The
 * title leads with the query rather than the name for the same reason the rest
 * of the site does: a portfolio for an entity nobody has searched for yet gains
 * nothing from brand-first titles.
 *
 * The database row (`seo_meta`, `entity_type = 'page'`, `entity_slug =
 * 'about'`) overrides title and description, so both were updated together —
 * this object is the fallback for an unreachable database, not the live value.
 */
/*
 * Retargeted 2026-11-27 from "Ecommerce Expert in Nepal & Kathmandu": that
 * was the homepage's exact head term too, so the two pages competed for one
 * query. The homepage keeps it; /about now targets the name/bio intent people
 * actually use this page for.
 */
export const aboutSEO: SEOData = {
  title: 'About Dipendra Guragain | Ecommerce & SEO Specialist, Kathmandu',
  description:
    'Dipendra Guragain is an ecommerce and SEO specialist based in Kathmandu: his background, the stores he has grown, how he works, and what he is like to work with.',
  keywords: [
    'ecommerce expert in Nepal',
    'ecommerce expert in Kathmandu',
    'ecommerce growth specialist in Nepal',
    'ecommerce SEO Nepal',
    'Shopify expert Nepal',
    'Google Ads and Meta Ads for ecommerce Nepal',
  ],
  canonical: `${site.url}/about`,
};

export const workSEO: SEOData = {
  title: `Work | Ecommerce Growth Projects in Nepal | ${profile.name}`,
  description:
    'Selected ecommerce growth projects for Nepal businesses, covering SEO, Shopify optimisation, conversion strategy, paid media, and performance improvements.',
  keywords: ['ecommerce growth Nepal', 'Shopify SEO Nepal', 'ecommerce website Nepal'],
  canonical: `${site.url}/work`,
};

export const servicesSEO: SEOData = {
  title: 'SEO Services in Nepal | Ecommerce SEO, Shopify SEO & WooCommerce SEO',
  description:
    'SEO services in Nepal for ecommerce brands and online stores, including technical SEO, Shopify SEO, WooCommerce SEO, on-page optimisation, and conversion-focused growth strategy for Kathmandu and beyond.',
  keywords: [
    'SEO services Nepal',
    'ecommerce SEO services Nepal',
    'Shopify SEO Nepal',
    'WooCommerce SEO Nepal',
    'SEO specialist in Kathmandu',
    'Google Ads Nepal',
    'Meta Ads Nepal',
  ],
  canonical: `${site.url}/services`,
};

/**
 * The pricing page.
 *
 * The title leads with "Cost" rather than "Pricing" because that is the word
 * people type: "SEO cost in Nepal", "website cost Nepal", "SEO price Nepal".
 * "Pricing" is the vendor's word for the page and "cost" is the buyer's word
 * for the query, and this is one of the few places where the two are not
 * interchangeable.
 *
 * The page explains what each service includes and what affects a quote without
 * inventing prices where no verified public rate has been supplied.
 */
export const pricingSEO: SEOData = {
  title: 'SEO, Web Development & Ads Pricing in Nepal | Dipendra Guragain',
  description:
    'SEO, website and ecommerce costs in Nepal depend on project scope. See service inclusions, typical timelines and how to request a tailored quote.',
  keywords: [
    'SEO cost Nepal',
    'SEO price Nepal',
    'website cost Nepal',
    'web development cost Nepal',
    'digital marketing cost Nepal',
    'ecommerce website price Nepal',
    'Google Ads management cost Nepal',
    'SEO package price Kathmandu',
  ],
  canonical: `${site.url}/pricing`,
};

export const blogSEO: SEOData = {
  title: 'SEO & Ecommerce Insights in Nepal | Dipendra Guragain',
  description:
    'Writing on technical SEO, ecommerce, web development and paid campaigns, mostly worked up from real project problems and decisions made on builds across Nepal.',
  keywords: ['SEO blog Nepal', 'ecommerce tips', 'technical SEO'],
  canonical: `${site.url}/blog`,
};

export const contactSEO: SEOData = {
  title: 'Contact Dipendra Guragain | Ecommerce Growth Expert in Kathmandu, Nepal',
  description:
    'Book a strategy call with Dipendra Guragain for ecommerce SEO, Shopify optimisation, conversion rate optimisation, and Google and Meta Ads for stores in Kathmandu and Nepal.',
  keywords: ['hire ecommerce growth expert Nepal', 'ecommerce growth specialist Kathmandu', 'SEO consultant Nepal'],
  canonical: `${site.url}/contact`,
};

/**
 * Overlays the admin's `seo_meta` row onto a page's generated template.
 *
 * The templates below stay exactly as they are, and this is what lets them:
 * every field the admin has not touched resolves to the template's value, so
 * the two hundred-odd lines of reasoning in this file — why a project title
 * names its real category, why a service title strips its role suffix, why
 * dates lead rather than the name — keep applying to pages nobody has opened
 * in the panel.
 *
 * `??` rather than `||` throughout, because `getSeo` normalises blank strings
 * to `undefined` (see `mapSeoMeta`). That means an empty field in the admin is
 * indistinguishable from an untouched one, which is the intended behaviour:
 * an empty `<title>` is never what anyone wants, so there is no case where
 * "explicitly blank" needs to mean something different from "not set".
 *
 * **Canonical is the one override that moves `og:url` too.** That is correct
 * rather than a side effect: the Open Graph spec defines `og:url` as the
 * canonical URL of the object, and for a piece of writing syndicated from
 * somewhere else, the canonical copy genuinely is the other URL. `buildMetadata`
 * derives `openGraph.url` from `canonical`, so overriding one moves both, and
 * they cannot end up disagreeing about where the real page lives.
 *
 * **Robots is spread in, never passed as `undefined`.** Next merges page
 * metadata over the layout's by key, and a key that is present but undefined
 * still overwrites — so emitting `robots: undefined` would silently discard the
 * layout's `max-image-preview:large` and `max-snippet: -1` on every page that
 * has a `seo_meta` row. `buildMetadata` documents the same hazard from the
 * other side.
 *
 * Only `index` and `follow` are set when a toggle is on. `nofollow` without
 * `noindex` is a legitimate combination — a page you want found but whose
 * outbound links you do not vouch for — so the two are read independently
 * rather than one implying the other.
 *
 * Exported because the routes with no content table (home, about, work,
 * services, blog, contact) hold their base `SEOData` as a plain constant
 * instead of building it from a row, and they need exactly this overlay
 * applied to it.
 */
export function withSeoMeta(base: SEOData, meta: SeoMeta | undefined): SEOData {
  if (!meta) return base;

  return {
    ...base,
    title: meta.metaTitle ?? base.title,
    description: meta.metaDescription ?? base.description,
    keywords: meta.keywords ?? base.keywords,
    canonical: meta.canonicalOverride ?? base.canonical,
    ogTitle: meta.ogTitle,
    ogDescription: meta.ogDescription,
    ogImage: meta.ogImage ?? base.ogImage,
    twitterTitle: meta.twitterTitle,
    twitterDescription: meta.twitterDescription,
    twitterImage: meta.twitterImage,
    // Carried through so the page can add the admin's nodes to its `@graph`.
    // This function does not emit them itself — it returns metadata, not
    // markup — so the value travels to the page component via `getSeo`.
    customJsonLd: meta.customJsonLd,
    ...(meta.noindex || meta.nofollow
      ? { robots: { index: !meta.noindex, follow: !meta.nofollow } }
      : {}),
  };
}

/**
 * Project pages.
 *
 * The title named every project a "Website & SEO Project in Nepal", which was
 * not true of all of them — `poms-penthouse` carries no SEO work at all — so
 * the page asserted something about itself that its own case study contradicted.
 * Naming the real category instead is both accurate and a better description of
 * what someone clicking the result is going to get.
 *
 * The description is the project's own summary, which is the honest one, and it
 * is clamped by `buildMetadata` because several of these run past the length a
 * result will display.
 */
export function projectSEO(project: Project, meta?: SeoMeta): SEOData {
  const title =
    project.title.length < 12
      ? `${project.title} Website Case Study | ${project.category} Nepal`
      : `${project.title} Case Study | ${project.category} in Nepal`;

  return withSeoMeta(
    {
      title,
      description: project.description,
      keywords: [project.title, `${project.category} Nepal`, ...project.technologies],
      canonical: `${site.url}/work/${project.slug}`,
    },
    meta,
  );
}

/**
 * Target queries per service page, supplied by the site owner. Emitted as the
 * `keywords` meta tag only — Google ignores that tag, so the ranking work
 * happens in each page's title, description, H1 and copy; this keeps the full
 * target list in one place in the repo.
 */
export const serviceKeywords: Record<string, string[]> = {
  // 2026-12-09: ecommerce searches only, including Google's "people also
  // search for" variants (best, freelance). The generic "web developer"
  // terms pulled the page toward a second search it was not ranking for.
  //
  // 2027-01-01: the owner's four target queries, both spellings in both
  // cities, recorded in the order given. The page already carries each one in
  // a place search engines read — the title and H1 take "Ecommerce Website
  // Developer in Nepal", the meta description takes the hyphenated Nepal
  // spelling, and the H2 questions take both Kathmandu spellings — so this
  // list is the record of the set rather than work the page is missing.
  'web-development': [
    'Ecommerce Website Developer in Nepal',
    'E-commerce Website Developer in Nepal',
    'Ecommerce Website Developer in Kathmandu',
    'E-commerce Website Developer in Kathmandu',
    'Ecommerce Web Developer in Nepal',
    'Ecommerce Web Developer in Kathmandu',
    'Best Ecommerce Website Developer in Nepal',
    'Freelance Ecommerce Website Developer in Nepal',
    'Hire Ecommerce Website Developer in Nepal',
    'Online Store Developer in Nepal',
    'Shopify and WooCommerce Store Developer in Nepal',
    'Ecommerce Website Design in Nepal',
    'Ecommerce Website Design in Kathmandu',
    'Custom Ecommerce Website Development in Nepal',
  ],
  // 2026-12-10: the new business-website page. Main keyword first, then best
  // and hire in Nepal and Kathmandu, then Google's related searches for
  // "website developer in nepal" (freelance, top, website design in
  // Kathmandu). "Website Developer in Kathmandu" moved here from
  // web-development, which now targets ecommerce only.
  'website-developer-nepal': [
    // 2026-12-15: "Web Developer in Nepal" moved up as the second target.
    'Website Developer in Nepal',
    'Web Developer in Nepal',
    'Best Website Developer in Nepal',
    'Hire Website Developer in Nepal',
    'Website Developer in Kathmandu',
    'Web Developer in Kathmandu',
    'Best Website Developer in Kathmandu',
    'Hire Website Developer in Kathmandu',
    'Freelance Website Developer in Nepal',
    'Top Website Developer in Nepal',
    'Website Design in Kathmandu',
    'Business Website Development in Nepal',
  ],
  'seo-services': [
    'Ecommerce SEO Expert in Nepal',
    'Ecommerce SEO Expert in Kathmandu',
    'Ecommerce SEO Specialist in Nepal',
    'Ecommerce SEO Specialist in Kathmandu',
    'Ecommerce SEO Services in Nepal',
    'SEO Expert in Nepal',
    'SEO Expert in Kathmandu',
    'SEO Specialist in Nepal',
    'SEO Specialist in Kathmandu',
    'SEO Consultant in Nepal',
    'SEO Consultant in Kathmandu',
    'SEO Services in Nepal',
    'SEO Services in Kathmandu',
    'Best SEO Expert in Nepal',
    'Best SEO Specialist in Kathmandu',
    'Professional SEO Consultant in Nepal',
    'Technical SEO Expert in Kathmandu',
    'SEO Freelancer in Nepal',
    'Website SEO Services in Kathmandu',
    'SEO Optimization Expert in Nepal',
    'Ecommerce SEO',
    'Ecommerce SEO Services in Kathmandu',
    'Ecommerce SEO Consultant in Nepal',
    'Ecommerce Website SEO Expert in Kathmandu',
    'Shopify SEO Expert in Nepal',
    'WooCommerce SEO Expert in Kathmandu',
  ],
  'digital-marketing': [
    'Digital Marketing Expert in Nepal',
    'Digital Marketing Expert in Kathmandu',
    'Digital Marketing Specialist in Nepal',
    'Digital Marketing Specialist in Kathmandu',
    'Digital Marketing Consultant in Nepal',
    'Digital Marketing Consultant in Kathmandu',
    'Digital Marketing Services in Nepal',
    'Digital Marketing Services in Kathmandu',
    'Best Digital Marketing Expert in Nepal',
    'Digital Marketing Freelancer in Kathmandu',
  ],
  'google-ads': [
    'Google Ads Expert in Nepal',
    'Google Ads Expert in Kathmandu',
    'Google Ads Specialist in Nepal',
    'Google Ads Specialist in Kathmandu',
    'Google Ads Management Services in Nepal',
    'Google Ads Agency in Kathmandu',
    'Google Ads Consultant in Nepal',
    'Google Shopping Ads Expert in Nepal',
    'PPC Expert in Nepal',
  ],
  'meta-ads': [
    'Meta Ads Expert in Nepal',
    'Meta Ads Expert in Kathmandu',
    'Meta Ads Specialist in Nepal',
    'Meta Ads Specialist in Kathmandu',
    'Facebook Ads Expert in Nepal',
    'Facebook Ads Expert in Kathmandu',
    'Instagram Ads Expert in Nepal',
    'Facebook Ads Management Services in Nepal',
    'Meta Ads Agency in Kathmandu',
  ],
  'ecommerce-growth': [
    'Ecommerce Growth Expert in Nepal',
    'Ecommerce Growth Expert in Kathmandu',
    'Ecommerce Growth Specialist in Nepal',
    'Ecommerce Growth Specialist in Kathmandu',
  ],
  // 2026-12-10: the owner's keyword set. Main keyword first, then "best" and
  // "hire", each in Nepal and then in Kathmandu. Every phrase also appears in
  // the page text (H1, description, the choose-the-best and how-to-hire
  // sections), which is what search engines read; this list feeds the meta
  // keywords and the admin focus keyword (the first entry).
  'ecommerce-marketing': [
    'Ecommerce Marketing Expert in Nepal',
    'Best Ecommerce Marketing Expert in Nepal',
    'Hire Ecommerce Marketing Expert in Nepal',
    'Ecommerce Marketing Expert in Kathmandu',
    'Best Ecommerce Marketing Expert in Kathmandu',
    'Hire Ecommerce Marketing Expert in Kathmandu',
  ],
  'ai-search': [
    'AI SEO Expert in Nepal',
    'AI SEO Expert in Kathmandu',
    'AI SEO Services in Nepal',
    'AI SEO Specialist in Kathmandu',
    'Generative Engine Optimization Services in Nepal',
    'ChatGPT SEO Expert in Nepal',
  ],
  // The per-platform terms ("<Platform> Developer/Expert in Nepal", "<Platform>
  // Website Development") moved to /technologies/shopify, /woocommerce and
  // /wordpress on 2026-11-29 so the hub stops competing with those pages for
  // them. See PLATFORM_TITLE.
  //
  // 2026-12-30: the owner's brief puts the three head terms back on the hub —
  // this list is what the admin SEO panel opens on, so the first entry is the
  // page's focus keyword. It feeds the `seo_meta.keywords` column only: the
  // site deliberately publishes no <meta name="keywords"> tag (see
  // utils/metadata.ts), and every phrase below also appears in the page's H1,
  // its "In short" answer, its FAQ questions and its Service schema.
  'shopify-woocommerce-wordpress': [
    'Shopify Developer in Nepal',
    'WooCommerce Developer in Nepal',
    'WordPress Developer in Nepal',
    'Shopify Developer in Kathmandu',
    'WooCommerce Developer in Kathmandu',
    'WordPress Developer in Kathmandu',
    'Shopify, WooCommerce & WordPress Development in Nepal',
    'Ecommerce Platform Developer in Kathmandu',
  ],
  'cro-website-optimisation': [
    'CRO & Website Optimisation',
    'CRO Expert in Nepal',
    'CRO Expert in Kathmandu',
    'Conversion Rate Optimization Services in Nepal',
    'Ecommerce Conversion Optimization Expert in Nepal',
    'Ecommerce CRO Specialist in Kathmandu',
    'Website Speed Optimization Services in Nepal',
    'Website Performance Optimization in Kathmandu',
    'Website Audit Services in Nepal',
    'Ecommerce Website Optimization in Kathmandu',
    'Website Conversion Optimization Expert in Nepal',
  ],
  'local-seo': [
    'Local SEO Expert in Nepal',
    'Local SEO Expert in Kathmandu',
    'Local SEO Services in Nepal',
    'Google Maps SEO Expert in Kathmandu',
  ],
};

/**
 * Service pages.
 *
 * The title is `${service.title} in Nepal`, which means the page's own name
 * decides what it targets — so a service named "Ecommerce Growth Services"
 * and one named "Web Development Services" both produce a query-shaped title
 * without anything being forced into a template.
 *
 * `base` strips the role suffix so the shorter term is covered too. "Ecommerce
 * Growth Services" is how the service is named, but "Ecommerce Growth" and
 * "Ecommerce Growth Nepal" are what more people type, and a page should not
 * miss the shorter version of its own name because of the longer one it chose.
 * Nothing here is invented: every term is a prefix of the page's own title.
 */
export function serviceSEO(service: Service, meta?: SeoMeta): SEOData {
  const base = service.title.replace(/\s+(Services|Specialist)$/i, '');
  const isWebDevelopment = service.slug === 'web-development';
  // Two targets, one string: "Ecommerce Website Developer in Nepal" is the
  // longer commercial query and contains "Website Developer in Nepal" intact,
  // so the single title covers both without the keyword-stuffed feel of
  // chaining them with a separator.
  const seoTitle = isWebDevelopment
    ? 'Ecommerce Website Developer in Nepal | Kathmandu Web Developer'
    : service.seoTitle ?? `${service.title} in Kathmandu, Nepal | ${profile.name}`;
  const seoDescription = isWebDevelopment
    ? 'Ecommerce website developer in Nepal and Kathmandu building online stores on Shopify and WooCommerce with eSewa, Khalti and COD. Stores from NPR 60,000.'
    : service.description.replace(/\s+/g, ' ').trim();
  let description = seoDescription;

  // A few CMS descriptions are a little short for a complete search snippet.
  // Extend them with the true service area, not generic promotional wording.
  if (!isWebDevelopment && description.length < 140) {
    if (/kathmandu/i.test(description) && !/nepal/i.test(description)) {
      description = `${description.replace(/[.!?]+$/, '')}, serving Nepal.`;
    } else if (/nepal/i.test(description) && !/kathmandu/i.test(description)) {
      description = `${description} Based in Kathmandu.`;
    } else if (!/kathmandu|nepal/i.test(description)) {
      // Only when neither place is named; a description naming both needs
      // nothing added.
      description = `${description} Based in Kathmandu, Nepal.`;
    }
  }

  return withSeoMeta(
    {
      // `seoTitle` first: one service targets a city-level query that the
      // generic pattern cannot express. See the field's note in `types`.
      title: seoTitle,
      description,
      keywords: serviceKeywords[service.slug] ?? [
        `${service.title} Nepal`,
        `${service.title} Kathmandu`,
        `${base} Nepal`,
        `${base} Kathmandu`,
      ],
      canonical: `${site.url}/services/${service.slug}`,
    },
    meta,
  );
}

/**
 * Article pages carry the full set of fields `og:type=article` expects.
 *
 * These were previously left to Next's defaults, which means the published and
 * modified times existed in the BlogPosting JSON-LD and nowhere in the metadata
 * a social crawler or an aggregator actually reads.
 */
export function postSEO(post: BlogPost, meta?: SeoMeta): SEOData {
  return withSeoMeta(
    {
      // Keep the name suffix only when the whole title still fits in ~60
      // characters; otherwise Google truncates the post's own words instead.
      title:
        `${post.title} | ${profile.name}`.length <= 60
          ? `${post.title} | ${profile.name}`
          : post.title,
      description: post.excerpt,
      keywords: post.tags,
      canonical: `${site.url}/blog/${post.slug}`,
      ogType: 'article',
      authors: [profile.name],
      publishedTime: isoDate(post.date),
      modifiedTime: isoDate(post.updatedAt),
      tags: post.tags,
    },
    meta,
  );
}
