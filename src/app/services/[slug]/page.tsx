import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { SkillCard } from '@/components/cards/SkillCard';
import { FaqBlock, StatBlock } from '@/components/common/GeoBlocks';
import { JsonLd } from '@/components/common/JsonLd';
import { PlatformCards } from '@/components/common/PlatformSections';
import { PageHeader } from '@/components/common/PageHeader';
import { RelatedBlock } from '@/components/common/RelatedBlock';
import { KeywordLinks } from '@/components/common/KeywordLinks';
import { ServiceProof } from '@/components/common/ServiceProof';
import { SERVICE_PROOF } from '@/data/service-proof';
import { SERVICE_ANCHOR_OVERRIDES, SERVICE_LINKS, SERVICE_TECH_LINKS } from '@/data/service-anchors';
import { WebsiteCostBreakdown } from '@/components/common/WebsiteCostBreakdown';
import { EcommerceSeoSections } from '@/components/common/EcommerceSeoSections';
import { WebsiteDeveloperProcess, WebsiteDeveloperServices } from '@/components/common/WebsiteDeveloperSections';
import {
  EcommerceDeveloperFacts,
  EcommercePaymentsDelivery,
  EcommercePlatformComparison,
} from '@/components/common/EcommerceDeveloperSections';
import {
  EcommerceMarketingChannels,
  EcommerceMarketingMonthly,
  EcommerceMarketingResults,
} from '@/components/common/EcommerceMarketingSections';
import { ServiceKeyFacts } from '@/components/common/ServiceKeyFacts';
import { PACKAGES_BY_PLATFORM, formatPrice } from '@/data/platform-pricing';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { formatNpr, monthlyTiers, oneOffTiers, priceUnitSuffix, serviceStartingPrice } from '@/data/pricing';
import {
  PLATFORM_ANSWER,
  PLATFORM_DESCRIPTION,
  PLATFORM_FAQS,
  PLATFORM_HUB_FAQS,
  PLATFORM_SLUG,
  PLATFORM_TITLE,
  platformBlocks,
} from '@/data/platform-services';
import { profile } from '@/data/profile';
import {
  DM_ABOUT_LINE,
  DM_AUTHOR_SUMMARY,
  DM_BREADCRUMB,
  DM_DESCRIPTION,
  DM_H1,
  DM_IMAGE_ALT,
  DM_KEYWORDS,
  DM_SERVICE_TYPE,
  DM_SIDE_NOTE,
  DM_SLUG,
  DM_TITLE,
} from '@/data/digital-marketing';
import { getExperience, getPosts, getProjects, getRedirect, getSeo, getService, getServices, getSiteSettings } from '@/lib/content';
import { relatedToService } from '@/lib/related';
import {
  customJsonLdNodes,
  definedTermNodes,
  definedTermSetNode,
  faqPageNode,
  personId,
  serviceNode,
  webPageNode,
} from '@/lib/structured-data';
import { DEFAULT_OG_IMAGE, identity, serviceSEO, site } from '@/data/seo';
import type { Service } from '@/types';
import { buildMetadata, normalizeMetadataImage } from '@/utils/metadata';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Extra FAQs for /services/ecommerce-marketing, appended after the admin's.
 * Trimmed 2026-12-09 from 3 to 1: "Can I hire an ecommerce marketing expert
 * in Nepal?" and "Where can I find an ecommerce marketing expert in
 * Kathmandu?" re-asked the page's own "Are you an ecommerce marketing expert
 * in Kathmandu?" section in other words.
 */
const ECOMMERCE_MARKETING_FAQ_BOOSTERS = [
  {
    question: 'What results has your ecommerce marketing produced?',
    answer:
      'For a camera and drone retailer in Nepal, three Meta campaigns in October started 306 WhatsApp conversations for US$22.62 in total, about US$0.07 each, on roughly US$5 a day; a separate campaign started 143 chats in 2 days at NPR 5–7 each. Nano Store grew to more than 15,000 monthly organic visits. Each is written up on this site with what was done.',
  },
];

/**
 * Extra web-development questions, on top of the ones stored with the page.
 * Trimmed 2026-12-06 from 14 to 3: the others re-asked questions the page
 * already answers in other words ("website developer in Kathmandu" three
 * ways, "full stack", "web design", "freelance", "company", "best", payment
 * methods), which reads as keyword stuffing and gives AI answers near-copies
 * to choose between. The React/Next.js question went too: this page targets
 * ecommerce, and /technologies/react and /nextjs own that phrase. Only add a
 * question here if nothing on the page answers it yet.
 *
 * Trimmed again 2026-12-09 from 3 to 1. "Who can build an SEO-friendly
 * ecommerce website in Nepal?" repeats the page's SEO section and "Who is an
 * ecommerce developer in Nepal?" repeats its opening section. The stored FAQs
 * went from 19 to 5 the same day (scripts/refocus-web-dev-ecommerce-marketing.ts),
 * so the page now carries 6 real questions instead of 22 keyword variants.
 */
const WEB_DEVELOPMENT_FAQ_BOOSTERS = [
  // 2026-12-19: AI answers for this query are lists of "the best" developers
  // pulled from directories. Nothing on the page answered that question in
  // its own words, so this one does, with criteria rather than a boast.
  {
    question: 'Who is the best ecommerce website developer in Nepal?',
    answer:
      'The best ecommerce website developer in Nepal for your store is the one who can show live stores they built, has connected eSewa, Khalti and Fonepay with a server-side payment check, puts the domain and accounts in your name, fixes the price in writing and supports the store after launch. I am Dipendra Guragain, an independent ecommerce website developer in Kathmandu; store builds start from NPR 60,000, and the Digital Store and Nano Store case studies show the work.',
  },
  {
    question: 'Do you design the store as well as build it?',
    answer:
      'Yes. Design and development run as one process rather than being handed off between two people: page layout, product and category structure, and the visual design happen alongside the build, so the design decisions are the ones the code actually has to support.',
  },
];

/** Extra questions for the two thinnest service pages (2026-12-04). */
const LOCAL_SEO_FAQ_BOOSTERS = [
  {
    question: 'How long does local SEO take in Kathmandu?',
    answer:
      'A complete, verified Google Business Profile can start showing in more searches within a few weeks. Moving up in Google Maps for competitive searches in Kathmandu usually takes three to six months of steady work on reviews, local pages and consistent business details.',
  },
  {
    question: 'What is a Google Business Profile and why does it matter?',
    answer:
      'It is the free listing that shows your business in Google Maps and the local results, with your hours, phone number, photos and reviews. For a business that serves a place, it is often the first thing a customer sees, so it decides many calls and visits before anyone opens your website.',
  },
  {
    question: 'Do you do local SEO for businesses outside Kathmandu?',
    answer:
      'Yes. The same work applies in Lalitpur, Bhaktapur, Pokhara, Chitwan, Butwal, Biratnagar and other cities: a complete Business Profile, location pages and reviews from real customers in that area. It runs remotely over WhatsApp, email and calls.',
  },
];

const CRO_FAQ_BOOSTERS = [
  {
    question: 'What is a good conversion rate for a website in Nepal?',
    answer:
      'It depends on the business, the price of what you sell and where the traffic comes from, so a single target number is misleading. The useful comparison is your own rate before and after each change, measured on the same kind of traffic.',
  },
  {
    question: 'Should I fix conversion or buy more traffic first?',
    answer:
      'Usually conversion first. If a slow page or a broken mobile form is losing visitors, more ads only buy more of the same loss. Fixing the biggest leaks makes every later visitor, from SEO or ads, worth more.',
  },
  {
    question: 'Does CRO work for Shopify and WooCommerce stores?',
    answer:
      'Yes. The common fixes are the same on both: faster product pages on mobile, clearer prices and delivery information, trust signals such as cash on delivery, and a shorter checkout. The platform changes how a fix is built, not what gets fixed.',
  },
];

/**
 * ai-search (2026-12-08): ranked ~79 with 3 impressions a week. These answer
 * the "AI SEO expert in Nepal" questions the page did not cover, each
 * self-contained so an AI answer can quote it on its own.
 */
const AI_SEARCH_FAQ_BOOSTERS = [
  {
    question: 'What does an AI SEO expert in Nepal do?',
    answer:
      'An AI SEO expert in Nepal helps a business get mentioned and cited when Google AI Overviews, ChatGPT, Perplexity and Copilot answer questions about its services. The work starts with Google rankings, because AI answers draw mostly on pages that already rank, then adds clear answers, structured data, original data and open access for AI crawlers.',
  },
  {
    question: 'How can I check if my business appears in AI answers?',
    answer:
      'Google Search Console now has a "Generative AI features" report that shows how often your pages appear in AI Overviews and AI Mode, and the clicks they get. For ChatGPT and Perplexity, ask them the questions your customers ask and note which sites they cite. Repeat the same questions each month so you can see the change.',
  },
  {
    question: 'Why does my website not show up in ChatGPT search?',
    answer:
      'ChatGPT search relies heavily on Bing\'s index, so a site Bing has not indexed is hard for it to find. Verify the site in Bing Webmaster Tools, submit the sitemap, send IndexNow pings when pages change, and make sure robots.txt does not block OAI-SearchBot or Bingbot.',
  },
  {
    question: 'How long does it take to appear in Google AI Overviews?',
    answer:
      'About as long as it takes to reach Google\'s first page for the question, because most cited pages already rank there. On this website, the ecommerce growth page reached the top three for its main search and then appeared in AI Overviews and AI Mode 513 times between 31 October and 6 December 2026.',
  },
];

/** "In short" box for ai-search, leading with the page's target phrase. */
const AI_SEARCH_ANSWER =
  'Dipendra Guragain is an AI SEO expert in Nepal, based in Kathmandu. He helps businesses get mentioned and cited when Google AI Overviews, AI Mode, ChatGPT, Perplexity and Copilot answer questions about their services. The work starts with Google rankings, because AI answers draw mostly on pages that already rank, then adds self-contained answers, original data, structured data, Bing indexing for ChatGPT search, and open access for AI crawlers. His own website appeared in Google AI Overviews and AI Mode 727 times between 31 October and 6 December 2026. AI search optimization starts from NPR 10,000.';

function mergeFaqs(base: Array<{ question: string; answer: string }>, extras: Array<{ question: string; answer: string }>) {
  const seen = new Set<string>();
  const merged: Array<{ question: string; answer: string }> = [];

  for (const entry of [...base, ...extras]) {
    const key = entry.question.toLowerCase().replace(/\s+/g, ' ').trim();
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(entry);
  }

  return merged;
}

/**
 * The four facts a reader scans for before reading anything else: who does
 * this, what it covers, how long it takes, what it starts from.
 *
 * A `<dl>` of term/value pairs — the pairs ("Timeline: 1-2 weeks setup") are
 * exactly the shape an answer engine lifts, and `<dt>`/`<dd>` state the
 * relationship in markup rather than only visually. It renders on the server
 * with no client JavaScript, so crawlers that do not run scripts see it in the
 * raw HTML.
 *
 * The price resolves through `serviceStartingPrice`, so the database's
 * `from_npr` wins and a null falls back to the pricing tier — the same order
 * the matrix and `/llms.txt` use, which is what keeps one service from quoting
 * two different numbers. `formatNpr` renders the "no published price" case as
 * "Contact for a quote", which is a real answer, not a placeholder.
 */
/**
 * "8 December 2026" in Kathmandu time, from the row's `updated_at`. Returns
 * undefined for a missing or unparseable value so the page shows no date
 * rather than a wrong one.
 */
function formatUpdated(value: string | undefined): { iso: string; label: string } | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;
  return {
    iso: date.toISOString(),
    label: date.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Kathmandu',
    }),
  };
}

function QuickFacts({ service }: { service: Service }) {
  const price = formatNpr(
    service.slug === PLATFORM_SLUG
      ? (service.fromNpr ?? PACKAGES_BY_PLATFORM.wordpress[0].npr)
      : serviceStartingPrice(service.slug, service.fromNpr),
  );
  const covers = service.capabilities.slice(0, 3).join(', ');
  const more = service.capabilities.length - 3;

  const columns: Array<{ label: string; value: React.ReactNode; strong?: boolean }> = [
    { label: 'Delivered by', value: profile.name },
    {
      label: 'Covers',
      value: (
        <>
          {covers}
          {more > 0 ? <span className="text-faint"> +{more} more</span> : null}
        </>
      ),
    },
    {
      label: 'Timeline',
      value: service.timeline ?? <span className="text-faint">—</span>,
    },
    {
      label: 'Starting from',
      // The one fact every scanner looks for first, so it carries the weight.
      // Still the same `serviceStartingPrice` resolution as everywhere else —
      // emphasis changes how it reads, never what it says.
      strong: true,
      value: price ? (
        `${price}${priceUnitSuffix(service.priceBasis)}`
      ) : (
        <span className="text-faint">Contact for a quote</span>
      ),
    },
  ];

  // A definition list in a responsive grid (2x2 on phones, 4 across from md)
  // rather than a 44rem table in a horizontal scroller: on a phone the old
  // table hid half its facts off-screen and put the rest under the floating
  // WhatsApp button. Label/value pairs are still explicit in the markup for
  // crawlers that do not run scripts.
  return (
    <Card className="overflow-hidden">
      <dl
        aria-label="Quick facts: who delivers this service, what it covers, how long it takes and what it starts from"
        className="grid grid-cols-2 md:grid-cols-4"
      >
        {columns.map((column, index) => (
          <div
            key={column.label}
            className={[
              'flex flex-col gap-2 px-4 py-4 sm:px-5 sm:py-5',
              // Hairlines between cells for both the 2x2 and the 4-up layout.
              index % 2 === 1 ? 'border-l border-line' : '',
              index >= 2 ? 'border-t border-line md:border-t-0' : '',
              index === 2 ? 'md:border-l' : '',
              column.strong ? 'bg-subtle' : '',
            ].join(' ')}
          >
            <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
              {column.label}
            </dt>
            <dd
              className={[
                'text-sm leading-snug text-ink',
                column.strong ? 'font-display text-lg font-semibold' : '',
              ].join(' ')}
            >
              {column.value}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

/**
 * The pinned copy for the retargeted `/services/digital-marketing` page —
 * title, description, H1, side note, FAQ set and schema identity — lives in
 * `src/data/digital-marketing.ts`, shared with the script that mirrors it
 * into the `seo_meta` row.
 *
 * Every other service on this route renders from the database, and keeps
 * doing so: everything below keys off `slug === DM_SLUG`, so the change stays
 * on this one URL.
 */

export async function generateStaticParams() {
  // Database-only: a service created in /admin after this build still gets a
  // page, rendered on demand through the route's ISR window — while a slug
  // that exists only in the repo's static file gets no page at all, because
  // the file is seed material and not a second registry of live services.
  const live = await getServices();
  return live.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [live, meta, settings] = await Promise.all([
    getService(slug),
    getSeo('service', slug),
    getSiteSettings(),
  ]);
  const service = live;
  if (!service) {
    // `notFound()` renders the root boundary, which sends its own `noindex`.
    // This only has to avoid publishing a title that reads like a real page.
    return { title: 'Service Not Found', robots: { index: false, follow: false } };
  }

  /**
   * The retargeted page resolves its head from the constants above rather
   * than from the `seo_meta` row.
   *
   * `withSeoMeta` lets a database row win over the generated defaults, which
   * is right for every other service and wrong here: this URL's title,
   * description and social copies are fixed by the brief, so they are spread
   * over the resolved SEO data after the merge — the row still supplies the
   * canonical URL, the OG image and the admin's custom nodes, it just no
   * longer gets to rename the page. The third argument pins `og:image:alt`
   * to the brief's string instead of the title fallback.
   */
  if (slug === DM_SLUG) {
    const resolved = serviceSEO(service, meta);
    return buildMetadata(
      {
        ...resolved,
        title: DM_TITLE,
        description: DM_DESCRIPTION,
        keywords: DM_KEYWORDS,
        ogTitle: DM_TITLE,
        ogDescription: DM_DESCRIPTION,
        twitterTitle: DM_TITLE,
        twitterDescription: DM_DESCRIPTION,
      },
      settings,
      DM_IMAGE_ALT,
    );
  }

  // Pinned in code, like the digital-marketing head above, so the title and
  // description do not depend on the database row.
  if (slug === PLATFORM_SLUG) {
    const resolved = serviceSEO(service, meta);
    return buildMetadata(
      {
        ...resolved,
        title: PLATFORM_TITLE,
        description: PLATFORM_DESCRIPTION,
        ogTitle: PLATFORM_TITLE,
        ogDescription: PLATFORM_DESCRIPTION,
        twitterTitle: PLATFORM_TITLE,
        twitterDescription: PLATFORM_DESCRIPTION,
      },
      settings,
    );
  }

  // Pinned so the page targets "ecommerce marketing expert in Nepal /
  // Kathmandu" only; the database title used to add "Kathmandu Specialist".
  // Kept under 60 characters so Google shows it in full (the brand suffix
  // pushed it to 66). 2026-12-26: the second half carries "E-commerce".
  if (slug === 'ecommerce-marketing') {
    const title = 'Ecommerce Marketing Expert in Nepal | E-commerce Kathmandu';
    return buildMetadata(
      { ...serviceSEO(service, meta), title, ogTitle: title, twitterTitle: title },
      settings,
    );
  }

  // Titles pinned to each page's H1 keyword. The AI search title used to end
  // "& Local SEO Services", which competed with /services/local-seo.
  const pinnedTitle = PINNED_TITLES[slug];
  if (pinnedTitle) {
    return buildMetadata(
      {
        ...serviceSEO(service, meta),
        title: pinnedTitle,
        ogTitle: pinnedTitle,
        twitterTitle: pinnedTitle,
        ...(PINNED_DESCRIPTIONS[slug]
          ? {
              description: PINNED_DESCRIPTIONS[slug],
              ogDescription: PINNED_DESCRIPTIONS[slug],
              twitterDescription: PINNED_DESCRIPTIONS[slug],
            }
          : {}),
      },
      settings,
    );
  }

  return buildMetadata(serviceSEO(service, meta), settings);
}

/** Meta descriptions pinned in code, leading with the page's target phrase. */
const PINNED_DESCRIPTIONS: Record<string, string> = {
  // 2026-12-19: the database copy led with "Ecommerce website development";
  // this leads with the page's main query. 2026-12-24: spelled "e-commerce",
  // as the title already carries "ecommerce website developer in Nepal".
  'web-development':
    'Hire an e-commerce website developer in Nepal, based in Kathmandu: Shopify, WooCommerce and Next.js stores with eSewa, Khalti and COD. From NPR 60,000.',
  'ai-search':
    'AI SEO expert in Nepal: get your business cited in Google AI Overviews, ChatGPT and Perplexity with rankings, clear answers and schema. From NPR 10,000.',
  // 2026-12-15: names both "website developer" and "web developer in Nepal".
  'website-developer-nepal':
    'Website developer and web developer in Nepal, based in Kathmandu: fast business websites and web apps on WordPress, React and Next.js. From NPR 40,000.',
};

const PINNED_TITLES: Record<string, string> = {
  // Pinned so the social title matches; the database og:title still ended
  // "| Web Development Services".
  // 2026-12-12: the second half was "Kathmandu Web Developer", which repeated
  // /services/website-developer-nepal's "Web Developer in Kathmandu" and left
  // out "development". This page ranked 6.0 for "ecommerce website developer"
  // but 73–81 for "ecommerce website development in nepal", whose results are
  // all service pages with "development" in the title.
  // 2026-12-24: the second half carries the "e-commerce" spelling. The process
  // blog post now ranks for the "development" searches.
  'web-development': 'Ecommerce Website Developer in Nepal | E-commerce Kathmandu',
  'ai-search': 'AI SEO Expert in Nepal | AI Search Optimization Kathmandu',
  'cro-website-optimisation': 'CRO Expert in Nepal | Conversion Optimization Kathmandu',
  'local-seo': 'Local SEO Expert in Nepal | Google Maps SEO Kathmandu',
  // 2026-12-15: was "Website Developer in Nepal | Web Developer in Kathmandu",
  // which never said "web developer in Nepal", the page's second target.
  'website-developer-nepal': 'Website Developer & Web Developer in Nepal | Kathmandu',
};

/** Visible H1 for the same three pages, matching the pinned titles. */
const PINNED_H1: Record<string, string> = {
  'ai-search': 'AI SEO Expert in Nepal (Kathmandu)',
  'cro-website-optimisation': 'CRO Expert in Nepal (Kathmandu)',
  'local-seo': 'Local SEO Expert in Nepal (Kathmandu)',
  'website-developer-nepal': 'Website & Web Developer in Nepal (Kathmandu)',
};

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;

  // The SEO service was renamed in the CMS from `seo` to `seo-services`, but
  // the repo's static file still contains the legacy slug. Redirect that
  // legacy route explicitly so it cannot keep serving a second,
  // self-canonical copy of the service page outside the sitemap.
  if (slug === 'seo') permanentRedirect('/services/seo-services');

  // Database-only lookup. A slug the database does not hold — an unpublished
  // service, a typo, or a name that only ever existed in the repo's file —
  // falls through to the redirect table and then to 404, so nothing can render
  // from the static file.
  const service = await getService(slug);

  if (!service) {
    // See the note in `work/[slug]`: the redirect lookup only runs once the
    // slug has already failed to resolve, so valid URLs pay nothing for it.
    // This is also where a renamed slug lands: `on_slug_change` moved the row
    // and logged a 308 for the old address, so the old URL redirects here
    // rather than shadowing the new one with stale content.
    const target = await getRedirect(`/services/${slug}`);
    if (target) permanentRedirect(target);
    notFound();
  }

  const [allServices, allProjects, allPosts, seoMeta, settings, experience] = await Promise.all([
    getServices(),
    getProjects(),
    getPosts(),
    // Cached by the same `revalidate` as the reads above, so this is not a
    // second round trip — see the note in `work/[slug]`.
    getSeo('service', service.slug),
    // Only the retargeted page uses this (for its `ProfessionalService`
    // `sameAs`), but the read is cached with the rest either way.
    getSiteSettings(),
    // The roles behind the "Experience" line and the Person's `alumniOf`.
    getExperience(),
  ]);

  /**
   * Who is behind the service, stated the way Google's AI Overviews quote
   * competing specialists ("5+ years", "former Ecommerce Lead at …"). Built
   * only from the published `experience` rows and the live project count, so
   * the line can never claim more than the site can show.
   */
  const allRoles = experience.filter((item) => !item.isPlaceholder && item.role && item.company);
  const liveProjects = allProjects.filter((project) => !project.isPlaceholder).length;
  const lastUpdated = formatUpdated(service.updatedAt);

  /**
   * The one service page with pinned copy. Every branch below — H1, side
   * note, breadcrumb crumb, About line, schema identity, internal links —
   * keys off this flag, so `/services/seo-services` and the rest render from
   * the database exactly as they did before the retarget.
   */
  const isDigitalMarketing = service.slug === DM_SLUG;

  /**
   * The visible "Experience" line. On the digital marketing page, "Web
   * Developer" roles read as off-topic next to a marketing H1, so only the
   * marketing roles are listed there (falling back to all of them if none
   * remain). The Person schema's `alumniOf` still uses every role.
   */
  const marketingRoles = allRoles.filter((item) => !/developer/i.test(item.role ?? ''));
  const roles = isDigitalMarketing && marketingRoles.length ? marketingRoles : allRoles;
  /**
   * The consolidated ecommerce-growth-cluster page (see the long comment on
   * this slug's entry in `src/data/services.ts`). Its card/listing `title`
   * stays the short "Ecommerce Growth Services" so the `/services` grid and
   * the homepage Services band read like their siblings; this flag swaps in
   * the keyword-bearing H1 only on the page itself, the same split
   * `isDigitalMarketing` already uses for `DM_H1` vs. "Digital Marketing
   * Services".
   */
  const isEcommerceGrowth = service.slug === 'ecommerce-growth';
  const isPlatformPage = service.slug === PLATFORM_SLUG;
  // "(Kathmandu)" added 2026-12-12, the same pattern as the other service H1s,
  // for "ecommerce growth expert in Kathmandu".
  const ECOMMERCE_GROWTH_H1 = 'Ecommerce Growth Expert in Nepal (Kathmandu)';

  const linkedSlugs = SERVICE_LINKS[service.slug] ?? [];
  const curated = linkedSlugs.flatMap((slug) => allServices.filter((item) => item.slug === slug));
  const related = [
    ...curated,
    ...allServices.filter((item) => item.slug !== service.slug && !linkedSlugs.includes(item.slug)),
  ].slice(0, 3);
  const { projects: relatedProjects, posts: relatedPosts } = relatedToService(service.slug, {
    projects: allProjects,
    posts: allPosts,
  });
  /**
   * The H1 carries the location as well as the service. "Web Development" on
   * its own told a crawler what the page is about but not where it sells, and
   * the title tag already leads with the longer commercial query — so the H1
   * answers the shorter half of the same target rather than repeating the tag
   * word for word. The breadcrumb trail reads from the same string, which is
   * why the last crumb is the full heading and not an abbreviation.
   */
  const pageTitle = isDigitalMarketing
    ? DM_H1
    : service.slug === 'web-development'
      ? /**
         * Realigned to the exact lead phrase of the `<title>` tag
         * ("Ecommerce Website Developer in Nepal | Web Development Services")
         * — it previously read "Web Development Services in Nepal", which
         * does not contain any of the "ecommerce website developer/designer/
         * development company" phrases this page targets. The one H1 on the
         * page should be able to be compared word for word with its primary
         * query, same as `DM_H1` and `ECOMMERCE_GROWTH_H1` below.
         */
        'Ecommerce Website Developer in Nepal (Kathmandu)'
      : isEcommerceGrowth
        ? ECOMMERCE_GROWTH_H1
        : service.slug === 'ecommerce-marketing'
          ? 'Ecommerce Marketing Expert in Nepal & Kathmandu'
          : service.slug === 'seo-services'
            ? 'Ecommerce SEO Expert in Nepal (Kathmandu)'
            : service.slug === 'google-ads'
              ? 'Google Ads Expert in Nepal (Kathmandu)'
              : service.slug === 'meta-ads'
                ? 'Meta Ads Expert in Nepal (Kathmandu)'
                : isPlatformPage
          /**
           * 2026-12-30: "Developer" replaces "Development" so the H1 carries the
           * three queries this URL targets — "Shopify, WooCommerce & WordPress
           * Developer in Nepal" contains "WordPress Developer in Nepal" whole,
           * and the H2 cards below carry "Shopify developer in Nepal",
           * "WooCommerce developer in Nepal" and "WordPress developer in Nepal"
           * as their own headings. "(Kathmandu)" follows the same pattern as the
           * other service H1s and covers the city-level form of each query.
           */
          ? 'Shopify, WooCommerce & WordPress Developer in Nepal (Kathmandu)'
          : PINNED_H1[service.slug] ?? service.title;
  const pageDescription = isDigitalMarketing
    ? DM_SIDE_NOTE
    : service.slug === 'web-development'
      ? // 2026-12-12: ecommerce only. Business websites and web apps belong to
        // /services/website-developer-nepal.
        'Ecommerce website developer in Nepal. As an e-commerce website developer in Kathmandu, I design and build online stores on Shopify, WooCommerce or a custom React and Next.js build: fast, SEO-ready and set up for eSewa, Khalti and cash on delivery.'
      : service.slug === 'ai-search'
        ? 'AI SEO expert in Nepal, based in Kathmandu. I help businesses get cited in Google AI Overviews, ChatGPT, Perplexity and Copilot, starting with the Google rankings those answers draw on.'
        : service.shortDescription;
  const body = service.body ?? [];

  /**
   * The extra graph nodes, all optional.
   *
   * Each is emitted only when the admin has filled in the field behind it, so a
   * service page that has never been opened in the SEO panel publishes exactly
   * the graph it published before any of this existed. `serviceWebPageNode`
   * returns `undefined` — rather than an empty node — when there is nothing to
   * say, which is why it is spread conditionally instead of pushed and filtered.
   */
  const terms = seoMeta?.entitySignals?.definedTerms;
  const pageNode = webPageNode({
    url: `${site.url}/services/${service.slug}`,
    // The H1, not the database title, on the retargeted page — the schema and
    // the heading on the page should be able to be compared word for word.
    // Same value as the visible `<h1>` (`pageTitle` below) rather than
    // re-deriving the per-slug override here a second time — the schema and
    // the heading on the page should always be able to be compared word for
    // word, and a second copy of the same branching is how they drift.
    name: pageTitle,
    mainEntityId: `${site.url}/services/${service.slug}/#service`,
    signals: seoMeta?.entitySignals,
    aiAnswer: seoMeta?.aiAnswer,
    dateModified: lastUpdated?.iso,
  });

  /**
   * The same `#person` entity the site-wide graph declares, extended here with
   * the roles from the `experience` table (schema.org Role pattern: an
   * `OrganizationRole` wrapping the organisation). Same `@id`, so consumers
   * merge it into the one Person rather than seeing a second one.
   */
  const personRolesNode = allRoles.length
    ? {
        '@type': 'Person',
        '@id': personId,
        alumniOf: allRoles.map((item) => ({
          '@type': 'OrganizationRole',
          roleName: item.role,
          description: `${item.role} at ${item.company} for ${item.period.toLowerCase()}`,
          alumniOf: {
            '@type': 'Organization',
            name: item.company,
            ...(item.url ? { url: item.url } : {}),
          },
        })),
      }
    : undefined;
  const fallbackFaqs = [
    {
      question: `What does ${service.title.toLowerCase()} include?`,
      answer: service.shortDescription,
    },
    {
      question: `Who is ${service.title.toLowerCase()} for?`,
      answer:
        service.bestFor ??
        `Businesses in Nepal that need ${service.shortDescription.replace(/[.!?]+$/, '')}`,
    },
    {
      question: `How do I get started with ${service.title.toLowerCase()}?`,
      answer:
        'Send a short project brief through the contact page. I will review the scope and reply with a practical next step.',
    },
  ];
  const serviceFaqs = seoMeta?.faqs?.length
    ? seoMeta.faqs
    : fallbackFaqs;
  const boostedFaqs = service.slug === 'web-development'
    ? mergeFaqs(serviceFaqs, WEB_DEVELOPMENT_FAQ_BOOSTERS)
    : isPlatformPage
      ? // "Who is a <platform> developer?" in PLATFORM_FAQS still belongs to the
        // technology pages, which render the same list filtered to their own
        // platform — so those stay out. The hub gets its own three instead
        // (PLATFORM_HUB_FAQS, 2026-12-30), one per target query and written
        // from the comparison-and-pricing angle only this page has, placed
        // first so they lead the Questions section.
        mergeFaqs(
          [
            ...PLATFORM_HUB_FAQS,
            ...PLATFORM_FAQS.filter((faq) => !/\bdeveloper in\b/i.test(faq.question)),
          ],
          serviceFaqs,
        )
      : service.slug === 'ecommerce-marketing'
        ? mergeFaqs(serviceFaqs, ECOMMERCE_MARKETING_FAQ_BOOSTERS)
        : service.slug === 'local-seo'
          ? mergeFaqs(serviceFaqs, LOCAL_SEO_FAQ_BOOSTERS)
          : service.slug === 'cro-website-optimisation'
            ? mergeFaqs(serviceFaqs, CRO_FAQ_BOOSTERS)
            : service.slug === 'ai-search'
              ? mergeFaqs(AI_SEARCH_FAQ_BOOSTERS, serviceFaqs)
              : serviceFaqs;
  const answerBlock = (isPlatformPage ? PLATFORM_ANSWER : service.slug === 'ai-search' ? AI_SEARCH_ANSWER : undefined) ?? seoMeta?.aiAnswer ??
    (service.slug === 'web-development'
      ? 'Dipendra Guragain is a web developer in Nepal and a website developer in Kathmandu building responsive business websites, ecommerce websites and custom web applications for businesses that need a faster, better-converting online presence. The work covers planning, UX and layout, frontend development, backend integration, ecommerce setup, analytics tracking and launch support. For projects that need more flexibility, I build with React and Next.js. For businesses that need simpler day-to-day editing, I can build on WordPress or Shopify. The goal is always a secure, SEO-friendly, performance-focused website that is easy to maintain and ready to support real business growth in Nepal.'
      : undefined);
  const isEcomMarketing = service.slug === 'ecommerce-marketing';
  const serviceAuthorSummary = isDigitalMarketing
    ? DM_AUTHOR_SUMMARY
    : isEcomMarketing
      ? 'I am an e-commerce marketing expert in Nepal, based in Kathmandu, helping online stores get more profitable orders through Meta and Google ads, social media and WhatsApp campaigns, all tied to tracking so results are measured in orders and return on ad spend.'
    : service.slug === 'web-development'
      ? 'I am an ecommerce website developer in Kathmandu. I build online stores for businesses across Nepal, with local payments, fast mobile pages and SEO built in, so the store is ready to sell from the day it launches.'
      : `I work with businesses in Kathmandu and across Nepal, and every project is planned around the goals of the business rather than a generic template, with one person accountable from the first call to the monthly report.`;

  /**
   * The page's Q&A as structured data, from the same array `FaqBlock` renders
   * below — and only when the admin has actually written some. A `FAQPage`
   * node on a page with no visible FAQ would be a claim the page does not
   * support, which is why this is conditional rather than always emitted.
   */
  const faqNode = faqPageNode(boostedFaqs, `${site.url}/services/${service.slug}`);

  /**
   * The retargeted page's own entity nodes.
   *
   * Both are scoped to this URL's `@id` rather than reusing the site-wide
   * `#person` and `#service` ids: the site-wide `Person` carries the admin's
   * jobTitle and knowsAbout, so republishing it with different values under
   * the same `@id` would be conflicting markup rather than reinforcement.
   * These two say what *this* page is about — a digital marketing expert —
   * and reference each other, while `serviceNode` keeps pointing at the
   * canonical site-wide entities exactly as before.
   */
  const socials = Object.entries(settings.socialLinks)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, href]) => href);

  /**
   * Every service row carries a legacy admin-entered `Service` object in
   * `custom_json_ld` with no `@id` and its own stale `minPrice` (45,000 where
   * the real starting price is different). Emitted as-is it published a second
   * `Service` entity with a conflicting price on every page. It is folded into
   * the primary node instead (only its `serviceType` survives); any other
   * custom nodes the admin adds still pass through untouched.
   */
  const allCustomNodes = customJsonLdNodes(seoMeta?.customJsonLd);
  const legacyService = allCustomNodes.find(
    (node) => node['@type'] === 'Service' && !node['@id'],
  );
  const customNodes = allCustomNodes.filter((node) => node !== legacyService);


  // The page's service is founded by the one site-wide Person entity. A
  // second page-scoped Person (same name, different jobTitle) used to sit
  // here, which split the person's identity across two entities.
  const dmNodes = isDigitalMarketing
    ? [
        {
          '@type': 'ProfessionalService',
          '@id': `${site.url}/services/${DM_SLUG}/#professionalservice`,
          name: 'Dipendra Guragain – Digital Marketing Expert',
          description: DM_DESCRIPTION,
          url: `${site.url}/services/${DM_SLUG}`,
          image: `${site.url}/images/profile.png`,
          founder: { '@id': personId },
          ...(identity.telephone ? { telephone: identity.telephone } : {}),
          email: `mailto:${profile.email}`,
          // The one published figure for this engagement: audit, strategy and
          // ongoing monthly work at NPR 15,000 per month. Ad budget is paid
          // directly to Google and Meta and is therefore not part of it.
          priceRange: 'NPR 15,000 per month',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Kathmandu',
            addressCountry: 'NP',
          },
          areaServed: [
            { '@type': 'Country', name: 'Nepal' },
            { '@type': 'City', name: 'Kathmandu' },
          ],
          sameAs: socials,
        },
      ]
    : [];

  return (
    <article>
      {/* The breadcrumb trail is rendered by `PageHeader` below, which emits
          its own `BreadcrumbList`. Passing one here as well would publish the
          same trail twice. */}
      <JsonLd
        graph={[
          {
            ...serviceNode(service),
            // The admin's legacy `Service` block only contributes its more
            // specific category; see `customNodes` below for why the rest of
            // it is dropped.
            ...(typeof legacyService?.serviceType === 'string'
              ? { serviceType: legacyService.serviceType }
              : {}),
            // The category, not the database title, on the retargeted page.
            ...(isDigitalMarketing ? { serviceType: DM_SERVICE_TYPE } : {}),
            // The database title "Web Development Services" did not name the
            // query this page targets; the schema now matches the H1.
            ...(service.slug === 'web-development'
              ? {
                  name: 'Ecommerce Website Development in Nepal',
                  serviceType: 'Ecommerce Website Development',
                  // The names people search for this service by.
                  alternateName: [
                    'Ecommerce Website Developer in Nepal',
                    'E-commerce Website Developer in Nepal',
                    'Ecommerce Website Developer in Kathmandu',
                    'E-commerce Website Developer in Kathmandu',
                    'E-commerce Website Development in Nepal',
                    'Ecommerce Website Development in Kathmandu',
                    'Online Store Development in Nepal',
                  ],
                  // 2026-12-09: the four published store packages, each a
                  // floor price ("from"), as the page's price table shows
                  // them. Replaces the single starting price, so AI answers
                  // and Google can quote the tiers rather than one number.
                  offers: PACKAGES_BY_PLATFORM.shopify.map((pack) => ({
                    '@type': 'Offer',
                    name: `${pack.name} online store`,
                    description: `${pack.included}. Shopify or WooCommerce, with cash on delivery, eSewa and Khalti.`,
                    url: `${site.url}/services/web-development`,
                    availability: 'https://schema.org/InStock',
                    priceSpecification: {
                      '@type': 'PriceSpecification',
                      priceCurrency: 'NPR',
                      minPrice: pack.npr,
                    },
                  })),
                }
              : {}),
            // 2026-12-10: the business-website page, with the published web
            // packages as floor prices.
            ...(service.slug === 'website-developer-nepal'
              ? {
                  name: 'Business Website Development in Nepal',
                  serviceType: 'Website Development',
                  alternateName: [
                    'Website Developer in Nepal',
                    'Web Developer in Nepal',
                    'Website Developer in Kathmandu',
                    'Web Developer in Kathmandu',
                  ],
                  offers: PACKAGES_BY_PLATFORM.nextjs.map((pack) => ({
                    '@type': 'Offer',
                    name: `${pack.name} website`,
                    description: pack.included,
                    url: `${site.url}/services/website-developer-nepal`,
                    availability: 'https://schema.org/InStock',
                    priceSpecification: {
                      '@type': 'PriceSpecification',
                      priceCurrency: 'NPR',
                      minPrice: pack.npr,
                    },
                  })),
                }
              : {}),
            // 2026-12-30: the hub now targets the three platform head terms
            // itself, so the Service entity states them as other names for this
            // same service instead of leaving the schema behind the visible
            // copy. Same treatment as the five services above; the starting
            // price still comes from `serviceNode`.
            ...(isPlatformPage
              ? {
                  name: 'Shopify, WooCommerce & WordPress Developer in Nepal',
                  serviceType: 'Shopify, WooCommerce and WordPress Development',
                  alternateName: [
                    'Shopify Developer in Nepal',
                    'WooCommerce Developer in Nepal',
                    'WordPress Developer in Nepal',
                    'Shopify Developer in Kathmandu',
                    'WooCommerce Developer in Kathmandu',
                    'WordPress Developer in Kathmandu',
                    'Freelance Shopify Developer in Nepal',
                    'Freelance WooCommerce Developer in Nepal',
                    'Freelance WordPress Developer in Nepal',
                    'Ecommerce Platform Developer in Nepal',
                  ],
                }
              : {}),
            // 2026-12-09: same treatment as web-development. The monthly fee
            // is a floor, per month, with ad spend paid to Meta or Google.
            ...(service.slug === 'ecommerce-marketing'
              ? {
                  name: 'Ecommerce Marketing in Nepal',
                  serviceType: 'Ecommerce Marketing',
                  alternateName: [
                    'Ecommerce Marketing Expert in Nepal',
                    'E-commerce Marketing Expert in Nepal',
                    'Ecommerce Marketing Expert in Kathmandu',
                    'E-commerce Marketing Expert in Kathmandu',
                    'Ecommerce Marketing Services in Nepal',
                  ],
                  offers: {
                    '@type': 'Offer',
                    name: 'Ecommerce marketing management',
                    description:
                      'Monthly management of one to two channels (Meta, Instagram, Google Search and Shopping, WhatsApp) for an online store, with a monthly report. Ad spend is paid directly to Meta or Google.',
                    url: `${site.url}/services/ecommerce-marketing`,
                    availability: 'https://schema.org/InStock',
                    priceSpecification: {
                      '@type': 'UnitPriceSpecification',
                      priceCurrency: 'NPR',
                      minPrice: 15000,
                      unitText: 'MONTH',
                    },
                  },
                }
              : {}),
            // 2026-12-12: these two still published their card titles ("SEO
            // Services", "Ecommerce Growth Services") as the Service name.
            // Named for the searches the pages target, like the three above;
            // the starting price still comes from `serviceNode`.
            ...(service.slug === 'seo-services'
              ? {
                  name: 'Ecommerce SEO Services in Nepal',
                  serviceType: 'Ecommerce SEO',
                  alternateName: [
                    'Ecommerce SEO Expert in Nepal',
                    'E-commerce SEO Expert in Nepal',
                    'Ecommerce SEO Expert in Kathmandu',
                    'E-commerce SEO Services in Kathmandu',
                  ],
                }
              : {}),
            ...(isEcommerceGrowth
              ? {
                  name: 'Ecommerce Growth Services in Nepal',
                  serviceType: 'Ecommerce Growth Consulting',
                  alternateName: [
                    'Ecommerce Growth Expert in Nepal',
                    'E-commerce Growth Expert in Nepal',
                    'Ecommerce Growth Expert in Kathmandu',
                    'Ecommerce Growth Specialist in Kathmandu',
                  ],
                }
              : {}),
          },
          ...dmNodes,
          ...(pageNode ? [pageNode] : []),
          ...(personRolesNode ? [personRolesNode] : []),
          ...definedTermNodes(terms),
          // The set is emitted only alongside terms, since it exists to give
          // them something to belong to.
          ...(terms?.length ? [definedTermSetNode()] : []),
          ...(faqNode ? [faqNode] : []),
          ...customNodes,
        ]}
      />
      <PageHeader
        label="Service"
        index={service.index}
        breadcrumb={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          {
            name: isDigitalMarketing ? DM_BREADCRUMB : pageTitle,
            path: `/services/${service.slug}`,
          },
        ]}
        title={pageTitle}
        description={pageDescription}
        descriptionCard={
          service.slug === 'web-development'
            ? {
                extra: (
                  <p>
                    Online stores from{' '}
                    <strong className="font-semibold text-ink">
                      {formatPrice(PACKAGES_BY_PLATFORM.shopify[0].npr)}
                    </strong>{' '}
                    ·{' '}
                    <Link
                      href="/services/website-developer-nepal"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      Business websites from{' '}
                      {formatPrice(PACKAGES_BY_PLATFORM.nextjs[0].npr)}
                    </Link>
                  </p>
                ),
              }
            : isPlatformPage
            ? {
                extra: (
                  <p>
                    WordPress websites from{' '}
                    <strong className="font-semibold text-ink">
                      {formatPrice(PACKAGES_BY_PLATFORM.wordpress[0].npr)}
                    </strong>{' '}
                    · Online stores from{' '}
                    <strong className="font-semibold text-ink">
                      {formatPrice(PACKAGES_BY_PLATFORM.shopify[0].npr)}
                    </strong>
                  </p>
                ),
              }
            : {}
        }
      />

      <Section>
        <Container>
          {/* The four facts, first — before the prose, because this is what a
              scanning reader (and an answer engine's first pass) wants. */}
          <QuickFacts service={service} />

          {/* The answer block. Written to stand alone and front-loaded, because
              most AI citations are pulled from the first third of a page. */}
          <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel label="Overview" />
            </div>
            {/* Card layout for every service page: the intro in one card, the
              quotable answer in a highlighted card. Not wrapped in Reveal, so
              both are visible in the raw HTML for crawlers. */}
            <div className="grid gap-4 lg:col-span-8 lg:col-start-5">
              <div className="rounded-card border border-line bg-surface px-4 py-5 sm:p-6 lg:p-7">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
                  About me
                </p>
                <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-[1.65] text-ink sm:text-base lg:text-[1.0625rem]">{service.description}</p>
                {roles.length ? (
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
                      Experience
                    </p>
                    <ul className="mt-2 space-y-1 text-sm leading-snug text-ink">
                      {roles.map((item) => (
                        <li key={item.id}>
                          <span className="font-semibold">{item.role}</span>, {item.company}
                          {item.period ? <span className="text-muted"> ({item.period.toLowerCase()})</span> : null}
                        </li>
                      ))}
                      {liveProjects > 0 ? (
                        <li>
                          <Link href="/work" className="underline decoration-line underline-offset-4 hover:text-accent">
                            {liveProjects} live projects
                          </Link>{' '}
                          <span className="text-muted">with case studies</span>
                        </li>
                      ) : null}
                    </ul>
                  </div>
                ) : null}
                {lastUpdated ? (
                  <p className="mt-4 text-xs text-muted">
                    Last updated <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time>
                  </p>
                ) : null}
              </div>
              {answerBlock ? (
                <div className="rounded-card border border-accent/30 bg-accent-soft px-4 py-5 sm:p-6 lg:p-7">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-accent">
                    In short
                  </p>
                  <p className="mt-2.5 max-w-2xl text-[0.9375rem] leading-[1.65] text-ink sm:text-base lg:text-[1.0625rem]">{answerBlock}</p>
                </div>
              ) : null}
            </div>
          </div>

          {/* Keyword-anchored links to the closest related services. */}
          {linkedSlugs.length ? (
            <div className="mt-6 lg:grid lg:grid-cols-12">
              <KeywordLinks slugs={linkedSlugs} techIds={SERVICE_TECH_LINKS[service.slug]} overrides={SERVICE_ANCHOR_OVERRIDES[service.slug]} className="lg:col-span-8 lg:col-start-5" />
            </div>
          ) : null}

          {/* Results from real projects, only where a case study backs them. */}
          {SERVICE_PROOF[service.slug]?.length ? (
            <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel label="Results" />
              </div>
              <div className="min-w-0 lg:col-span-8 lg:col-start-5">
                <h2 className="max-w-2xl font-display text-h3">Proof from real projects</h2>
                <div className="mt-6">
                  <ServiceProof
                    items={SERVICE_PROOF[service.slug]}
                    currentPath={`/services/${service.slug}`}
                  />
                </div>
              </div>
            </div>
          ) : null}

          {/* Service types and technology, business-website page only. */}
          {service.slug === 'website-developer-nepal' ? <WebsiteDeveloperServices /> : null}

          {/* Key facts for "ecommerce website developer in Nepal", store page only. */}
          {service.slug === 'web-development' ? <EcommerceDeveloperFacts /> : null}

          {/* Key facts on every other service page (2026-12-21), built from the
              page's own price, timeline, scope and proof. */}
          {service.slug !== 'web-development' ? (
            <ServiceKeyFacts
              service={service}
              price={
                service.slug === PLATFORM_SLUG
                  ? (service.fromNpr ?? PACKAGES_BY_PLATFORM.wordpress[0].npr)
                  : serviceStartingPrice(service.slug, service.fromNpr)
              }
              monthly={
                service.priceBasis
                  ? service.priceBasis === 'monthly'
                  : monthlyTiers.some((tier) => tier.serviceSlug === service.slug) &&
                    !oneOffTiers.some((tier) => tier.serviceSlug === service.slug)
              }
            />
          ) : null}

          {/* Monthly system, channel table and campaign results for
              "ecommerce marketing expert in Nepal". */}
          {isEcomMarketing ? (
            <>
              <EcommerceMarketingMonthly />
              <EcommerceMarketingChannels />
              <EcommerceMarketingResults />
            </>
          ) : null}

          {/* Website cost breakdown, from the prices the site already publishes. */}
          {service.slug === 'web-development' || isPlatformPage ? (
            <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel label="Cost Breakdown" />
              </div>
              <div className="min-w-0 lg:col-span-8 lg:col-start-5">
                {/* web-development targets "ecommerce website developer in
                    Nepal", so it lists the store packages; business websites
                    are priced on /services/website-developer-nepal. */}
                <WebsiteCostBreakdown variant={isPlatformPage ? 'platform' : 'store'} />
              </div>
            </div>
          ) : null}

          {/* One block per platform, each carrying its own "developer in
              Nepal" heading. Server-rendered, no Reveal, so crawlers that do
              not run scripts see it. */}
          {isPlatformPage ? <PlatformCards /> : null}
          {service.slug === 'web-development' ? <PlatformCards group="web" /> : null}
          {service.slug === 'web-development' ? (
            <>
              <EcommercePlatformComparison />
              <EcommercePaymentsDelivery />
            </>
          ) : null}

          <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel label="What's Included" />
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <Reveal delay={0.08}>
                <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {service.capabilities.map((capability) => (
                    <SkillCard key={capability} title={capability} icon={service.icon} />
                  ))}
                </ul>
              </Reveal>

              {/* What physically arrives. The old spec table's other rows —
                  timeline, price, who it's for — now live in the facts strip
                  above and their own sections below, so this holds only the
                  deliverables. Not wrapped in `Reveal`: the list exists to be
                  extracted by crawlers that do not run scripts, and `Reveal`
                  ships `opacity:0` in the raw HTML. */}
              {service.deliverables?.length ? (
                <Card className="mt-10 p-6">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    Deliverables
                  </p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                      >
                        <span
                          aria-hidden
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              ) : null}

              <Reveal delay={0.14}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Button href="/contact" size="lg" showArrow>
                    Discuss This Service
                  </Button>
                  {/*
                    Points at the first real case study for this service rather
                    than at the /work index. "See Related Work" used to drop a
                    reader on a grid of everything, which is one more decision
                    to make; the specific project is the evidence for the page
                    they are already on.
                  */}
                  <Button
                    href={
                      relatedProjects[0] ? `/work/${relatedProjects[0].slug}` : '/work'
                    }
                    variant="outline"
                    size="lg"
                  >
                    {/* Only the part after the colon: the full SEO title
                        ("E-commerce SEO Expert in Nepal: Nano Store Case
                        Study") wrapped to three lines and overflowed the
                        fixed-height pill on narrow screens. */}
                    {relatedProjects[0]
                      ? `See ${relatedProjects[0].title.split(': ').pop()}`
                      : 'See Related Work'}
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Who this service is for, from the `bestFor` field the admin
              fills in — the sentence the FAQ's "who is this for" answer is
              built from, now also stated as its own visible section. Placed
              before the long-form body rather than after it: a reader deciding
              whether this applies to them should not have to read three
              sections first to find out. */}
          {service.bestFor ? (
            <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel label="Who It's For" />
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <Reveal>
                  <div className="rounded-card border border-line bg-surface px-4 py-5 sm:p-6 lg:p-7"><p className="max-w-2xl text-[0.9375rem] leading-[1.65] text-ink sm:text-base lg:text-[1.0625rem]">{service.bestFor}</p></div>
                </Reveal>
              </div>
            </div>
          ) : null}

          {/* Store problems and platforms, ecommerce SEO page only. */}
          {service.slug === 'seo-services' ? <EcommerceSeoSections /> : null}

          {/* Process and reasons to hire, business-website page only. */}
          {service.slug === 'website-developer-nepal' ? (
            <WebsiteDeveloperProcess timeline={service.timeline} />
          ) : null}

          {/* Sourced statistics, when the admin has entered any. The audit's
              finding was that this site published no figure a reader could
              check, anywhere — the single biggest reason a page gets passed
              over for AI citation. */}
          {seoMeta?.stats?.length ? (
            <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel label="By The Numbers" />
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <StatBlock stats={seoMeta.stats} />
              </div>
            </div>
          ) : null}

          {/* Proof for the ecommerce marketing page. Every figure here is
              already published elsewhere on the site (homepage stats, the
              Nano Store case study and the Meta Ads WhatsApp article), so
              nothing on this page is a claim the site does not support. */}

          {isEcomMarketing ? (
            <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel label="Results" />
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <section>
                  <h2 className="max-w-2xl font-display text-h3">
                    Ecommerce marketing expert in Kathmandu, with results you can check
                  </h2>
                  <p className="mt-5 max-w-2xl leading-relaxed text-muted">
                    As an ecommerce marketing expert in Nepal I publish the numbers behind
                    the work, so you can judge it before hiring me:
                  </p>
                  <dl className="mt-6 grid max-w-2xl gap-4 sm:grid-cols-3">
                    {[
                      { value: '143', label: 'WhatsApp chats in 2 days from one Meta Ads campaign' },
                      { value: 'NPR 5–7', label: 'Cost per WhatsApp chat on that campaign' },
                      { value: '15,000+', label: 'Monthly organic visits for Nano Store' },
                    ].map((stat) => (
                      <Card key={stat.label} className="p-5">
                        <dt className="text-sm text-muted">{stat.label}</dt>
                        <dd className="mt-2 font-display text-h3 text-ink">{stat.value}</dd>
                      </Card>
                    ))}
                  </dl>
                  <p className="mt-6 max-w-2xl leading-relaxed text-muted">
                    Read how they were done:{' '}
                    <Link
                      href="/blog/meta-ads-whatsapp-chats-nepal"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      Meta Ads that start WhatsApp chats in Nepal
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="/work/nano-store-ecommerce-seo"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      the Nano Store ecommerce case study
                    </Link>
                    .
                  </p>
                </section>
              </div>
            </div>
          ) : null}

          {/* Long-form body. Headings are written as questions because that is
              the shape answer engines and featured snippets extract. */}
          {body.length > 0 ? (
            <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel label="In Detail" />
              </div>
              <div className="flex flex-col gap-5 lg:col-span-8 lg:col-start-5">
                {body.map((section, index) => (
                  <Reveal key={section.heading} delay={index * 0.05}>
                    <section className="rounded-card border border-line bg-surface px-4 py-5 sm:p-6 lg:p-7">
                      <h2 className="max-w-2xl font-display text-h3">{section.heading}</h2>
                      <div className="mt-5 flex flex-col gap-5">
                        {section.paragraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="max-w-2xl leading-relaxed text-muted"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  </Reveal>
                ))}

                {/*
                  The service's outbound internal links. Only on the
                  retargeted page — the anchors name this page's own keyword
                  pair and the six destinations the brief specified, and the
                  other services link where their own copy calls for it.
                  Unwrapped in `Reveal` for the same reason the deliverables
                  list is: the raw HTML has to carry the links for crawlers
                  that do not run scripts.
                */}
                {isDigitalMarketing ? (
                  <p className="max-w-2xl leading-relaxed text-muted">
                    As a digital marketing expert in Nepal, I work across all of
                    these channels:{' '}
                    <Link
                      href="/services/seo-services"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      SEO services in Kathmandu
                    </Link>
                    ,{' '}
                    <Link
                      href="/services/google-ads"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      Google Ads management in Nepal
                    </Link>
                    ,{' '}
                    <Link
                      href="/services/meta-ads"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      Meta Ads management in Nepal
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="/services/ai-search"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      AI search optimisation
                    </Link>{' '}
                    — and{' '}
                    <Link
                      href="/work/drillthru"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      the DrillThru case study
                    </Link>{' '}
                    shows what that work looks like in practice.{' '}
                    <Link
                      href="/contact"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      Book the free first review
                    </Link>{' '}
                    and I will tell you what I would fix first. Running an online
                    store? See my{' '}
                    <Link
                      href="/services/ecommerce-marketing"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      ecommerce marketing services in Nepal
                    </Link>
                    .
                  </p>
                ) : null}
                {service.slug === 'ecommerce-marketing' ? (
                  <p className="max-w-2xl leading-relaxed text-muted">
                    Not selling products online? My{' '}
                    <Link
                      href="/services/digital-marketing"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      digital marketing services
                    </Link>{' '}
                    cover the same channels for service businesses, and{' '}
                    <Link
                      href="/services/ecommerce-growth"
                      className="underline decoration-line underline-offset-2 transition-colors hover:text-ink"
                    >
                      ecommerce growth
                    </Link>{' '}
                    fixes the store itself so paid traffic converts.
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* Visible Q&A and its schema are generated from the same array. */}
          {boostedFaqs.length ? (
            <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <SectionLabel label="Questions" />
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <FaqBlock faqs={boostedFaqs} title="Questions about this service" />
              </div>
            </div>
          ) : null}

          {/* The person behind the work. This section is written as an expert
              overview rather than a detached profile card, so it feels like the
              article is concluding with a clear service-specific introduction. */}
          <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <SectionLabel label="About the Expert" />
            </div>
            <div className="lg:col-span-8 lg:col-start-5">
              <Reveal>
                <Card className="flex max-w-2xl flex-col gap-5 p-6 sm:flex-row sm:items-start">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={72}
                    height={72}
                    className="h-18 w-18 shrink-0 rounded-control border border-line object-cover"
                  />
                  <div className="min-w-0">
                    <Link
                      href="/about"
                      rel="author"
                      className="font-display text-lg font-semibold text-ink transition-colors duration-200 hover:text-accent"
                    >
                      {profile.name}
                    </Link>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {isDigitalMarketing ? DM_ABOUT_LINE : isEcomMarketing ? 'Ecommerce Marketing Expert in Nepal, Kathmandu' : service.slug === 'web-development' ? 'Ecommerce Website Developer in Kathmandu, Nepal' : service.slug === 'website-developer-nepal' ? 'Website & Web Developer in Kathmandu, Nepal' : service.slug === 'seo-services' ? 'Ecommerce SEO Expert in Kathmandu, Nepal' : 'Web Development Expert in Kathmandu, Nepal'}
                    </p>
                    <p className="mt-3 leading-relaxed text-muted">{serviceAuthorSummary}</p>
                    {isDigitalMarketing ? (
                      <>
                        <p className="mt-3 leading-relaxed text-muted">
                          I plan and run SEO, Google Ads, Meta Ads, content and landing-page work for service businesses and brands in Kathmandu and across Nepal, with tracking set up first so every channel is judged on enquiries and sales.
                        </p>
                        <p className="mt-3 leading-relaxed text-muted">
                          You deal with me directly from the audit to the monthly report: no account manager in between, and one set of numbers you can check against your own records.
                        </p>
                      </>
                    ) : isEcomMarketing ? (
                      <>
                        <p className="mt-3 leading-relaxed text-muted">
                          From Facebook and Instagram ads to Google Shopping and WhatsApp, I plan and run the marketing that brings buyers to your store and brings them back for a second order.
                        </p>
                        <p className="mt-3 leading-relaxed text-muted">
                          Every campaign is built around cash on delivery, eSewa and Khalti realities in Nepal, with Pixel and Conversions API tracking and a monthly report on orders, cost per purchase and return on ad spend.
                        </p>
                      </>
                    ) : service.slug === 'website-developer-nepal' ? (
                      <>
                        <p className="mt-3 leading-relaxed text-muted">
                          I build business websites for companies in Kathmandu and across Nepal on WordPress, React and Next.js, planned around the enquiries the site has to bring in.
                        </p>
                        <p className="mt-3 leading-relaxed text-muted">
                          Every site ships with fast mobile pages, an SEO-ready structure with schema, a WhatsApp button and GA4 tracking, so it can be found on Google and in AI search, and you can see which pages bring customers.
                        </p>
                      </>
                    ) : service.slug === 'seo-services' ? (
                      <>
                        <p className="mt-3 leading-relaxed text-muted">
                          I help online stores in Kathmandu and across Nepal rank their product and category pages. My work for Nano Store grew it to more than 15,000 organic visits a month and over 1,000 ranking keywords.
                        </p>
                        <p className="mt-3 leading-relaxed text-muted">
                          I also build stores, so I can fix the theme, speed and schema problems an audit finds instead of handing you a list for someone else to work through.
                        </p>
                      </>
                    ) : service.slug === 'web-development' ? (
                      <>
                        <p className="mt-3 leading-relaxed text-muted">
                          I build online stores for brands in Kathmandu and across Nepal on Shopify, WooCommerce and Next.js, with cash on delivery, eSewa and Khalti checkout planned from the first wireframe.
                        </p>
                        <p className="mt-3 leading-relaxed text-muted">
                          Every store ships with fast mobile pages, product structured data and GA4 and Meta Pixel tracking tested with a real order, so it can be found on Google and in AI search, and you can see what sells.
                        </p>
                      </>
                    ) : (
                      <>
                    <p className="mt-3 leading-relaxed text-muted">
                      From business websites to custom eCommerce platforms, I focus on creating digital experiences that strengthen your online presence, generate quality leads, and support long-term business growth.
                    </p>
                    <p className="mt-3 leading-relaxed text-muted">
                      My approach goes beyond just building websites. I focus on performance, user experience, mobile responsiveness, search visibility, and conversion-focused design to ensure every website delivers real value to your business.
                    </p>
                      </>
                    )}
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link
                        href="/about"
                        className="inline-flex items-center text-sm font-medium text-ink transition-colors duration-200 hover:text-accent"
                      >
                        About the work
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center text-sm font-medium text-ink transition-colors duration-200 hover:text-accent"
                      >
                        Discuss a project
                      </Link>
                    </div>
                  </div>
                </Card>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Work first, then reading, then the rest of the catalogue. That order is
          the argument the page is making: here it is, here is why, here is what
          else I do. */}
      <RelatedBlock
        kind="projects"
        label="Proof"
        title="Related Work"
        items={relatedProjects}
      />
      <RelatedBlock
        kind="posts"
        label="Further Reading"
        title="Articles On This"
        items={relatedPosts}
      />
      <RelatedBlock
        kind="services"
        label="Keep Exploring"
        title="Other Services"
        items={related}
      />
    </article>
  );
}
