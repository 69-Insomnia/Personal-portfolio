import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AnswerBlock, FaqBlock } from '@/components/common/GeoBlocks';
import { JsonLd } from '@/components/common/JsonLd';
import { PageHeader } from '@/components/common/PageHeader';
import { IntegrationLogo, PlatformLogo } from '@/components/common/PlatformLogo';
import { IncludedIcon } from '@/components/common/IncludedIcon';
import { INTEGRATIONS_BY_PLATFORM, INTEGRATION_DETAILS } from '@/data/platform-integrations';
import Image from 'next/image';
import { profile } from '@/data/profile';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { PLATFORM_FAQS, PLATFORM_SLUG, WEB_FAQS, WEB_KEYWORD_FAQS, techBlocks } from '@/data/platform-services';
import {
  ABOUT_SHORT,
  WEB_ABOUT_SHORT,
  MONTHLY_SERVICES,
  PLATFORM_BLURB,
  PACKAGES_BY_PLATFORM,
  formatPrice,
} from '@/data/platform-pricing';
import { site } from '@/data/seo';
import { faqPageNode, webPageNode } from '@/lib/structured-data';
import { getSiteSettings } from '@/lib/content';
import { buildMetadata } from '@/utils/metadata';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SEO: Record<string, { title: string; description: string; h1: string; match: RegExp }> = {
  shopify: {
    title: 'Shopify Developer in Nepal | Shopify Store Development Kathmandu',
    description:
      'Shopify developer in Nepal and Kathmandu. Custom Shopify stores with eSewa, Khalti and cash on delivery, SEO-ready collections and fast mobile pages.',
    h1: 'Shopify Developer in Nepal',
    match: /shopify/i,
  },
  woocommerce: {
    title: 'WooCommerce Developer in Nepal | WooCommerce Store Development Kathmandu',
    description:
      'WooCommerce developer in Nepal and Kathmandu. eSewa, Khalti and Fonepay integration, custom checkout and delivery rules, fast hosting and SEO setup.',
    h1: 'WooCommerce Developer in Nepal',
    match: /woocommerce/i,
  },
  wordpress: {
    title: 'WordPress Developer in Nepal | WordPress Website Development Kathmandu',
    description:
      'WordPress developer in Nepal and Kathmandu. Fast, SEO-ready business and content websites that your team can edit without a developer.',
    h1: 'WordPress Developer in Nepal',
    match: /wordpress/i,
  },
  react: {
    title: 'React Developer in Nepal | React Web App Development Kathmandu',
    description:
      'React developer in Nepal and Kathmandu. Fast web apps, dashboards and interactive tools with clean API integration. Packages from NPR 30,000.',
    h1: 'React Developer in Nepal',
    match: /react/i,
  },
  nextjs: {
    title: 'Next.js Developer in Nepal | SEO-Friendly Website Development Kathmandu',
    description:
      'Next.js developer in Nepal and Kathmandu. Fast, SEO-ready websites, blogs and online stores with server-rendered pages. Packages from NPR 30,000.',
    h1: 'Next.js Developer in Nepal',
    match: /next\.?js/i,
  },
  nodejs: {
    title: 'Node.js Developer in Nepal | Backend & API Development Kathmandu',
    description:
      'Node.js developer in Nepal and Kathmandu. Backends, APIs, eSewa and Khalti payment integration, SMS and automation. Packages from NPR 30,000.',
    h1: 'Node.js Developer in Nepal',
    match: /node\.?js/i,
  },
  laravel: {
    title: 'Laravel Developer in Nepal | PHP Web Application Development Kathmandu',
    description:
      'Laravel and PHP developer in Nepal and Kathmandu. Admin panels, CRMs and business systems with user roles and reports. Packages from NPR 30,000.',
    h1: 'Laravel Developer in Nepal',
    match: /laravel|php/i,
  },
};

export function generateStaticParams() {
  return techBlocks.map((block) => ({ slug: block.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const seo = SEO[slug];
  if (!seo) return { title: 'Not Found', robots: { index: false, follow: false } };
  const settings = await getSiteSettings();
  return buildMetadata(
    {
      title: seo.title,
      description: seo.description,
      canonical: `${site.url}/technologies/${slug}`,
    },
    settings,
  );
}

export default async function TechnologyPage({ params }: PageProps) {
  const { slug } = await params;
  const block = techBlocks.find((item) => item.id === slug);
  const seo = SEO[slug];
  if (!block || !seo) notFound();

  const url = `${site.url}/technologies/${slug}`;
  const isWeb = block.group === 'web';
  const faqs = (isWeb ? [...WEB_FAQS, ...WEB_KEYWORD_FAQS] : PLATFORM_FAQS).filter(
    (faq) => seo.match.test(faq.question) || (isWeb && /cost|price/i.test(faq.question)),
  );
  const parent = isWeb
    ? { name: 'Web Development', path: '/services/web-development' }
    : { name: 'Shopify, WooCommerce & WordPress', path: `/services/${PLATFORM_SLUG}` };
  const faqNode = faqPageNode(faqs, url);
  const others = techBlocks.filter((item) => item.id !== slug && item.group === block.group);
  const packages = PACKAGES_BY_PLATFORM[slug] ?? [];
  const integrations = INTEGRATIONS_BY_PLATFORM[slug];
  const blurb = PLATFORM_BLURB[slug];
  const answer = blurb
    ? `${profile.name} is ${blurb.place}. He sets up ${blurb.sets}. ${block.title} packages start at ${formatPrice(packages[0]?.npr ?? 0)} and advanced builds start from ${formatPrice(packages[packages.length - 1]?.npr ?? 0, true)}. Based in Kathmandu, he works with businesses across Nepal.`
    : undefined;
  const pageNode = webPageNode({ url, name: seo.h1, aiAnswer: answer });
  const offers = packages.map((pack) => ({
    '@type': 'Offer',
    name: `${block.title}: ${pack.name}`,
    description: pack.included,
    price: pack.npr,
    priceCurrency: 'NPR',
    url,
  }));
  const serviceSchema = {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: seo.h1,
    serviceType: block.title,
    url,
    areaServed: [
      { '@type': 'Country', name: 'Nepal' },
      { '@type': 'City', name: 'Kathmandu' },
    ],
    provider: { '@type': 'Person', name: 'Dipendra Guragain' },
    offers,
  };

  return (
    <article>
      <JsonLd
        graph={[serviceSchema, ...(pageNode ? [pageNode] : []), ...(faqNode ? [faqNode] : [])]}
      />
      <PageHeader
        label="Technology"
        breadcrumb={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          parent,
          { name: seo.h1, path: `/technologies/${slug}` },
        ]}
        title={seo.h1}
        description={block.detail.heading}
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <PlatformLogo id={block.id} className="h-14 w-14" />
              <p className="mt-4 font-mono text-[0.625rem] font-medium uppercase tracking-[0.12em] text-accent">
                {block.eyebrow}
              </p>
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <h2 className="max-w-2xl font-display text-h3">{block.title}</h2>
              {answer ? (
                <div className="mt-5">
                  <AnswerBlock answer={answer} />
                </div>
              ) : null}
              <div className="mt-5 flex flex-col gap-4">
                {block.detail.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="max-w-2xl leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/contact" size="lg" showArrow>
                  {block.linkLabel}
                </Button>
              </div>
              {blurb && packages.length ? (
                <div className="mt-6 max-w-2xl overflow-hidden rounded-card border border-line bg-surface">
                  <div className="flex items-start gap-4 p-5">
                    <Image
                      src={profile.avatar}
                      alt={profile.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 shrink-0 rounded-control border border-line object-cover"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-ink">{profile.name}</p>
                      <p className="text-xs font-medium text-accent">
                        {block.eyebrow.replace(' in Nepal', '')} · Kathmandu, Nepal
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {profile.name} is {blurb.place}. He sets up {blurb.sets}.
                      </p>
                    </div>
                  </div>
                  <ul className="flex flex-wrap gap-2 px-5 pb-4">
                    {block.highlights.map((point) => (
                      <li
                        key={point}
                        className="rounded-full bg-subtle px-3 py-1 text-xs font-medium text-ink"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                  <dl className="grid grid-cols-2 divide-x divide-line border-t border-line bg-subtle">
                    <div className="px-5 py-3">
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
                        Starting price
                      </dt>
                      <dd className="font-display text-lg font-semibold text-ink">
                        {formatPrice(packages[0].npr)}
                      </dd>
                    </div>
                    <div className="px-5 py-3">
                      <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
                        Advanced builds
                      </dt>
                      <dd className="font-display text-lg font-semibold text-ink">
                        {formatPrice(packages[packages.length - 1].npr, true)}
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : null}
            </div>
          </div>

          {integrations ? (
            <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel label="Integrations" />
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <h2 className="max-w-2xl font-display text-h3">{integrations.heading}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {integrations.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col rounded-card border border-line bg-surface p-4 transition-shadow hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <IntegrationLogo id={item.id} className="h-10 w-10 shrink-0" />
                        <p className="text-sm font-semibold text-ink">{item.name}</p>
                      </div>
                      <p className="mt-3 text-[0.8125rem] leading-snug text-ink">{item.text}</p>
                      <ul className="mt-3 flex flex-col gap-1.5 border-t border-line pt-3">
                        {(INTEGRATION_DETAILS[item.id] ?? []).map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-xs leading-snug text-muted"
                          >
                            <span aria-hidden className="text-accent">✓</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-snug text-faint">
                  I set these up and test them with a real order, so the numbers you see are correct.
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel label="What's Included" />
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <ul className="grid gap-3 sm:grid-cols-2">
                {block.detail.included.map((item) => (
                  <li key={item.title} className="rounded-card border border-line bg-surface p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-control bg-subtle text-accent">
                      <IncludedIcon title={item.title} />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-ink">{item.title}</p>
                    <p className="mt-1 text-[0.8125rem] leading-snug text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel label="How It Works" />
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <ol className="flex flex-col gap-3">
                {block.detail.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3 text-sm leading-snug text-muted">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-subtle font-mono text-xs font-semibold text-ink">
                      {index + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <p className="rounded-control bg-subtle px-4 py-3 text-sm leading-snug text-ink">
                  <strong className="font-semibold">Best for:</strong> {block.detail.bestFor}
                </p>
                <p className="rounded-control bg-subtle px-4 py-3 text-sm leading-snug text-ink">
                  <strong className="font-semibold">Not the best fit:</strong> {block.detail.notFor}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel label="What I Need From You" />
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {block.detail.requirements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded-card border border-line bg-surface p-3 text-[0.8125rem] leading-snug text-muted"
                  >
                    <span aria-hidden className="text-accent">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel label="Pricing" />
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <h2 className="font-display text-h3">{seo.h1.replace(' in Nepal', '')} pricing in Nepal</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {packages.map((pack) => (
                  <div key={pack.name} className="rounded-card border border-line bg-surface p-4">
                    <p className="text-sm font-semibold text-ink">{pack.name}</p>
                    <p className="mt-1 font-display text-xl font-semibold text-ink">
                      {formatPrice(pack.npr, pack.open)}
                    </p>
                    <p className="mt-2 text-[0.8125rem] leading-snug text-muted">{pack.included}</p>
                  </div>
                ))}
              </div>
              <h3 className="mt-8 font-display text-lg font-semibold">Monthly services</h3>
              <ul className="mt-3 divide-y divide-line rounded-card border border-line bg-surface">
                {MONTHLY_SERVICES.map((item) => (
                  <li key={item.name} className="flex items-center justify-between px-4 py-3 text-sm">
                    <span className="text-muted">{item.name}</span>
                    <span className="font-semibold text-ink">{formatPrice(item.npr)} / month</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-snug text-faint">
                Prices are in Nepali rupees. The final fixed price is confirmed before the build starts.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel label="About Me" />
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <p className="max-w-2xl text-lead text-ink">{isWeb ? WEB_ABOUT_SHORT : ABOUT_SHORT}</p>
            </div>
          </div>

          {faqs.length ? (
            <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel label="Questions" />
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <FaqBlock faqs={faqs} title={`Questions about ${block.title}`} />
              </div>
            </div>
          ) : null}

          <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel label="Also Available" />
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <ul className="flex flex-col gap-3 sm:flex-row">
                {others.map((item) => (
                  <li key={item.id} className="flex-1">
                    <Link
                      href={`/technologies/${item.id}`}
                      className="flex items-center gap-3 rounded-card border border-line bg-surface p-4 transition-all hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <PlatformLogo id={item.id} className="h-9 w-9 shrink-0" />
                      <span className="text-sm font-semibold text-ink">{item.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={parent.path}
                className="mt-6 inline-block text-sm font-semibold text-ink transition-colors hover:text-accent"
              >
                ← Back to {parent.name}
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </article>
  );
}
