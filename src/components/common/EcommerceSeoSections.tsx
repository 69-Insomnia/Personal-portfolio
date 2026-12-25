import Link from 'next/link';
import type { ReactNode } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';

/**
 * Sections only /services/seo-services renders (added 2026-12-25) for
 * "ecommerce SEO expert in Nepal".
 *
 * A signed-out check that day found the page 6th for that search and named
 * first in the AI Overview, which describes each expert by the store problems
 * they fix and the platforms they work on. The page said both only in prose,
 * so these put them in tables an answer engine can lift.
 *
 * No `Reveal`, so everything is in the raw HTML.
 */

const linkClass = 'underline decoration-line underline-offset-2 transition-colors hover:text-ink';
const th = 'border-b border-line px-3 py-2.5 text-left align-top font-semibold text-ink';
const td = 'border-b border-line px-3 py-2.5 align-top text-muted';

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <SectionLabel label={label} />
      </div>
      <div className="min-w-0 lg:col-span-8 lg:col-start-5">{children}</div>
    </div>
  );
}

const PROBLEMS: Array<{ problem: string; effect: string; fix: string }> = [
  {
    problem: 'Filters and variants create many near-identical pages',
    effect: 'Google spends its visits on duplicates instead of the pages that sell',
    fix: 'One main address per product and category, with canonical tags and controlled filters',
  },
  {
    problem: 'Category pages are only a grid of products',
    effect: 'Nothing on the page answers searches such as "camera price in Nepal"',
    fix: 'Original introductions, buying advice and links to related categories',
  },
  {
    problem: 'Product text is copied from the manufacturer',
    effect: 'The page looks the same as every other shop selling the item',
    fix: 'Unique descriptions, clear specifications and answers to buyer questions',
  },
  {
    problem: 'Price and stock are missing from the product schema',
    effect: 'Search engines cannot read what the item costs or whether it is available',
    fix: 'Product and Offer schema with the price in NPR and live availability',
  },
  {
    problem: 'Sold-out products return an error',
    effect: 'Rankings and links the page earned are lost',
    fix: 'Keep the page when stock is coming back; redirect to the closest match when it is not',
  },
];

const PLATFORMS: Array<{ name: string; href: string; focus: string }> = [
  {
    name: 'Shopify SEO',
    href: '/technologies/shopify',
    focus: 'Duplicate collection and product addresses, theme speed, unused apps and structured data.',
  },
  {
    name: 'WooCommerce SEO',
    href: '/technologies/woocommerce',
    focus: 'Category and tag archives, filter addresses, plugin bloat and hosting speed.',
  },
  {
    name: 'Custom and Next.js stores',
    href: '/technologies/nextjs',
    focus: 'Pages readable without scripts, sitemaps, canonical tags and Core Web Vitals.',
  },
];

export function EcommerceSeoSections() {
  return (
    <>
      <Row label="What I Fix">
        <section>
          <h2 className="max-w-2xl font-display text-h3">Which ecommerce SEO problems do I fix first?</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            The audit looks for problems that stop product and category pages from ranking. These are the ones I
            check first on an online store in Nepal.
          </p>
          <div className="mt-6 overflow-x-auto rounded-card border border-line bg-surface">
            <table className="w-full min-w-[36rem] border-collapse text-sm leading-relaxed">
              <thead className="bg-subtle">
                <tr>
                  <th scope="col" className={th}>Problem</th>
                  <th scope="col" className={th}>What it costs you</th>
                  <th scope="col" className={th}>The fix</th>
                </tr>
              </thead>
              <tbody>
                {PROBLEMS.map((row) => (
                  <tr key={row.problem}>
                    <th scope="row" className={`${th} font-medium`}>{row.problem}</th>
                    <td className={td}>{row.effect}</td>
                    <td className={td}>{row.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Row>

      <Row label="Platforms">
        <section>
          <h2 className="max-w-2xl font-display text-h3">Shopify, WooCommerce and custom store SEO in Nepal</h2>
          <dl className="mt-6 max-w-2xl divide-y divide-line border-y border-line">
            {PLATFORMS.map((item) => (
              <div key={item.name} className="py-4">
                <dt className="font-display text-base font-semibold text-ink">
                  <Link href={item.href} className={linkClass}>{item.name}</Link>
                </dt>
                <dd className="mt-1.5 leading-relaxed text-muted">{item.focus}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted">
            See the work on a real store in the{' '}
            <Link href="/work/nano-store-ecommerce-seo" className={linkClass}>Nano Store ecommerce SEO case study</Link>
            , or check your own store with the{' '}
            <Link href="/blog/ecommerce-seo-checklist-nepal" className={linkClass}>ecommerce SEO checklist for Nepal</Link>
            .
          </p>
        </section>
      </Row>
    </>
  );
}
