/**
 * One-off (2026-12-03): remove email and SMS marketing from
 * /services/ecommerce-marketing — it is not a service offered.
 *
 * Pushes the cleaned copy from src/data/services.ts (short description,
 * description, body, deliverables) and rewrites the seo_meta description,
 * AI answer and FAQ answers. Runs in one transaction and rolls back if any
 * "email" or "SMS" is still left in what it writes. Idempotent.
 *
 * Run: npx tsx scripts/remove-email-marketing-ecommerce.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';

const SLUG = 'ecommerce-marketing';
const MENTIONS = /\be-?mails?\b|\bsms\b/i;

const META_DESCRIPTION =
  'Ecommerce marketing expert in Nepal and Kathmandu: Meta and Google Ads, social media and WhatsApp campaigns that bring online stores profitable orders. From NPR 15,000/month.';
const AI_ANSWER =
  'Dipendra Guragain is an ecommerce marketing expert in Nepal, based in Kathmandu, who plans and runs Meta and Instagram ads, Google Search and Shopping ads, and WhatsApp marketing for online stores. Tracking comes first, with the Pixel, Conversions API and GA4 purchase events, so results are measured in orders, cost per purchase and return on ad spend, including cash on delivery returns. Clients work directly with him and get a monthly report. Management starts from NPR 15,000 per month plus ad spend paid directly to Meta or Google.';

/** Phrase-level fixes for the FAQ answers already in the database. */
const FAQ_FIXES: Array<[RegExp, string]> = [
  [/Meta, Google, WhatsApp and email marketing/g, 'Meta, Google and WhatsApp marketing'],
  [/Tracking and email-flow setup/g, 'Tracking and catalogue setup'],
  [/WhatsApp, email and retention campaigns/g, 'social media and WhatsApp campaigns'],
  [/,? (?:and )?email(?: and SMS)?(?: flows| retention| marketing)?/g, ''],
];

interface Faq { question: string; answer: string }

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const s = services.find((x) => x.slug === SLUG);
  if (!s) throw new Error('service missing from src/data/services.ts');

  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const cur = await client.query(
      `select faqs from seo_meta where entity_type='service' and entity_slug=$1`, [SLUG]);
    if (cur.rowCount !== 1) throw new Error('seo_meta row not found');

    const faqs: Faq[] = (cur.rows[0].faqs ?? []).map((f: Faq) => ({
      question: f.question,
      answer: FAQ_FIXES.reduce((text, [re, to]) => text.replace(re, to), f.answer),
    }));

    const written = [s.shortDescription, s.description, s.body, s.deliverables, META_DESCRIPTION, AI_ANSWER, faqs];
    const left = JSON.stringify(written).match(new RegExp(`.{0,60}${MENTIONS.source}.{0,60}`, 'gi'));
    if (left) throw new Error(`still mentions email/SMS:\n  ${left.join('\n  ')}`);

    const a = await client.query(
      `update services set short_description=$2, description=$3, body=$4, deliverables=$5, updated_at=now() where slug=$1`,
      [SLUG, s.shortDescription, s.description, JSON.stringify(s.body ?? []), s.deliverables ?? []]);
    if (a.rowCount !== 1) throw new Error('services row not found');
    await client.query(
      `update seo_meta set meta_description=$2, ai_answer=$3, faqs=$4, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, META_DESCRIPTION, AI_ANSWER, JSON.stringify(faqs)]);
    await client.query('commit');
    console.log('ok', SLUG, 'faqs', faqs.length);
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}
main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
