import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { blogPosts as staticPosts } from '@/data/blog';
import { experience as staticExperience } from '@/data/experience';
import { projects as staticProjects } from '@/data/projects';
import { numberServices, type UnnumberedService } from '@/data/services';
import { normalizeHttpUrl } from '@/utils/links';
import type {
  BlogPost,
  EntitySignals,
  ExperienceItem,
  Project,
  SeoEntityType,
  SeoFaq,
  SeoMeta,
  SeoStat,
  Service,
  ServiceSection,
  SiteSettings,
} from '@/types';

/**
 * Server-side content reads with the static `src/data` files as fallback.
 *
 * The site keeps rendering exactly what it renders today whenever the
 * database is unreachable, unprovisioned or returns nothing — the CMS only
 * takes over once real rows exist. GETs are cached for 5 minutes by Next.
 *
 * **Services are the exception and have no fallback** — `getServices` passes
 * `null` where the other readers pass a file, so a failed read throws (see
 * `readAll`). The static `src/data/services.ts` is seed material, not a
 * second copy of the live content: every public render of service data comes
 * from the database.
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

let client: SupabaseClient | null = null;
let clientTried = false;

function db(): SupabaseClient | null {
  if (!url || !key) return null;
  if (!clientTried) {
    clientTried = true;
    client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        fetch: (input, init) =>
          fetch(input as RequestInfo | URL, {
            ...init,
            next: { revalidate: 300 },
          } as RequestInit),
      },
    });
  }
  return client;
}

/**
 * `fallback: null` means "this reader must never fall back": every failure
 * branch below throws instead of returning repo content, so the render fails
 * loudly — or Next serves the last ISR-cached copy, which is the "last cached
 * data" half of the same contract — rather than publishing `src/data/*` as if
 * it were the database. `getServices` reads this way; a service edit that
 * cannot reach the page has to be visible as an error, not masked by a file
 * that silently reverts the site to its shipped copy.
 */
async function readAll<T>(
  table: string,
  map: (row: Record<string, unknown>) => T,
  fallback: T[] | null,
): Promise<T[]> {
  const c = db();
  if (!c) {
    /**
     * No credentials, so every reader on the site is serving repo content and
     * nothing added in the admin will ever appear. That is the correct
     * behaviour for an unconfigured install and a catastrophe for a configured
     * one, and the two are indistinguishable without saying so out loud.
     */
    console.error(
      `[content] ${table}: no Supabase client (NEXT_PUBLIC_SUPABASE_URL or ` +
        `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY unset) — serving the static ` +
        `fallback. Nothing added in /admin will appear on the site.`,
    );
    if (!fallback) {
      throw new Error(
        `[content] ${table}: Supabase is not configured, and this reader has ` +
          `no static fallback by design. Set NEXT_PUBLIC_SUPABASE_URL and ` +
          `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.`,
      );
    }
    return fallback;
  }
  try {
    const { data, error } = await c
      .from(table)
      .select('*')
      .eq('published', true)
      .order('sort_order', { ascending: true });

    /**
     * ## Why each fallback branch logs
     *
     * This function used to swallow every failure into the same silent
     * `return fallback`. The consequence is worth stating plainly: a query that
     * errors — a renamed column, a dropped table, a revoked grant — serves the
     * repo's static content with **no error anywhere**. The site looks healthy,
     * and content added in the admin simply never appears. Diagnosing that from
     * the outside is guesswork, which is exactly what it produced.
     *
     * The fallback itself is still correct: an unreachable database must not
     * take the site down. What changes is that the reason is now stated, in the
     * Vercel function logs and in the dev server output, instead of being
     * inferred.
     */
    if (error) {
      console.error(
        `[content] ${table}: query failed (${error.message}) — serving the ` +
          `static fallback. Anything added in /admin is invisible until this ` +
          `is fixed.`,
      );
      if (!fallback) {
        throw new Error(
          `[content] ${table}: query failed (${error.message}). This reader ` +
            `has no static fallback, so the page will serve its last ` +
            `ISR-cached copy or an error — never the repo file.`,
        );
      }
      return fallback;
    }

    if (!data || data.length === 0) {
      /**
       * Zero *published* rows is the ordinary state for a table nobody has
       * filled in, and the reason the static files exist. It is logged at warn
       * because it is also what an unpublished draft looks like: a post saved
       * with the toggle off leaves this table empty, the site serves the three
       * articles from `src/data/blog.ts`, and the author sees their work
       * missing with no indication that it was saved at all.
       */
      console.warn(
        `[content] ${table}: no published rows — serving the static fallback. ` +
          `If you have just saved an item here, check its Published toggle.`,
      );
      if (!fallback) {
        throw new Error(
          `[content] ${table}: zero published rows in the database, and this ` +
            `reader has no static fallback. Check the Published toggles in ` +
            `/admin, or run the seed script if the table was never filled.`,
        );
      }
      return fallback;
    }

    return data.map(map);
  } catch (e) {
    if (e instanceof Error && e.message.startsWith(`[content] ${table}:`)) {
      // A deliberate failure from one of the branches above. It has already
      // been logged with its real reason; rethrow rather than re-reporting it
      // as a fallback.
      throw e;
    }
    console.error(
      `[content] ${table}: threw (${e instanceof Error ? e.message : String(e)}) ` +
        `— serving the static fallback.`,
    );
    if (!fallback) {
      throw new Error(
        `[content] ${table}: read failed (${e instanceof Error ? e.message : String(e)}). ` +
          `This reader has no static fallback, so the page will serve its ` +
          `last ISR-cached copy or an error — never the repo file.`,
      );
    }
    return fallback;
  }
}

const str = (v: unknown, d = ''): string => (typeof v === 'string' ? v : d);
const strOr = (v: unknown): string | undefined => (typeof v === 'string' && v ? v : undefined);
const strList = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

/** Accept only usable local or HTTPS image URLs from CMS fields. */
function imageUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const raw = value.trim();
  if (!raw) return undefined;
  const normalized = normalizeHttpUrl(raw);

  if (normalized.startsWith('/') && !normalized.startsWith('//')) return normalized;
  try {
    const parsed = new URL(normalized);
    return parsed.protocol === 'https:' && parsed.hostname ? normalized : undefined;
  } catch {
    return undefined;
  }
}

function projectFallbackImage(slug: string): string | undefined {
  return staticProjects.find((project) => project.slug === slug)?.image;
}

function postFallbackImage(slug: string): string | undefined {
  return staticPosts.find((post) => post.slug === slug)?.image;
}

// ---------------------------------------------------------------- projects --

interface ProjectRow {
  slug: string;
  title: string;
  category: string;
  secondary_categories: unknown;
  description: string;
  image: string;
  images: unknown;
  technologies: unknown;
  year: string | null;
  overview: string | null;
  challenge: string | null;
  approach: string | null;
  development: string | null;
  marketing: string | null;
  results: unknown;
  link: string | null;
  is_placeholder: boolean;
  updated_at: string | null;
}

function mapProject(row: ProjectRow): Project {
  const gallery = strList(row.images).flatMap((entry) => {
    const valid = imageUrl(entry);
    return valid ? [valid] : [];
  });

  return {
    slug: row.slug,
    title: row.title,
    category: row.category as Project['category'],
    secondaryCategories: strList(row.secondary_categories) as Project['secondaryCategories'],
    description: row.description,
    image: imageUrl(row.image) ?? projectFallbackImage(row.slug) ?? '',
    images: gallery,
    technologies: strList(row.technologies),
    year: strOr(row.year),
    overview: strOr(row.overview),
    challenge: strOr(row.challenge),
    approach: strOr(row.approach),
    development: strOr(row.development),
    marketing: strOr(row.marketing),
    results: Array.isArray(row.results)
      ? (row.results as NonNullable<Project['results']>).filter(
          (r) => r && typeof r.label === 'string' && typeof r.value === 'string',
        )
      : undefined,
    link: strOr(row.link),
    isPlaceholder: row.is_placeholder === true,
    updatedAt: strOr(row.updated_at),
  };
}

export async function getProjects(): Promise<Project[]> {
  return readAll('projects', (row) => mapProject(row as unknown as ProjectRow), staticProjects);
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const list = await getProjects();
  return list.find((p) => p.slug === slug);
}

// ------------------------------------------------------------------ posts --

interface PostRow {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  reading_time: string;
  image: string;
  content: unknown;
  tags: unknown;
  is_placeholder: boolean;
  updated_at: string | null;
}

function mapPost(row: PostRow): BlogPost {
  const image = imageUrl(row.image) ?? postFallbackImage(row.slug) ?? '';

  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category as BlogPost['category'],
    date: row.date,
    readingTime: row.reading_time,
    image,
    content: strList(row.content),
    tags: strList(row.tags),
    isPlaceholder: row.is_placeholder === true,
    updatedAt: strOr(row.updated_at),
  };
}

export async function getPosts(): Promise<BlogPost[]> {
  const rows = await readAll<BlogPost>(
    'posts',
    (row) => mapPost(row as unknown as PostRow),
    staticPosts,
  );
  return rows;
}

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  const list = await getPosts();
  return list.find((p) => p.slug === slug);
}

// ------------------------------------------------------------- experience --

function mapExperience(row: Record<string, unknown>): ExperienceItem {
  return {
    id: str(row.id),
    period: str(row.period),
    role: str(row.role),
    company: str(row.company),
    description: str(row.description),
    technologies: strList(row.technologies),
    url: strOr(row.url),
    isPlaceholder: row.is_placeholder === true,
  };
}

export async function getExperience(): Promise<ExperienceItem[]> {
  return readAll('experience', mapExperience, staticExperience);
}

// --------------------------------------------------------------- services --

interface ServiceRow {
  slug: string;
  title: string;
  short_name: string | null;
  short_description: string;
  description: string;
  body: unknown;
  capabilities: unknown;
  deliverables: unknown;
  timeline: string | null;
  best_for: string | null;
  from_npr: number | null;
  price_basis: string | null;
  icon: string;
  updated_at: string | null;
}

/**
 * `body` is a jsonb array of { heading, paragraphs }. Rows written before the
 * column existed, or malformed ones, fall through to an empty array rather
 * than throwing — the page then renders exactly as it did before the column.
 */
function serviceSections(value: unknown): ServiceSection[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== 'object') return [];
    const { heading, paragraphs } = entry as { heading?: unknown; paragraphs?: unknown };
    if (typeof heading !== 'string' || !Array.isArray(paragraphs)) return [];
    const clean = paragraphs.filter((p): p is string => typeof p === 'string' && p.length > 0);
    return clean.length > 0 ? [{ heading, paragraphs: clean }] : [];
  });
}

function mapService(row: ServiceRow): UnnumberedService {
  const deliverables = strList(row.deliverables);

  return {
    slug: row.slug,
    title: row.title,
    /**
     * The admin's own short label for the footer/nav column. `undefined`
     * when the column is NULL, which is every row until someone sets it —
     * the footer then derives the label from the title exactly as before,
     * so adding the column changed no visible text on its own.
     */
    shortName: strOr(row.short_name),
    shortDescription: row.short_description,
    description: row.description,
    body: serviceSections(row.body),
    capabilities: strList(row.capabilities),
    // `undefined`, not `[]`, for the same reason `mapSeoMeta` does it with
    // keywords: the comparison table must be able to tell "this row has no
    // deliverables yet" from "this row deliberately has none", because the
    // first should render no table and the second should render nothing in
    // that cell.
    deliverables: deliverables.length > 0 ? deliverables : undefined,
    timeline: strOr(row.timeline),
    bestFor: strOr(row.best_for),
    /**
     * A NULL column becomes `undefined`, which means "not set on this row —
     * fall back to the pricing tiers in src/data/pricing.ts". It is
     * deliberately not converted to `null`, because `null` is a real value in
     * this field meaning "this work is not quoted publicly", and collapsing
     * the two would stop the pricing fallback ever running.
     */
    fromNpr: typeof row.from_npr === 'number' ? row.from_npr : undefined,
    priceBasis:
      row.price_basis === 'monthly' || row.price_basis === 'one-off'
        ? row.price_basis
        : undefined,
    icon: row.icon as Service['icon'],
    updatedAt: strOr(row.updated_at),
  };
}

/**
 * The number is derived from list position, not read from the table's
 * `service_index` column — see `numberServices` in `src/data/services.ts`. The
 * column is admin-editable and separate from `sort_order`, so the two could
 * (and did) disagree with each other and with render order.
 */
export async function getServices(): Promise<Service[]> {
  const rows = await readAll<UnnumberedService>(
    'services',
    (row) => mapService(row as unknown as ServiceRow),
    // `null`: services never fall back to `src/data/services.ts`. A failed or
    // empty read throws — see the `readAll` contract — so an admin edit can
    // only be delayed by the ISR cache, never silently reverted to the file.
    null,
  );
  return numberServices(rows);
}

export async function getService(slug: string): Promise<Service | undefined> {
  const list = await getServices();
  return list.find((s) => s.slug === slug);
}

// --------------------------------------------------------------- seo_meta --

/**
 * Admin-editable SEO overrides, read with the same DB-first discipline as the
 * content above — but with an empty result as the fallback rather than a
 * static default set.
 *
 * That difference is deliberate. Every other reader here falls back to a file
 * in `src/data` because the file holds the only copy of that content. The
 * templates these overrides sit on top of — `projectSEO`, `postSEO`,
 * `serviceSEO` — are *code*, and they already produce a complete result on
 * their own. A static fallback table would mean maintaining the same titles
 * twice and letting the two drift, which is the exact failure
 * `scripts/sync-content.ts` was written to clean up.
 *
 * So: no row means "inherit the template", and the merge in `src/data/seo.ts`
 * is where that decision is made. Nothing here throws — a database that is
 * unprovisioned, unreachable or simply has no rows yields the same result, and
 * every page renders what it rendered before this table existed.
 */

/**
 * Parsers for the `seo_meta` jsonb columns.
 *
 * These are defensive in the same way `serviceSections` and `customJsonLdNodes`
 * are, and for the same reason: the values arrive from `jsonb` columns a human
 * typed into, and a `jsonb` column accepts any valid JSON. The database
 * constraints only assert the top-level shape — `jsonb_typeof(stats) = 'array'`
 * says nothing about whether the array's entries are objects, or whether they
 * have the keys the renderer reads. So each of these walks the value and drops
 * anything it cannot use, rather than trusting it and throwing at render time.
 *
 * Every one returns `undefined` rather than an empty array when nothing
 * survives, so a caller cannot distinguish "the admin cleared this" from "the
 * row predates the column" — which is correct, because both mean "render
 * nothing".
 */
function seoStats(value: unknown): SeoStat[] | undefined {
  if (!Array.isArray(value)) return undefined;

  const rows = value.flatMap((entry): SeoStat[] => {
    if (!entry || typeof entry !== 'object') return [];
    const { label, value: amount, source, url } = entry as Record<string, unknown>;
    if (typeof label !== 'string' || typeof amount !== 'string') return [];
    if (!label.trim() || !amount.trim()) return [];

    return [
      {
        label,
        value: amount,
        source: typeof source === 'string' && source.trim() ? source : undefined,
        url: typeof url === 'string' && url.trim() ? url : undefined,
      },
    ];
  });

  return rows.length > 0 ? rows : undefined;
}

function seoFaqs(value: unknown): SeoFaq[] | undefined {
  if (!Array.isArray(value)) return undefined;

  const rows = value.flatMap((entry): SeoFaq[] => {
    if (!entry || typeof entry !== 'object') return [];
    const { question, answer } = entry as Record<string, unknown>;
    if (typeof question !== 'string' || typeof answer !== 'string') return [];
    if (!question.trim() || !answer.trim()) return [];

    return [{ question, answer }];
  });

  return rows.length > 0 ? rows : undefined;
}

function seoEntitySignals(value: unknown): EntitySignals | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  const { definedTerms, knowsAbout } = value as Record<string, unknown>;

  const terms = Array.isArray(definedTerms)
    ? definedTerms.flatMap((entry) => {
        if (!entry || typeof entry !== 'object') return [];
        const { name, description } = entry as Record<string, unknown>;
        if (typeof name !== 'string' || !name.trim()) return [];
        return [
          {
            name,
            description:
              typeof description === 'string' && description.trim()
                ? description
                : undefined,
          },
        ];
      })
    : undefined;

  const about = strList(knowsAbout).filter((item) => item.trim() !== '');

  // `undefined` sub-fields rather than empty arrays, so the consumer can tell
  // "no defined terms" from "an empty list of them".
  if (!terms?.length && about.length === 0) return undefined;

  return {
    definedTerms: terms?.length ? terms : undefined,
    knowsAbout: about.length > 0 ? about : undefined,
  };
}

function mapSeoMeta(row: Record<string, unknown>): SeoMeta {
  const keywords = strList(row.keywords);
  const keywordCluster = strList(row.keyword_cluster);

  return {
    metaTitle: strOr(row.meta_title),
    metaDescription: strOr(row.meta_description),
    focusKeyword: strOr(row.focus_keyword),
    // `undefined`, not `[]`, so the merge can tell "no keywords set" from
    // "keywords set to an empty list" and fall back to the template's.
    keywords: keywords.length > 0 ? keywords : undefined,
    ogTitle: strOr(row.og_title),
    ogDescription: strOr(row.og_description),
    ogImage: strOr(row.og_image),
    twitterTitle: strOr(row.twitter_title),
    twitterDescription: strOr(row.twitter_description),
    twitterImage: strOr(row.twitter_image),
    canonicalOverride: strOr(row.canonical_override),
    customJsonLd: row.custom_json_ld ?? undefined,
    aiAnswer: strOr(row.ai_answer),
    keywordCluster: keywordCluster.length > 0 ? keywordCluster : undefined,
    stats: seoStats(row.stats),
    faqs: seoFaqs(row.faqs),
    entitySignals: seoEntitySignals(row.entity_signals),
    llmSummary: strOr(row.llm_summary),
    noindex: row.noindex === true,
    nofollow: row.nofollow === true,
    updatedAt: strOr(row.updated_at),
  };
}

/** Key format for `getSeoMap`, and the pair `getSeo` queries on. */
export function seoKey(entityType: SeoEntityType, entitySlug: string): string {
  return `${entityType}:${entitySlug}`;
}

/**
 * The `site_settings` singleton.
 *
 * Unlike every other reader in this file, the fallback here is an **empty
 * object** rather than a set of defaults copied out of the repo. Every
 * consumer already has a repo-side default — `defaultSEO.title`,
 * `DEFAULT_OG_IMAGE`, `profile.socialLinks` — and duplicating those values
 * into this file would create a second copy to keep in step with the first.
 *
 * So: an unset field is `undefined`, and the consumer's `??` picks up the
 * value the site has always used. A missing table, a missing row and a row of
 * nulls are all the same thing here, and all mean "use what the repo says".
 *
 * Reads the single row by its `true` primary key. `maybeSingle` rather than
 * `single` so a fresh database with no row yet returns nothing instead of an
 * error the caller would have to distinguish from a real failure.
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  const empty: SiteSettings = { socialLinks: {} };
  const c = db();
  if (!c) return empty;
  try {
    const { data, error } = await c
      .from('site_settings')
      .select('*')
      .eq('id', true)
      .maybeSingle();
    if (error || !data) return empty;

    const row = data as Record<string, unknown>;
    const social = row.social_links;

    return {
      titleSuffix: strOr(row.title_suffix),
      defaultMetaTitle: strOr(row.default_meta_title),
      defaultMetaDescription: strOr(row.default_meta_description),
      defaultOgImage: strOr(row.default_og_image),
      personJobTitle: strOr(row.person_job_title),
      personKnowsAbout: strList(row.person_knows_about),
      socialLinks:
        social && typeof social === 'object' && !Array.isArray(social)
          ? Object.fromEntries(
              Object.entries(social as Record<string, unknown>).filter(
                (entry): entry is [string, string] =>
                  typeof entry[1] === 'string' && entry[1].trim() !== '',
              ),
            )
          : {},
      ga4MeasurementId: strOr(row.ga4_measurement_id),
      gtmContainerId: strOr(row.gtm_container_id),
      metaPixelId: strOr(row.meta_pixel_id),
      googleSiteVerification: strOr(row.google_site_verification),
      bingSiteVerification: strOr(row.bing_site_verification),
      robotsTxt: strOr(row.robots_txt),
      customJsonLd: row.custom_json_ld ?? undefined,
    };
  } catch {
    return empty;
  }
}

// ------------------------------------------------------------------ media --

/**
 * Alt text for one image, from the media library, or `undefined`.
 *
 * `undefined` is the signal to fall back to the hand-written lookup in
 * `src/utils/images.ts`, and it is the expected result for every image that
 * lives in `public/` — those have no `media` row and never will, because they
 * are committed to the repo rather than uploaded. Only uploaded images have a
 * row, and those are exactly the ones nobody has written alt text for by hand.
 *
 * That is why this is additive rather than a replacement. The comment on
 * `projectImageAlt` explains that the lookup exists because an `image_alt`
 * column would have been null for every row at the time; this table does not
 * change that for existing images, it just gives new ones somewhere to be
 * described.
 */
export async function getImageAlt(src: string): Promise<string | undefined> {
  if (!src) return undefined;
  const c = db();
  if (!c) return undefined;
  try {
    const { data, error } = await c
      .from('media')
      .select('alt')
      .eq('src', src)
      .maybeSingle();
    if (error || !data) return undefined;
    return strOr(data.alt);
  } catch {
    return undefined;
  }
}

/**
 * A permanent redirect for a path that no longer resolves, or `null`.
 *
 * Rows are written by `on_slug_change` when a slug is edited, and by hand from
 * `/admin/redirects`. The lookup is exact-match against a normalised path
 * (`/work/old-slug`), which is the shape the migration's check constraints
 * enforce, so a request path and a stored path cannot differ by case or a
 * trailing slash and silently fail to match.
 *
 * Returning `null` rather than throwing on every failure mode is deliberate:
 * this is only ever called on the path where the page has *already* failed to
 * resolve. A database outage there must produce a 404, not a 500, and a 404 is
 * what the caller does with `null`.
 */
export async function getRedirect(path: string): Promise<string | null> {
  const c = db();
  if (!c) return null;
  try {
    const { data, error } = await c
      .from('redirects')
      .select('to_path')
      .eq('from_path', path)
      .maybeSingle();
    if (error || !data) return null;
    return typeof data.to_path === 'string' && data.to_path ? data.to_path : null;
  } catch {
    return null;
  }
}

/**
 * One entity's overrides, for a page's `generateMetadata`.
 *
 * A null row is the normal case, not an error — every page that has never been
 * opened in the admin panel has no row.
 */
export async function getSeo(
  entityType: SeoEntityType,
  entitySlug: string,
): Promise<SeoMeta | undefined> {
  const c = db();
  if (!c) return undefined;
  try {
    const { data, error } = await c
      .from('seo_meta')
      .select('*')
      .eq('entity_type', entityType)
      .eq('entity_slug', entitySlug)
      .maybeSingle();
    if (error || !data) return undefined;
    return mapSeoMeta(data as Record<string, unknown>);
  } catch {
    return undefined;
  }
}

/**
 * Every override at once, keyed by `seoKey`. For callers that need to consult
 * the whole set — the sitemap, which has to know which URLs are noindexed
 * before it can decide what to list.
 *
 * One query for the table rather than one per URL: the sitemap touches every
 * project, post and service, and a per-slug read would turn a single render
 * into three dozen round trips. The response is cached for 5 minutes by the
 * same `revalidate` on the client's fetch, so the cost is one request per
 * revalidation window.
 */
export async function getSeoMap(): Promise<Map<string, SeoMeta>> {
  const c = db();
  if (!c) return new Map();
  try {
    const { data, error } = await c.from('seo_meta').select('*');
    if (error || !data) return new Map();
    return new Map(
      data.map((row) => [
        seoKey(row.entity_type as SeoEntityType, String(row.entity_slug)),
        mapSeoMeta(row as Record<string, unknown>),
      ]),
    );
  } catch {
    return new Map();
  }
}
