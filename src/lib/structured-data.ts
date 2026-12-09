import { profile } from '@/data/profile';
import { monthlyTiers, oneOffTiers, serviceStartingPrice } from '@/data/pricing';
import { identity, site, socialProfiles } from '@/data/seo';
import { slugify } from '@/utils/slug';
import { isoDate } from '@/utils/dates';
import type { BlogPost, EntitySignals, FAQ, Project, Service } from '@/types';

/**
 * Schema.org nodes for the site.
 *
 * Split from the `JsonLd` component so pages can compose a graph without
 * each one re-declaring the entity ids. Everything references `#person` and
 * `#website` by `@id` rather than repeating the properties inline, which is
 * what lets Google resolve them as one entity instead of several unrelated
 * ones.
 *
 * A note on what is deliberately absent:
 *  - No `streetAddress`. There is no public business address to publish, and
 *    inventing one is both dishonest and a spam signal. `addressLocality` plus
 *    `areaServed` carries the geographic intent instead.
 *  - No `aggregateRating`. There are no collected reviews behind it.
 *
 * `FAQPage` used to be on that list, on the grounds that Google retired FAQ
 * rich results for all sites in May 2026 and the markup would therefore earn
 * nothing. It is emitted now — see `faqPageNode` — because the reasoning was
 * only ever about the rich result. The node is still valid schema.org and still
 * the clearest machine-readable statement of what a page answers, which is what
 * answer engines read. The *content* was always the asset; the snippet was the
 * bonus, and losing the bonus is not a reason to stop describing the content.
 */

type Node = Record<string, unknown>;

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

/** Splits "Kathmandu, Nepal" into the locality and country schema wants. */
const [locality = profile.location, country = 'Nepal'] = profile.location
  .split(',')
  .map((part) => part.trim());

const COUNTRY_CODE = 'NP';
const absoluteImageUrl = (value: string): string => new URL(value, `${site.url}/`).toString();

/**
 * The skills this person is claiming, and each one is backed by something a
 * visitor can check on this site: a service page, a project that used the
 * technology, or both. `knowsAbout` is a claim about expertise, so the list is
 * kept to things the site actually demonstrates rather than a keyword dump —
 * every entry below appears in the Services grid, the Technologies section or a
 * case study's technology list.
 *
 * `Search Engine Optimization` and `Technical SEO` are both present because
 * they are genuinely different queries; the rest are named as people search
 * for them rather than as schema.org types.
 */
const KNOWS_ABOUT = [
  'Ecommerce SEO',
  'Ecommerce Development',
  'Meta Ads',
  'Google Ads',
  'Email Marketing',
  'Shopify',
  'WooCommerce',
  'Conversion Optimization',
  'Search Engine Optimization',
  'Technical SEO',
  'Local SEO',
  'AI Search Optimization',
  'Next.js',
  'React',
  'WordPress',
  'Web Development',
  'Digital Marketing',
];

/**
 * Admin overrides for the `Person` node, read from `site_settings`.
 *
 * Each is optional and each falls back to the repo constant below, so an
 * install that has never opened the SEO panel emits exactly the node it always
 * did. These exist because the panel has always offered `person_job_title` and
 * `person_knows_about` as editable fields, and neither was read by anything —
 * `jobTitle` came from `identity.role` and `knowsAbout` from `KNOWS_ABOUT`,
 * both hardcoded here. The fields saved to the database and changed nothing.
 *
 * The caller supplies these rather than this module reading the database,
 * because `SiteJsonLd` renders inside the client tree — see the note on
 * `SiteChrome` — and a client component cannot await a server read.
 */
export interface PersonOverrides {
  /** Ordered URLs for `sameAs`. Falls back to `profile.socialLinks`. */
  socials?: string[];
  /** Falls back to `identity.role`. */
  jobTitle?: string;
  /** Falls back to `KNOWS_ABOUT`. An empty list is treated as unset. */
  knowsAbout?: string[];
}

export function personNode(overrides: PersonOverrides = {}): Node {
  const { socials, jobTitle, knowsAbout } = overrides;

  /* `socialProfiles` filters the empties, so `sameAs` is omitted entirely
     rather than emitted as `["", "", ""]` — which would be worse than absent.

     `socials` comes from `site_settings.social_links` when the admin has set
     any, and `socialProfiles` (built from `src/data/profile.ts`) otherwise. */
  const sameAs = socials && socials.length > 0 ? socials : socialProfiles;

  return {
    '@type': 'Person',
    '@id': personId,
    name: identity.name,
    /**
     * The admin's job title when set, then `identity.role`, never
     * `profile.title`. The profile's title is the full positioning line
     * ("Ecommerce Growth Specialist · SEO · Meta & Google Ads") — phrased as
     * marketing, and far longer than a `jobTitle` should be. The navbar shows
     * `identity.role` under the name, so the entity describes itself with the
     * same words the navigation does.
     */
    jobTitle: jobTitle || identity.role,
    description: profile.description,
    url: site.url,
    image: absoluteImageUrl(profile.profileImage),
    email: `mailto:${profile.email}`,
    ...(identity.telephone ? { telephone: identity.telephone } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: locality,
      addressCountry: COUNTRY_CODE,
    },
    areaServed: [
      { '@type': 'Country', name: country },
      { '@type': 'City', name: locality },
    ],
    // An empty array is unset, not a claim of no expertise — the admin panel
    // stores `[]` when every line is deleted, and `knowsAbout: []` would tell a
    // search engine this person knows nothing in particular.
    knowsAbout:
      knowsAbout && knowsAbout.length > 0 ? knowsAbout : KNOWS_ABOUT,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/**
 * The `/about` page, declared as being about the Person above.
 *
 * `AboutPage` rather than the `ProfilePage` this route used to emit: the type
 * now names what the URL is. Both are `WebPage` subtypes, so a consumer that
 * only looks for `WebPage` resolves either one, and `mainEntity`/`about` still
 * tie the page to `#person` — which is the part that does the entity work.
 * `ProfilePage` is not lost from the site: the home route still publishes it
 * through `webPageNode`, so there is exactly one profile declaration rather
 * than two that would have to agree.
 *
 * `name` and `description` are parameters rather than constants because they
 * come from the page's resolved `SEOData` — the database row when one exists.
 * Restating the title here would mean the structured data and the `<title>`
 * could drift apart the moment the row is edited in the admin panel.
 */
export function aboutPageNode({
  name,
  description,
  aiAnswer,
}: {
  name: string;
  description?: string;
  /** The admin's `ai_answer` for this page — the same passage `webPageNode` publishes as `abstract`. */
  aiAnswer?: string;
}): Node {
  return {
    '@type': 'AboutPage',
    '@id': `${site.url}/about#aboutpage`,
    url: `${site.url}/about`,
    name,
    ...(description ? { description } : {}),
    isPartOf: { '@id': websiteId },
    mainEntity: { '@id': personId },
    about: [{ '@id': personId }],
    ...(aiAnswer ? { abstract: aiAnswer } : {}),
    inLanguage: 'en',
  };
}

export function websiteNode(): Node {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    name: site.name,
    url: site.url,
    inLanguage: site.locale.replace('_', '-'),
    publisher: { '@id': personId },
  };
}

/**
 * The service-area business, so "web developer Nepal" reads as a geographic
 * match rather than a person who happens to mention the country.
 *
 * `ProfessionalService` rather than `LocalBusiness` because there is no
 * storefront to visit; `areaServed` is what makes a service-area business
 * legitimate without a street address.
 *
 * The telephone number is included because it is displayed on the contact page
 * and in the footer, and a local service business that shows a number while
 * omitting it from its own structured data is leaving its strongest local
 * signal on the floor. `priceRange` and `geo` are still deliberately absent:
 * no pricing is published anywhere on the site, and inventing coordinates would
 * assert a physical location that does not exist. See the module note above.
 */
export function professionalServiceNode(): Node {
  return {
    '@type': 'ProfessionalService',
    '@id': `${site.url}/#service`,
    /* Brand name plus role, rather than the bare name. The `Person` node
       already establishes "Dipendra Guragain"; this node is the business, and
       naming what the business does means the two are not forced to be
       identical just because they share an owner. */
    name: `${identity.name} – ${identity.role}`,
    description: profile.description,
    url: site.url,
    image: absoluteImageUrl(profile.profileImage),
    founder: { '@id': personId },
    ...(identity.telephone ? { telephone: identity.telephone } : {}),
    ...(identity.email ? { email: `mailto:${identity.email}` } : {}),
    areaServed: [
      { '@type': 'Country', name: country },
      { '@type': 'City', name: locality },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: locality,
      addressCountry: COUNTRY_CODE,
    },
    knowsLanguage: ['en', 'ne'],
  };
}

/**
 * The content dates on this site are display strings ("9 August 2026"), not
 * ISO-8601. Parsing is guarded and the property is dropped when it does not
 * resolve, because an invalid `datePublished` is worse than an absent one.
 * `isoDate` is shared with the sitemap, which needs the same conversion.
 */
export function articleNode(post: BlogPost): Node {
  const url = `${site.url}/blog/${post.slug}`;
  const published = isoDate(post.date);
  const modified = isoDate(post.updatedAt);

  /**
   * Emitted only when it genuinely differs from the publish date. A
   * `dateModified` identical to `datePublished` carries no information, and
   * repeating the same value in both is the shape of markup that was filled in
   * mechanically rather than because anything was edited.
   */
  const edited = modified && modified !== published ? modified : undefined;

  return {
    '@type': 'BlogPosting',
    '@id': `${url}/#article`,
    headline: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@id': websiteId },
    author: { '@id': personId },
    /* A Person rather than an Organization, and that is the honest answer:
       there is no company behind this site, and minting an Organization node
       purely to satisfy the shape of Google's Article example would describe a
       business that does not exist. `publisher` accepts either. */
    publisher: { '@id': personId },
    image: absoluteImageUrl(post.image),
    articleSection: post.category,
    ...(post.tags && post.tags.length > 0 ? { keywords: post.tags.join(', ') } : {}),
    ...(published ? { datePublished: published } : {}),
    ...(edited ? { dateModified: edited } : {}),
    inLanguage: 'en',
  };
}

export function serviceNode(service: Service): Node {
  const url = `${site.url}/services/${service.slug}`;
  const price = serviceStartingPrice(service.slug, service.fromNpr);

  return {
    '@type': 'Service',
    '@id': `${url}/#service`,
    name: service.title,
    description: service.description,
    serviceType: service.title,
    url,
    isPartOf: { '@id': websiteId },
    provider: { '@id': personId },
    areaServed: [
      { '@type': 'Country', name: country },
      { '@type': 'City', name: locality },
    ],
    /**
     * Emitted only when a real figure exists.
     *
     * Same reasoning as `pricingOffersNode` below, and it is worth restating
     * because the failure is quiet: an `Offer` with no price, or one carrying
     * `minPrice: 0`, is not a neutral absence. The first asserts a price exists
     * and declines to say what it is; the second tells a search engine the work
     * is free. Today every tier in `src/data/pricing.ts` is `null`, so this
     * whole node is absent — and it starts emitting on its own the moment a
     * figure is published, which is the point.
     *
     * `minPrice` inside a `PriceSpecification` rather than a bare `price`,
     * because every figure this site would publish is a floor ("from NPR
     * 45,000") and `price` would state it as the actual cost.
     */
    ...(price !== null
      ? {
          offers: {
            '@type': 'Offer',
            url,
            availability: 'https://schema.org/InStock',
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: 'NPR',
              minPrice: price,
            },
          },
        }
      : {}),
    /**
     * Who the service is for, when the page says. This is `bestFor` — the
     * comparison table's decision column — and it is the one property here that
     * answers "is this me?" rather than "what is this?".
     */
    ...(service.bestFor
      ? { audience: { '@type': 'Audience', audienceType: service.bestFor } }
      : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} capabilities`,
      itemListElement: service.capabilities.map((capability) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: capability },
      })),
    },
  };
}

/**
 * Glossary entries, as `DefinedTerm` nodes.
 *
 * The audit recommends this specifically for the AI-search vocabulary — AEO,
 * GEO, LLMO, AIO — and the reasoning is worth keeping: those are genuinely
 * ambiguous acronyms that different sources expand differently, and several of
 * the expansions describe overlapping work. Claiming the term a page uses is
 * what connects it to the right concept instead of whichever expansion a
 * retrieval system happens to have seen more often.
 *
 * `inDefinedTermSet` points every term at one set rather than omitting it, so
 * the terms are understood as a glossary this site maintains rather than as
 * unrelated one-off definitions. The set has no page of its own; it is an
 * entity, not a route.
 *
 * `@id` is derived from the term name, so re-saving the same term does not mint
 * a second node. `slugify` is the same function the admin uses for URL slugs,
 * which means a term name with an ampersand or an accent produces the same
 * stable id in both places.
 */
export function definedTermNodes(terms: EntitySignals['definedTerms']): Node[] {
  if (!terms?.length) return [];

  return terms.map((term) => ({
    '@type': 'DefinedTerm',
    '@id': `${site.url}/#term-${slugify(term.name)}`,
    name: term.name,
    ...(term.description ? { description: term.description } : {}),
    inDefinedTermSet: { '@id': `${site.url}/#glossary` },
  }));
}

/** The set the nodes above belong to. Emitted once, alongside them. */
export function definedTermSetNode(): Node {
  return {
    '@type': 'DefinedTermSet',
    '@id': `${site.url}/#glossary`,
    name: `${identity.name} — glossary`,
    url: `${site.url}/services`,
  };
}

/**
 * A `WebPage` node for a content route, carrying the two properties that only
 * make sense on a page rather than on the entity it describes.
 *
 * - **`abstract`** is the AI answer passage. That is exactly what the property
 *   is for — a short summary of the work — and it gives the passage a
 *   machine-readable home instead of leaving it as loose prose the page hopes
 *   gets extracted.
 * - **`about`** carries the per-page `knowsAbout` entries and links the page to
 *   its main entity by `@id`. The site-wide expertise claims live on the
 *   `Person`; these are the ones true of this page alone.
 *
 * Returns `undefined` when there is nothing to say, and the caller spreads it
 * conditionally. That is deliberate rather than returning a bare node: a
 * `WebPage` with no `abstract`, no `about` and no `mainEntity` restates the URL
 * and adds nothing, and this codebase's rule is that markup asserting nothing
 * is worse than markup that is absent.
 *
 * Used by the service and blog detail routes. Project case studies could adopt
 * it the same way; they do not use these fields today.
 */
export function webPageNode({
  url,
  name,
  mainEntityId,
  signals,
  aiAnswer,
  dateModified,
  type = 'WebPage',
}: {
  url: string;
  name: string;
  /** The `@id` of this page's main entity, when it has one. */
  mainEntityId?: string;
  signals?: EntitySignals;
  aiAnswer?: string;
  /** ISO timestamp of the content's last edit (the database row's `updated_at`). */
  dateModified?: string;
  /**
   * `ProfilePage` for a page whose main entity is a person's profile — the
   * home route. `ProfilePage` is a `WebPage` subtype, so consumers that look
   * for `WebPage` still resolve it; only the more specific type changes, and
   * with it the fragment of the `@id` so the two cannot collide.
   */
  type?: 'WebPage' | 'ProfilePage';
}): Node | undefined {
  const knowsAbout = signals?.knowsAbout ?? [];
  if (knowsAbout.length === 0 && !aiAnswer && !dateModified) return undefined;

  const about = [
    ...(mainEntityId ? [{ '@id': mainEntityId }] : []),
    ...knowsAbout.map((term) => ({ '@type': 'Thing', name: term })),
  ];

  return {
    '@type': type,
    '@id': type === 'ProfilePage' ? `${url}#profilepage` : `${url}#webpage`,
    url,
    name,
    isPartOf: { '@id': websiteId },
    ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
    ...(about.length > 0 ? { about } : {}),
    ...(aiAnswer ? { abstract: aiAnswer } : {}),
    ...(dateModified ? { dateModified } : {}),
    inLanguage: 'en',
  };
}

export function projectNode(project: Project): Node {
  const url = `${site.url}/work/${project.slug}`;

  return {
    '@type': 'CreativeWork',
    '@id': `${url}/#project`,
    name: project.title,
    description: project.description,
    url,
    isPartOf: { '@id': websiteId },
    image: absoluteImageUrl(project.image),
    creator: { '@id': personId },
    ...(project.year ? { dateCreated: project.year } : {}),
    ...(project.technologies.length > 0 ? { keywords: project.technologies.join(', ') } : {}),
  };
}

/**
 * Normalises the admin's custom JSON-LD into graph nodes.
 *
 * The column accepts an object or an array of objects (the migration's check
 * constraint rejects anything else), and the graph wants an array either way.
 *
 * Anything that is not an object is dropped rather than emitted. The database
 * constraint already prevents a bare scalar reaching here, but this is also
 * the function that runs against a value typed by hand into a textarea, so it
 * filters rather than trusts — a stray `null` inside an array would otherwise
 * serialise into the `@graph` as a node no validator can parse.
 */
/**
 * An index page (/work, /blog) as a `CollectionPage` whose main entity is an
 * ordered `ItemList` of the items it links to, in the order they render. Lets a
 * search engine read the page as a list of case studies or articles rather
 * than as a thin page with some links on it.
 */
export function collectionPageNode({
  path,
  name,
  description,
  items,
}: {
  path: string;
  name: string;
  description?: string;
  items: Array<{ url: string; name: string }>;
}): Node {
  const url = `${site.url}${path}`;
  return {
    '@type': 'CollectionPage',
    '@id': `${url}/#collectionpage`,
    url,
    name,
    ...(description ? { description } : {}),
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: item.url.startsWith('http') ? item.url : `${site.url}${item.url}`,
        name: item.name,
      })),
    },
  };
}

export function customJsonLdNodes(value: unknown): Node[] {
  if (value === null || value === undefined) return [];
  if (Array.isArray(value)) {
    return value.filter(
      (node): node is Node => node !== null && typeof node === 'object' && !Array.isArray(node),
    );
  }
  if (typeof value === 'object') return [value as Node];
  return [];
}

/**
 * The FAQ block, as `FAQPage`.
 *
 * ## Why both the markup and the visible text come from `src/data/faqs.ts`
 *
 * A `FAQPage` node whose answers differ from the ones on the page is worse than
 * no node: the structured data is the claim a search engine reads, and if the
 * two disagree the page is describing something it does not show. Passing the
 * same array to both the renderer and this function is what makes that
 * impossible rather than merely unlikely — there is one copy of the text, so
 * there is nothing to keep in sync.
 *
 * ## On the rich result
 *
 * Google retired FAQ rich results for **all sites on 2026-05-07**, so this will
 * not produce the expandable questions in a search result. It is still valid
 * schema.org and it is still the clearest machine-readable statement of what
 * the page answers, which is what AI answer engines read. The distinction
 * matters: the *content* is the asset, the snippet was the bonus.
 *
 * Returns `undefined` for an empty list, so a page that renders no FAQ emits no
 * node rather than an empty `mainEntity`.
 */
export function faqPageNode(items: FAQ[], pageUrl: string): Node | undefined {
  const usable = items.filter(
    (item) => item.question.trim().length > 0 && item.answer.trim().length > 0,
  );
  if (usable.length === 0) return undefined;

  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: usable.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbNode(items: Array<{ name: string; path: string }>): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

/**
 * The published starting prices, as an `OfferCatalog` on the `/pricing` page.
 *
 * **Returns `undefined` when no price is set, and the page emits nothing.**
 * That is the whole design of this function. An `OfferCatalog` whose every
 * `Offer` has no price is not a neutral absence — it is markup that asserts a
 * catalogue exists and then declines to say what anything costs, which is a
 * worse signal than saying nothing at all. The moment a real figure is filled
 * into `src/data/pricing.ts`, this begins emitting on its own.
 *
 * `minPrice` inside a `PriceSpecification`, rather than a bare `price`. Every
 * figure on that page is a floor, not a quote — "from NPR 40,000" — and a
 * plain `price` property would state it as the actual cost. `minPrice` is the
 * property schema.org provides for exactly this, and getting it wrong is the
 * kind of inaccuracy that a price-sensitive query is most likely to expose.
 *
 * Attached to `#service` by `@id` rather than restated, so the catalogue and
 * the business stay one entity. `serviceSlug` links an offer to its service
 * page where one exists; the audit and the SEO audit both point at internal
 * linking between these pages as the cluster's weakest part.
 */
export function pricingOffersNode(): Node | undefined {
  const priced = [...oneOffTiers, ...monthlyTiers].filter(
    (tier): tier is typeof tier & { fromNpr: number } => tier.fromNpr !== null,
  );

  if (priced.length === 0) return undefined;

  return {
    '@type': 'OfferCatalog',
    '@id': `${site.url}/pricing#offers`,
    name: `Starting prices — ${identity.name}`,
    url: `${site.url}/pricing`,
    isPartOf: { '@id': websiteId },
    provider: { '@id': personId },
    itemListElement: priced.map((tier) => ({
      '@type': 'Offer',
      name: tier.name,
      url: tier.serviceSlug ? `${site.url}/services/${tier.serviceSlug}` : `${site.url}/pricing`,
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'NPR',
        minPrice: tier.fromNpr,
      },
    })),
  };
}
