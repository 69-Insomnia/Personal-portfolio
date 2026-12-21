import Link from 'next/link';
import type { ReactNode } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { MONTHLY_SERVICES, PACKAGES_BY_PLATFORM, formatPrice } from '@/data/platform-pricing';

/**
 * Sections only /services/web-development renders (added 2026-12-19) for
 * "ecommerce website developer in Nepal".
 *
 * A live check on 19 Dec found the page outside Google's top 30 and absent
 * from every AI answer (AI Overview, AI Mode, Copilot), while kokil.com.np, a
 * one-person site cited by AI Mode, ranked #2 with platform and payment
 * comparison tables. These add the three blocks answer engines lift most
 * easily: a key-facts list, a platform comparison table and a payments and
 * delivery table.
 *
 * Every figure comes from the published packages or from facts the site's own
 * guides already state (Shopify plan price, wallet support by platform, COD
 * couriers), so nothing here is a new claim. Server-rendered with no
 * `Reveal`, so the text is in the raw HTML for crawlers and AI bots that do
 * not run scripts.
 */

const store = PACKAGES_BY_PLATFORM.shopify; // Basic, Professional, Custom, Advanced
const maintenanceFrom = MONTHLY_SERVICES.find((item) => item.name === 'Basic maintenance')?.npr ?? 8000;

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

const FACTS: Array<{ term: string; detail: ReactNode }> = [
  {
    term: 'Who builds it',
    detail: 'Dipendra Guragain, an independent ecommerce website developer in Nepal. You work with the person who designs and builds the store.',
  },
  { term: 'Based in', detail: 'Kathmandu, working with stores across Nepal in person or remotely.' },
  { term: 'Platforms', detail: 'Shopify, WooCommerce, or a custom React and Next.js store.' },
  { term: 'Checkout', detail: 'Cash on delivery, eSewa, Khalti and Fonepay, each tested with a real order before launch.' },
  {
    term: 'Price',
    detail: `${store.map((pack) => `${pack.name} ${formatPrice(pack.npr, pack.open)}`).join(', ')}, fixed in writing before work starts.`,
  },
  { term: 'Timeline', detail: '3–8 weeks. A basic store takes about two to four weeks once products and photos are ready.' },
  { term: 'Ownership', detail: 'The domain, hosting and every store account are set up in your name.' },
  {
    term: 'After launch',
    detail: `A support window, then optional maintenance from ${formatPrice(maintenanceFrom)} a month.`,
  },
  {
    term: 'Proof',
    detail: (
      <>
        The <Link href="/work/digital-store" className={linkClass}>Digital Store</Link> build and the{' '}
        <Link href="/work/nano-store-ecommerce-seo" className={linkClass}>Nano Store</Link> case study (15,000+ monthly
        organic visits).
      </>
    ),
  },
];

/** Key facts, phrased so each line can be quoted on its own. */
export function EcommerceDeveloperFacts() {
  return (
    <Row label="At a Glance">
      <h2 className="max-w-2xl font-display text-h3">Key facts about my ecommerce website development</h2>
      <dl className="mt-6 grid max-w-3xl gap-x-6 gap-y-4 sm:grid-cols-[10rem_1fr]">
        {FACTS.map((fact) => (
          <div key={fact.term} className="contents">
            <dt className="text-sm font-semibold text-ink">{fact.term}</dt>
            <dd className="text-sm leading-relaxed text-muted">{fact.detail}</dd>
          </div>
        ))}
      </dl>
    </Row>
  );
}

const PLATFORM_ROWS: Array<{ label: string; shopify: string; woo: string; custom: string }> = [
  {
    label: 'Build price with me',
    shopify: `From ${formatPrice(store[0].npr)}`,
    woo: `From ${formatPrice(store[0].npr)}`,
    custom: `From ${formatPrice(store[2].npr)}`,
  },
  {
    label: 'Running cost',
    shopify: 'Shopify plan from US$29 a month (yearly billing), plus paid apps for some features',
    woo: 'Domain and hosting, about NPR 4,000–10,500 a year',
    custom: 'Domain and hosting, priced to the build',
  },
  {
    label: 'eSewa, Khalti and Fonepay',
    shopify: 'Through the payment apps available on Shopify',
    woo: 'Connected directly',
    custom: 'Connected directly',
  },
  {
    label: 'Day-to-day editing',
    shopify: 'Easiest; least maintenance',
    woo: 'Easy, but WordPress and plugins need updates',
    custom: 'Through a CMS or admin built for the store',
  },
  {
    label: 'Best for',
    shopify: 'Small teams that want to launch quickly',
    woo: 'Stores that want local wallets connected directly, custom delivery rules and full control',
    custom: 'Large catalogues, unusual requirements or integrations',
  },
];

/** Shopify vs WooCommerce vs custom, as a table answer engines can read. */
export function EcommercePlatformComparison() {
  return (
    <Row label="Platforms">
      <h2 className="max-w-2xl font-display text-h3">
        Shopify, WooCommerce or a custom store: which suits an online store in Nepal?
      </h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Shopify is the quickest to launch with the least maintenance. WooCommerce suits stores that want eSewa, Khalti
        and Fonepay connected directly and full control, and is usually cheaper over three years. A custom React or
        Next.js store suits unusual requirements or large catalogues.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-sm">
          <caption className="sr-only">Shopify, WooCommerce and custom Next.js stores compared for Nepal</caption>
          <thead>
            <tr>
              <th scope="col" className={th}>
                <span className="sr-only">Compared</span>
              </th>
              <th scope="col" className={th}>Shopify</th>
              <th scope="col" className={th}>WooCommerce</th>
              <th scope="col" className={th}>Custom (React / Next.js)</th>
            </tr>
          </thead>
          <tbody>
            {PLATFORM_ROWS.map((row) => (
              <tr key={row.label}>
                <th scope="row" className={th}>{row.label}</th>
                <td className={td}>{row.shopify}</td>
                <td className={td}>{row.woo}</td>
                <td className={td}>{row.custom}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        The full comparison is in{' '}
        <Link href="/blog/shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal" className={linkClass}>
          Shopify vs WooCommerce vs a custom store
        </Link>
        .
      </p>
    </Row>
  );
}

const PAYMENT_ROWS: Array<{ method: string; setup: string }> = [
  {
    method: 'Cash on delivery',
    setup: 'Set up on every store. Orders arrive with the details your riders or courier need, and the order can be confirmed by WhatsApp or a call before dispatch.',
  },
  {
    method: 'eSewa, Khalti and Fonepay',
    setup: 'Connected at checkout, with each payment confirmed on the server with the provider, so an unpaid order is never marked as paid.',
  },
  {
    method: 'Bank transfer and ConnectIPS',
    setup: 'Can be offered for higher-value orders. Unless it is automated, the order is held until you check the payment proof.',
  },
  {
    method: 'Delivery charges',
    setup: 'Set by area, for example inside and outside the Kathmandu valley, with the delivery time shown on the product page.',
  },
  {
    method: 'Couriers',
    setup: 'Inside the valley you can deliver yourself; outside it, a courier that covers your districts and collects cash on delivery for you.',
  },
];

/** Payments and delivery, the part most specific to selling online in Nepal. */
export function EcommercePaymentsDelivery() {
  return (
    <Row label="Payments & Delivery">
      <h2 className="max-w-2xl font-display text-h3">How payments and delivery are set up for Nepali shoppers</h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[30rem] border-collapse text-sm">
          <caption className="sr-only">Payment methods and delivery set up on online stores in Nepal</caption>
          <thead>
            <tr>
              <th scope="col" className={th}>Method</th>
              <th scope="col" className={th}>How it is set up</th>
            </tr>
          </thead>
          <tbody>
            {PAYMENT_ROWS.map((row) => (
              <tr key={row.method}>
                <th scope="row" className={th}>{row.method}</th>
                <td className={td}>{row.setup}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        Before launch, every method is tested with a real order on a real phone, including a cancelled payment. See the{' '}
        <Link href="/blog/esewa-khalti-payment-integration-guide" className={linkClass}>
          eSewa and Khalti integration guide
        </Link>{' '}
        for how the server-side check works.
      </p>
    </Row>
  );
}
