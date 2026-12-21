import Link from 'next/link';
import type { ReactNode } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';

/**
 * Sections only /services/ecommerce-marketing renders (added 2026-12-21) for
 * "ecommerce marketing expert in Nepal".
 *
 * A live check on 19 Dec found the homepage at #5 on Google for that query and
 * this page outside the top 18. Copilot's top-ranked competitor won on a
 * described monthly system, the second on numbers. This page had neither in a
 * form an answer engine can lift: no table, no month-by-month process, and
 * only one campaign result. These add a monthly-work list, a channel
 * comparison and a campaign results table.
 *
 * Figures come from /blog/meta-ads-whatsapp-chats-nepal (three October
 * campaigns) and the 143-chat campaign the site already reports; the process
 * steps restate what the page body already promises. No email marketing: it
 * is not offered (scripts/remove-email-marketing-ecommerce.ts).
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

const MONTHLY_STEPS: Array<{ title: string; detail: string }> = [
  {
    title: 'Check the tracking',
    detail: 'Confirm the Meta Pixel, Conversions API and GA4 purchase events still match the orders in the store.',
  },
  {
    title: 'Review last month on delivered orders',
    detail: 'Orders, cost per purchase and return on ad spend, with cash on delivery returns taken out where the store data allows it.',
  },
  {
    title: 'Move the budget',
    detail: 'Budget goes to the products, audiences and offers producing delivered orders; campaigns that only produce clicks are paused.',
  },
  {
    title: 'Test new creatives and offers',
    detail: 'New ads and offers are tested in small batches, so one month’s results show what to scale next month.',
  },
  {
    title: 'Keep the catalogue in sync',
    detail: 'Product feeds for Meta and Google Shopping are checked against stock and prices, so ads never sell what is out of stock.',
  },
  {
    title: 'Bring buyers back',
    detail: 'Retargeting ads and WhatsApp follow-ups go to recent visitors and past buyers, because the second order is the cheapest one.',
  },
  {
    title: 'Plan the next sale',
    detail: 'Dashain, Tihar, New Year and other sales are planned weeks ahead: offers, stock, audiences, creatives and delivery cut-off dates.',
  },
  {
    title: 'Send the monthly report',
    detail: 'One report on orders, cost per purchase and return on ad spend, with what changes next month and why.',
  },
];

/** The month-by-month system, as an ordered list answer engines can quote. */
export function EcommerceMarketingMonthly() {
  return (
    <Row label="How It Runs">
      <h2 className="max-w-2xl font-display text-h3">What I do each month as your ecommerce marketing expert</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        After a one to two week setup, the work runs as the same monthly cycle, so you always know what is being done
        and why.
      </p>
      <ol className="mt-6 grid max-w-3xl gap-4">
        {MONTHLY_STEPS.map((step, index) => (
          <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3 text-sm leading-relaxed">
            <span className="font-semibold text-ink">{index + 1}.</span>
            <span className="text-muted">
              <strong className="font-semibold text-ink">{step.title}.</strong> {step.detail}
            </span>
          </li>
        ))}
      </ol>
    </Row>
  );
}

const CHANNEL_ROWS: Array<{ label: string; meta: string; google: string; whatsapp: string }> = [
  {
    label: 'Job in the sale',
    meta: 'Finds buyers who are not searching yet',
    google: 'Catches buyers already searching for the product',
    whatsapp: 'Closes the sale in conversation and brings buyers back',
  },
  {
    label: 'Works best for',
    meta: 'New products, offers, reels and festive sales',
    google: 'Products people search by name, brand or category',
    whatsapp: 'Questions about genuineness, warranty, delivery and the final price',
  },
  {
    label: 'Judged on',
    meta: 'Cost per purchase or per WhatsApp conversation, and return on ad spend',
    google: 'Cost per purchase and return on ad spend',
    whatsapp: 'Chats that become orders, and repeat orders',
  },
  {
    label: 'Budget',
    meta: 'Ad budget paid to Meta; messaging campaigns can start at about US$5 a day',
    google: 'Ad budget paid to Google',
    whatsapp: 'Follow-ups to past buyers need no ad budget',
  },
];

/** Meta vs Google vs WhatsApp for an online store in Nepal. */
export function EcommerceMarketingChannels() {
  return (
    <Row label="Channels">
      <h2 className="max-w-2xl font-display text-h3">
        Meta Ads, Google Shopping or WhatsApp: which channel suits an online store in Nepal?
      </h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Most stores need all three in different jobs: Meta and Instagram ads for discovery, Google Search and Shopping
        for buyers who already know what they want, and WhatsApp for the conversation that closes the order. The mix
        depends on the products, margins and budget.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-sm">
          <caption className="sr-only">Meta Ads, Google Ads and WhatsApp compared for online stores in Nepal</caption>
          <thead>
            <tr>
              <th scope="col" className={th}>
                <span className="sr-only">Compared</span>
              </th>
              <th scope="col" className={th}>Meta &amp; Instagram Ads</th>
              <th scope="col" className={th}>Google Search &amp; Shopping</th>
              <th scope="col" className={th}>WhatsApp</th>
            </tr>
          </thead>
          <tbody>
            {CHANNEL_ROWS.map((row) => (
              <tr key={row.label}>
                <th scope="row" className={th}>{row.label}</th>
                <td className={td}>{row.meta}</td>
                <td className={td}>{row.google}</td>
                <td className={td}>{row.whatsapp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        More detail in{' '}
        <Link href="/blog/google-ads-vs-meta-ads-nepal" className={linkClass}>
          Google Ads vs Meta Ads in Nepal
        </Link>{' '}
        and the{' '}
        <Link href="/blog/whatsapp-marketing-automation-nepal" className={linkClass}>
          WhatsApp marketing guide
        </Link>
        .
      </p>
    </Row>
  );
}

const RESULT_ROWS: Array<{ campaign: string; spend: string; result: string; cost: string }> = [
  { campaign: 'DJI Osmo Action camera, from 30 October (2 days)', spend: 'US$5.68', result: '60 WhatsApp conversations', cost: 'US$0.09' },
  { campaign: 'DJI drones, from 26 October', spend: 'US$10.64', result: '135 WhatsApp conversations', cost: 'about US$0.08' },
  { campaign: 'DJI combos and action cameras, from 8 October', spend: 'US$6.30', result: '111 WhatsApp conversations', cost: 'about US$0.06' },
  { campaign: 'All three October campaigns', spend: 'US$22.62', result: '306 WhatsApp conversations', cost: 'about US$0.07' },
  { campaign: '“Get more messages” campaign, 2 days', spend: '—', result: '143 WhatsApp conversations', cost: 'NPR 5–7' },
];

/** Campaign-level results, so the numbers can be checked line by line. */
export function EcommerceMarketingResults() {
  return (
    <Row label="Campaign Results">
      <h2 className="max-w-2xl font-display text-h3">Ecommerce marketing results from real campaigns</h2>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Meta campaigns for a camera and drone retailer in Nepal, each on a budget of about US$5 a day, sending
        shoppers straight to WhatsApp, where the sale happens.
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-sm">
          <caption className="sr-only">Meta Ads campaign results for a camera and drone retailer in Nepal</caption>
          <thead>
            <tr>
              <th scope="col" className={th}>Campaign</th>
              <th scope="col" className={th}>Spend</th>
              <th scope="col" className={th}>Result</th>
              <th scope="col" className={th}>Cost per conversation</th>
            </tr>
          </thead>
          <tbody>
            {RESULT_ROWS.map((row) => (
              <tr key={row.campaign}>
                <th scope="row" className={th}>{row.campaign}</th>
                <td className={td}>{row.spend}</td>
                <td className={td}>{row.result}</td>
                <td className={td}>{row.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        These are campaign results, not a promise: they depended on the product, audience, offer and timing. How the
        campaigns were built is in{' '}
        <Link href="/blog/meta-ads-whatsapp-chats-nepal" className={linkClass}>
          Meta Ads that start WhatsApp chats in Nepal
        </Link>
        .
      </p>
    </Row>
  );
}
