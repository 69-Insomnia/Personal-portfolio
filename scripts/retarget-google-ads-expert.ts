/**
 * One-off (2026-11-29): retarget /services/google-ads to lead with
 * "Google Ads Expert in Nepal / Kathmandu".
 *
 * Pushes the services row copy from src/data/services.ts and rewrites the
 * seo_meta description, keywords, focus keyword, FAQs and ai_answer. Leaves
 * `from_npr` and the existing price FAQ as the admin set them.
 *
 * Run: npx tsx scripts/retarget-google-ads-expert.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'google-ads';

const META_DESCRIPTION =
  'Google Ads expert in Nepal and Kathmandu: Search, Shopping, Performance Max, YouTube and remarketing campaigns with verified conversion tracking and monthly reports.';

const AI_ANSWER =
  'Dipendra Guragain is a Google Ads expert in Nepal, based in Kathmandu, who sets up and manages Google Ads for businesses and online stores. He runs Search, Shopping, Performance Max, YouTube, Display and remarketing campaigns, verifies conversion tracking in Google Ads and GA4 before optimising, keeps accounts tight with maintained negative keywords, and covers Romanized Nepali searches that English-only accounts miss. Clients get one person who builds, manages and reports on the account, with monthly reporting on cost per enquiry or sale and return on ad spend. Ad spend is paid directly to Google.';

const NEW_FAQS = [
  {
    question: 'Who is the best Google Ads expert in Nepal?',
    answer:
      'Choose someone who sets up conversion tracking first, shows you the search terms your money is spent on, and reports on enquiries and sales rather than clicks. Dipendra Guragain is a Google Ads expert in Kathmandu who works that way for businesses and online stores across Nepal.',
  },
  {
    question: 'Are you a Google Ads expert in Kathmandu?',
    answer:
      'Yes. I am a Google Ads expert and Google Ads specialist based in Kathmandu, managing Search, Shopping, Performance Max, YouTube and remarketing campaigns for businesses across Nepal.',
  },
  {
    question: 'Do you run Google Shopping ads for ecommerce stores in Nepal?',
    answer:
      'Yes. I set up Google Merchant Center, fix product feed errors, and run Shopping or Performance Max campaigns split by margin and best sellers, alongside Search campaigns for brand and high-intent product searches.',
  },
  {
    question: 'How quickly do Google Ads bring results?',
    answer:
      'Search campaigns can bring enquiries or sales within days of going live, because they reach people already searching. The first two to four weeks are spent learning which keywords and ads convert, and results usually improve month on month as wasted spend is cut.',
  },
];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const s = services.find((x) => x.slug === SLUG);
  if (!s?.seoTitle) throw new Error('google-ads missing seoTitle');
  const kw = serviceKeywords[SLUG] ?? [];

  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const cur = await client.query(
      `select faqs from seo_meta where entity_type='service' and entity_slug=$1`,
      [SLUG],
    );
    if (cur.rowCount !== 1) throw new Error('seo_meta row not found');
    // Keep the existing FAQs except the old "Are you a Google Ads expert in Nepal?"
    // (replaced by the new identity questions above).
    const kept = (cur.rows[0].faqs ?? []).filter(
      (f: { question: string }) => !/^Are you a Google Ads expert/i.test(f.question),
    );
    // Idempotent: never keep an earlier copy of one of the new questions.
    const newQs = new Set(NEW_FAQS.map((f) => f.question));
    const faqs = [...NEW_FAQS, ...kept.filter((f: { question: string }) => !newQs.has(f.question))];

    const a = await client.query(
      `update services set short_description=$2, description=$3, body=$4, updated_at=now() where slug=$1`,
      [SLUG, s.shortDescription, s.description, JSON.stringify(s.body ?? [])],
    );
    if (a.rowCount !== 1) throw new Error('services row not found');
    await client.query(
      `update seo_meta set meta_title=$2, meta_description=$3, keywords=$4, focus_keyword=$5,
         faqs=$6, ai_answer=$7, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, s.seoTitle, META_DESCRIPTION, kw, kw[0], JSON.stringify(faqs), AI_ANSWER],
    );
    await client.query('commit');
    console.log('ok', SLUG, '|', s.seoTitle, '| desc', META_DESCRIPTION.length, '| faqs', faqs.length);
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}

main().catch((e) => {
  console.error('FAIL:', e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
