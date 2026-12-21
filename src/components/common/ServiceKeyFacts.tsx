import Link from 'next/link';
import type { ReactNode } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SERVICE_PROOF } from '@/data/service-proof';
import { formatNpr } from '@/data/pricing';
import type { Service } from '@/types';

/**
 * "Key facts" block for every service page except /services/web-development,
 * which has its own (EcommerceDeveloperFacts). Added 2026-12-21.
 *
 * AI answers (AI Overviews, Copilot) quote short label/value facts far more
 * readily than long prose, and on 19 Dec the pages they cited for this site's
 * keywords were the ones with fact lists and tables. Every line here is built
 * from data the page already publishes (capabilities, deliverables, timeline,
 * starting price, best-for and SERVICE_PROOF), so the block adds no new claim
 * and cannot drift from the rest of the page. Server-rendered with no
 * `Reveal`, so it is in the raw HTML for crawlers that do not run scripts.
 */

/** The role each page targets, written as it reads mid-sentence. */
const ROLE: Record<string, string> = {
  'seo-services': 'ecommerce SEO expert',
  'ai-search': 'AI SEO expert',
  'meta-ads': 'Meta Ads expert',
  'google-ads': 'Google Ads expert',
  'ecommerce-growth': 'ecommerce growth expert',
  'ecommerce-marketing': 'ecommerce marketing expert',
  'digital-marketing': 'digital marketing expert',
  'shopify-woocommerce-wordpress': 'Shopify, WooCommerce and WordPress developer',
  'cro-website-optimisation': 'CRO expert',
  'local-seo': 'local SEO expert',
  'website-developer-nepal': 'website developer',
};

/** Services whose fee excludes an ad budget paid to Meta or Google. */
const AD_SPEND_EXCLUDED = new Set(['meta-ads', 'google-ads', 'ecommerce-marketing', 'ecommerce-growth', 'digital-marketing']);

const linkClass = 'underline decoration-line underline-offset-2 transition-colors hover:text-ink';

const sentenceCase = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function ServiceKeyFacts({
  service,
  price,
  monthly,
}: {
  service: Service;
  /** Already resolved by the page, so it matches the "Starting from" figure. */
  price: number | null;
  monthly: boolean;
}) {
  const role = ROLE[service.slug];
  if (!role) return null;

  const proof = (SERVICE_PROOF[service.slug] ?? []).slice(0, 2);
  const formatted = formatNpr(price);
  const facts: Array<{ term: string; detail: ReactNode }> = [
    {
      term: 'Who does the work',
      detail: `Dipendra Guragain, an independent ${role} in Nepal. You work directly with the person doing the work, not an account manager.`,
    },
    { term: 'Based in', detail: 'Kathmandu, working with businesses across Nepal in person or remotely.' },
    { term: 'Covers', detail: `${service.capabilities.join(', ')}.` },
  ];
  if (service.deliverables?.length) {
    facts.push({ term: 'What you get', detail: `${service.deliverables.join('; ')}.` });
  }
  if (service.timeline) facts.push({ term: 'Timeline', detail: `${sentenceCase(service.timeline)}.` });
  facts.push({
    term: 'Price',
    detail: formatted
      ? `From ${formatted}${monthly ? ' per month' : ''}${
          AD_SPEND_EXCLUDED.has(service.slug) ? ', plus the ad budget, which you pay directly to Meta or Google' : ''
        }. The scope and fee are agreed in writing before work starts.`
      : 'Quoted after a short call about the site and the goal, in writing before work starts.',
  });
  if (service.bestFor) facts.push({ term: 'Best for', detail: `${sentenceCase(service.bestFor)}.` });
  if (proof.length) {
    facts.push({
      term: 'Proof',
      detail: (
        <>
          {proof.map((item, index) => (
            <span key={item.href + item.value}>
              {index > 0 ? '; ' : ''}
              {item.value} {item.label} (
              <Link href={item.href} className={linkClass}>
                {item.source}
              </Link>
              )
            </span>
          ))}
          .
        </>
      ),
    });
  }

  return (
    <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <SectionLabel label="At a Glance" />
      </div>
      <div className="min-w-0 lg:col-span-8 lg:col-start-5">
        <h2 className="max-w-2xl font-display text-h3">{sentenceCase(role)} in Nepal: key facts</h2>
        <dl className="mt-6 grid max-w-3xl gap-x-6 gap-y-4 sm:grid-cols-[10rem_1fr]">
          {facts.map((fact) => (
            <div key={fact.term} className="contents">
              <dt className="text-sm font-semibold text-ink">{fact.term}</dt>
              <dd className="text-sm leading-relaxed text-muted">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
