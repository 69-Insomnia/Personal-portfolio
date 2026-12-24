import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Clock } from 'lucide-react';
import { ArticleBody } from '@/components/common/ArticleBody';
import { AuthorByline } from '@/components/common/AuthorByline';
import { AuthorCard } from '@/components/common/AuthorCard';
import { BlogCard } from '@/components/cards/BlogCard';
import { ImageLightbox } from '@/components/common/ImageLightbox';
import { JsonLd } from '@/components/common/JsonLd';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { PageHeader } from '@/components/common/PageHeader';
import { RelatedBlock } from '@/components/common/RelatedBlock';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { RevealText } from '@/components/ui/RevealText';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { blogPosts, getPostBySlug } from '@/data/blog';
import { unlistedPosts } from '@/data/blog-unlisted';
import { getImageAlt, getPost, getPosts, getProjects, getRedirect, getSeo, getServices, getSiteSettings } from '@/lib/content';
import { relatedToPost } from '@/lib/related';
import Link from 'next/link';
import { POST_ANCHOR_OVERRIDE, POST_PRIMARY_SERVICE, SERVICE_ANCHORS } from '@/data/service-anchors';
import { AnswerBlock, FaqBlock, StatBlock } from '@/components/common/GeoBlocks';
import { articleNode, customJsonLdNodes, definedTermNodes, definedTermSetNode, faqPageNode, webPageNode } from '@/lib/structured-data';
import { postSEO, site } from '@/data/seo';
import { buildMetadata } from '@/utils/metadata';
import { postImageAlt } from '@/utils/images';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const live = await getPosts();
  const slugs = new Set([...blogPosts.map((p) => p.slug), ...unlistedPosts.map((p) => p.slug), ...live.map((p) => p.slug)]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [live, meta] = await Promise.all([getPost(slug), getSeo('post', slug)]);
  const post = live ?? getPostBySlug(slug);
  if (!post) {
    // `notFound()` renders the root boundary, which sends its own `noindex`.
    return { title: 'Article Not Found', robots: { index: false, follow: false } };
  }
  return buildMetadata(postSEO(post, meta), await getSiteSettings());
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const live = await getPost(slug);
  const post = live ?? getPostBySlug(slug);

  if (!post) {
    // See the note in `work/[slug]`: the redirect lookup only runs once the
    // slug has already failed to resolve, so valid URLs pay nothing for it.
    const target = await getRedirect(`/blog/${slug}`);
    if (target) permanentRedirect(target);
    notFound();
  }

  /**
   * Resolved from the repo's static file while the database is healthy, which
   * means the slug was renamed in the admin and `on_slug_change` logged a 308
   * for the old address — which the static fallback would otherwise shadow.
   * See the longer note in `services/[slug]` for the production case that
   * exposed this.
   *
   * Only reached when the database returned rows but not this slug, so an
   * article whose row exists still costs no extra query.
   */
  if (!live) {
    const target = await getRedirect(`/blog/${slug}`);
    if (target) permanentRedirect(target);
  }

  const [allPosts, allServices, allProjects, coverAlt, seoMeta] = await Promise.all([
    getPosts(),
    getServices(),
    getProjects(),
    // `undefined` for anything committed to `public/` — see `getImageAlt`.
    getImageAlt(post.image),
    // Cached by the same `revalidate` as the reads above — see `work/[slug]`.
    getSeo('post', post.slug),
  ]);

  const related = allPosts
    .filter((item) => item.slug !== post.slug && item.category === post.category)
    .concat(
      allPosts.filter((item) => item.slug !== post.slug && item.category !== post.category),
    )
    .slice(0, 2);

  const primarySlug = POST_PRIMARY_SERVICE[post.slug];
  const primaryService = primarySlug && SERVICE_ANCHORS[primarySlug]
    ? {
        slug: primarySlug,
        ...SERVICE_ANCHORS[primarySlug],
        anchor: POST_ANCHOR_OVERRIDE[post.slug] ?? SERVICE_ANCHORS[primarySlug].anchor,
      }
    : null;
  const { services: relatedServices, projects: relatedProjects } = relatedToPost(post.slug, {
    services: allServices,
    projects: allProjects,
  });

  /**
   * The extra graph nodes, all optional — see the same pattern in
   * `services/[slug]`. The article node is always emitted; these two appear
   * only once the admin has filled in the fields behind them.
   */
  const terms = seoMeta?.entitySignals?.definedTerms;
  const pageNode = webPageNode({
    url: `${site.url}/blog/${post.slug}`,
    name: post.title,
    mainEntityId: `${site.url}/blog/${post.slug}/#article`,
    signals: seoMeta?.entitySignals,
    aiAnswer: seoMeta?.aiAnswer,
  });
  const articleFaqs = seoMeta?.faqs?.length
    ? seoMeta.faqs
    : post.faqs ?? [{ question: `What does “${post.title}” explain?`, answer: post.excerpt }];
  const faqNode = faqPageNode(articleFaqs, `${site.url}/blog/${post.slug}`);

  return (
    <article>
      {/* The breadcrumb trail is rendered by `PageHeader` below, which emits
          its own `BreadcrumbList`. Passing one here as well would publish the
          same trail twice. */}
      <JsonLd
        graph={[
          articleNode(post),
          ...(pageNode ? [pageNode] : []),
          ...definedTermNodes(terms),
          ...(terms?.length ? [definedTermSetNode()] : []),
          ...(faqNode ? [faqNode] : []),
          ...customJsonLdNodes(seoMeta?.customJsonLd),
        ]}
      />
      <PageHeader
        label={post.category}
        badge={post.isPlaceholder ? <PlaceholderBadge /> : null}
        breadcrumb={[
          { name: 'Home', path: '/' },
          { name: 'Blogs', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        title={post.title}
        meta={
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <AuthorByline post={post} />
            <span aria-hidden className="h-px w-4 bg-line" />
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} aria-hidden />
              {post.readingTime}
            </span>
          </div>
        }
        description={post.excerpt}
      />

      <Container className="mt-10 md:mt-14">
        <ImageLightbox
          src={post.image}
          alt={postImageAlt(post, coverAlt)}
          sizes="(max-width: 1200px) 100vw, 1100px"
        />
      </Container>

      <Container className="py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel label="Article" />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-8 lg:col-start-5">
            {primaryService ? (
              <p className="rounded-card border border-accent/30 bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink">
                Need this done for your business? See my service page:{' '}
                <Link
                  href={`/services/${primaryService.slug}`}
                  className="font-semibold underline decoration-accent/50 underline-offset-2 hover:text-accent"
                >
                  {primaryService.anchor}
                </Link>
                , based in Kathmandu, with what is included and the prices.
              </p>
            ) : null}
            <ArticleBody content={post.content ?? []} />

            {/* The quotable passage, when one has been written — rendered
                outside `Reveal` so it is present in the raw HTML that
                non-JavaScript crawlers receive. */}
            {seoMeta?.aiAnswer ? (
              <div className="mt-2">
                <AnswerBlock answer={seoMeta.aiAnswer} />
              </div>
            ) : null}

            {/* Sourced statistics. The audit measured zero figures across all
                three posts and named that the single biggest reason a page gets
                passed over for AI citation. */}
            {seoMeta?.stats?.length ? (
              <div className="mt-6">
                <StatBlock stats={seoMeta.stats} />
              </div>
            ) : null}

            {post.tags && post.tags.length > 0 ? (
              <Reveal>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-6">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="chip"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            ) : null}

            {/* Visible Q&A and its matching FAQPage node are built from the
                same array; FAQ rich results are retired, but the content
                remains useful to readers and answer engines. */}
            {articleFaqs.length ? (
              <div className="mt-8">
                <FaqBlock faqs={articleFaqs} title="Questions about this article" />
              </div>
            ) : null}

            {/* The author card closes the article — face, role and links at
                the moment a reader finishes, before the related blocks ask
                them to go somewhere else. Same raw-HTML treatment as the FAQ
                above: no `Reveal`, so a crawler sees it without scripts. */}
            <AuthorCard />
          </div>
        </div>
      </Container>

      {/* The services this article argues for, and the project it came out of.
          An article that makes a technical claim and never links to the work
          behind it reads as opinion; the edge to the case study is what makes
          it first-hand. */}
      <RelatedBlock
        kind="services"
        label="Services"
        title="Work With Me On This"
        items={relatedServices}
      />
      <RelatedBlock
        kind="projects"
        label="Case Study"
        title="The Work Behind This Article"
        items={relatedProjects}
      />

      {related.length > 0 ? (
        <Section className="border-t border-line">
          <Container>
            <SectionLabel label="Keep Reading" />
            <RevealText as="h2" text="Related Articles" className="mt-5 text-h3" />
            <div className="mt-8 grid gap-x-4 gap-y-10 md:grid-cols-2">
              {related.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section className="border-t border-line bg-subtle">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="max-w-xl font-display text-h3">
            Want to talk about a similar project?
          </h2>
          <Button href="/contact" size="lg" showArrow>
            Start a Conversation
          </Button>
        </Container>
      </Section>
    </article>
  );
}
