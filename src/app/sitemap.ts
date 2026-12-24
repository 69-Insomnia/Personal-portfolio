import type { MetadataRoute } from 'next';
import { techBlocks } from '@/data/platform-services';
import { site } from '@/data/seo';
import { staticPages } from '@/data/static-pages';
import { unlistedPosts } from '@/data/blog-unlisted';
import { getPosts, getProjects, getSeoMap, getServices, seoKey } from '@/lib/content';
import { isoDate } from '@/utils/dates';

/**
 * Rendered per request, not cached.
 *
 * This route used to export `revalidate = 300`, and on Vercel that froze it
 * rather than refreshing it: the response `Age` climbed past the window for
 * hours while every page route revalidated normally, and
 * `revalidatePath('/sitemap.xml')` returned 200 without resetting it — a URL
 * added to the database reached every page on the site but never the sitemap.
 * The failure is silent by design (a background revalidation that errors just
 * keeps serving the last good copy), so the only symptom was a sitemap that
 * quietly disagreed with the site it maps.
 *
 * A sitemap is the one route where freshness beats caching: crawlers fetch it
 * rarely, the underlying reads in `content.ts` are already deduplicated and
 * cached for five minutes by the client's fetch, and a stale sitemap reports
 * "Submitted URL not found" or omits live pages — both worse than paying for
 * a render that happens a few times a day.
 */
export const dynamic = 'force-dynamic';

/**
 * The sitemap lists exactly what the site can actually serve *and* wants
 * indexed, and dates each entry from its real last edit.
 *
 * **Only live URLs.** This used to build its slug list by taking the union of
 * the slugs in `src/data` and the slugs in Supabase. Those two are not always
 * the same set: `readAll` filters on `published = true`, and every page reads
 * through the same filter, so a project unpublished in the database has no
 * page. The union listed it anyway, which submits a URL that returns 404 — the
 * thing Search Console reports as "Submitted URL not found". Reading through
 * the same functions the pages use removes the possibility, because there is
 * now one definition of what exists rather than two.
 *
 * **Only URLs that want indexing.** This is the part `seo_meta` made
 * necessary. Being live and being indexable stopped being the same question
 * the moment a page could carry `noindex`, and both exclusions below are cases
 * where listing a URL would contradict what the page itself says:
 *
 *  - `noindex` — submitting a URL that is marked noindex asks Google to index
 *    something the page has explicitly refused. Search Console reports it as
 *    an error, and it is the most common way a sitemap starts producing
 *    warnings rather than coverage.
 *  - A `canonical_override` pointing elsewhere — the page has told Google its
 *    real copy lives at another URL, usually on another domain. Listing this
 *    copy here asks for it to be treated as the original, which is the exact
 *    opposite of what its canonical says.
 *
 * **Real dates.** Every entry used to carry `lastModified: new Date()`, the
 * build time. That is not a lie a crawler can detect directly, but it makes the
 * field worthless: `lastmod` is only worth reading if it changes when the
 * content changes, and a value that is always "just now" teaches Google to
 * ignore it. Supabase maintains a real `updated_at` per row (the
 * `touch_updated_at` trigger in `supabase/combined.sql`), and blog posts carry
 * a publish date even on the static fallback.
 *
 * Where no real date exists the property is omitted rather than guessed, which
 * is the documented-correct thing to do — `lastmod` is optional, and an
 * inaccurate one is worse than an absent one. A project rendered from the
 * static fallback has no edit history at all; it carries only a four-digit
 * `year`, and expanding that to `YYYY-01-01` would assert a specific day the
 * data never claimed.
 *
 * `changeFrequency` and `priority` are left as they were. Google ignores both,
 * so changing them would be churn for its own sake.
 */

/**
 * The routes that have no database table, paired with the stable name
 * `seo_meta` uses to attach overrides to them (`entity_type = 'page'`).
 *
 * Defined in `src/data/static-pages.ts` rather than here, so `/admin/seo/pages`
 * can list the same seven pages without importing a Next.js metadata route
 * from a component. See that file for why the slug is a name and not a URL
 * fragment.
 */

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts, services, seo] = await Promise.all([
    getProjects(),
    getPosts(),
    getServices(),
    getSeoMap(),
  ]);

  /**
   * True when this URL should stay out of the sitemap.
   *
   * A missing entry means "no `seo_meta` row", which is the normal state for a
   * page nobody has opened in the admin panel — and it has to resolve to
   * *included*, because that is what the site did before this table existed.
   * `getSeoMap` returns an empty map when the database is unreachable, so the
   * same fallback covers a backend outage: the sitemap degrades to listing
   * everything published, which is exactly the previous behaviour.
   */
  const normaliseCanonical = (value: string): string => {
    try {
      const url = new URL(value);
      const path = url.pathname.replace(/\/+$/, '') || '/';
      return `${url.origin.toLowerCase()}${path}${url.search}${url.hash}`;
    } catch {
      return value.trim().replace(/\/+$/, '');
    }
  };

  const excluded = (
    type: 'project' | 'post' | 'service' | 'page',
    slug: string,
    expectedUrl: string,
  ): boolean => {
    const meta = seo.get(seoKey(type, slug));
    const canonicalOverride = meta?.canonicalOverride;
    const canonicalPointsElsewhere =
      canonicalOverride !== undefined &&
      normaliseCanonical(canonicalOverride) !== normaliseCanonical(expectedUrl);
    return Boolean(meta?.noindex || canonicalPointsElsewhere);
  };

  /**
   * `lastModified` is left off entirely when there is no real date, rather than
   * set to `undefined` — a present-but-undefined key serialises differently
   * depending on the renderer.
   */
  const stamped = (lastModified: string | undefined): { lastModified?: string } =>
    lastModified ? { lastModified } : {};

  const staticRoutes = staticPages.filter(
    ({ path, slug }) => !excluded('page', slug, `${site.url}${path}`),
  ).map(({ path, slug, priority }) => ({
    url: `${site.url}${path}`,
    /**
     * The row's own `updated_at` — a real edit date maintained by the
     * `touch_seo_meta` trigger, so it changes when the page's metadata
     * actually changes rather than on every build. Only pages that have a
     * `seo_meta` row carry it, which is the same honesty rule the rest of
     * this file follows: no date, no `lastmod`.
     */
    ...stamped(seo.get(seoKey('page', slug))?.updatedAt),
    changeFrequency: 'monthly' as const,
    priority,
  }));

  const projectRoutes = projects
    .filter(
      (project) =>
        !excluded('project', project.slug, `${site.url}/work/${project.slug}`),
    )
    .map((project) => ({
      url: `${site.url}/work/${project.slug}`,
      ...stamped(isoDate(project.updatedAt)),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

  const serviceRoutes = services
    .filter(
      (service) =>
        !excluded('service', service.slug, `${site.url}/services/${service.slug}`),
    )
    .map((service) => ({
      url: `${site.url}/services/${service.slug}`,
      ...stamped(isoDate(service.updatedAt)),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

  // Unlisted posts have no link on the site, so this is how crawlers find them.
  const postRoutes = [...posts, ...unlistedPosts]
    .filter((post) => !excluded('post', post.slug, `${site.url}/blog/${post.slug}`))
    .map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      // An edited post dates from its edit; an untouched one from publication.
      ...stamped(isoDate(post.updatedAt) ?? isoDate(post.date)),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }));

  // From the same list the technology route renders, so a new platform page
  // cannot be missing here, and dated only where its copy carries a real date.
  const technologyRoutes = techBlocks.map((block) => ({
    url: `${site.url}/technologies/${block.id}`,
    ...stamped(block.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...serviceRoutes, ...technologyRoutes, ...postRoutes];
}
