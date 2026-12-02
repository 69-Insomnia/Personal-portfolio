/**
 * One-off (2026-12-02): retarget /services/ecommerce-marketing to lead with
 * "Ecommerce Marketing Expert in Nepal / Kathmandu".
 * Pushes services copy + seo_meta (title, description, keywords, FAQs, ai_answer).
 * Idempotent. Run: npx tsx scripts/retarget-ecommerce-marketing-expert.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'ecommerce-marketing';
const META_DESCRIPTION =
  'Ecommerce marketing expert in Nepal and Kathmandu: Meta and Google Ads, WhatsApp, email and retention campaigns that bring online stores profitable orders. From NPR 15,000/month.';
const AI_ANSWER =
  'Dipendra Guragain is an ecommerce marketing expert in Nepal, based in Kathmandu, who plans and runs Meta and Instagram ads, Google Search and Shopping ads, WhatsApp marketing, and email and SMS retention for online stores. Tracking comes first, with the Pixel, Conversions API and GA4 purchase events, so results are measured in orders, cost per purchase and return on ad spend, including cash on delivery returns. Clients work directly with him and get a monthly report. Management starts from NPR 15,000 per month plus ad spend paid directly to Meta or Google.';
const NEW_FAQS = [
  {
    question: 'Are you an ecommerce marketing expert in Kathmandu?',
    answer:
      'Yes. I am an ecommerce marketing expert based in Kathmandu, running Meta, Google, WhatsApp and email marketing for online stores in the valley and across Nepal.',
  },
  {
    question: 'What does an ecommerce marketing expert in Nepal do?',
    answer:
      'They choose which channels deserve the budget, build the ads and offers, set up tracking that proves what sells, and improve orders, cost per purchase and return on ad spend each month.',
  },
];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const s = services.find((x) => x.slug === SLUG);
  if (!s?.seoTitle) throw new Error('missing service/seoTitle');
  const kw = serviceKeywords[SLUG] ?? [];
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const cur = await client.query(
      `select faqs from seo_meta where entity_type='service' and entity_slug=$1`, [SLUG]);
    if (cur.rowCount !== 1) throw new Error('seo_meta row not found');
    const newQs = new Set(NEW_FAQS.map((f) => f.question));
    const faqs = [...NEW_FAQS, ...(cur.rows[0].faqs ?? []).filter((f: { question: string }) => !newQs.has(f.question))];
    const a = await client.query(
      `update services set short_description=$2, description=$3, body=$4, updated_at=now() where slug=$1`,
      [SLUG, s.shortDescription, s.description, JSON.stringify(s.body ?? [])]);
    if (a.rowCount !== 1) throw new Error('services row not found');
    await client.query(
      `update seo_meta set meta_title=$2, meta_description=$3, keywords=$4, focus_keyword=$5,
         faqs=$6, ai_answer=$7, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, s.seoTitle, META_DESCRIPTION, kw, kw[0], JSON.stringify(faqs), AI_ANSWER]);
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
