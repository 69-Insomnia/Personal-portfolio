/**
 * One-off (2026-12-05): the first daily SEO report found three service meta
 * descriptions over 160 characters. ecommerce-marketing was cut off at
 * "From NPR…" in Google. Only seo_meta.meta_description changes.
 * One transaction; idempotent.
 *
 * Run: npx tsx scripts/shorten-meta-descriptions-2.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const DESCRIPTIONS: Record<string, string> = {
  'seo-services':
    'SEO expert in Nepal and Kathmandu: technical SEO, product and category pages and content that grew Nano Store to 15,000+ monthly visits. From NPR 15,000.',
  'google-ads':
    'Google Ads expert in Nepal and Kathmandu: Search, Shopping, Performance Max and remarketing campaigns with verified conversion tracking and monthly reports.',
  'ecommerce-marketing':
    'Ecommerce marketing expert in Nepal and Kathmandu: Meta and Google Ads, social media and WhatsApp campaigns for online stores. From NPR 15,000 a month.',
};

async function main() {
  for (const [slug, text] of Object.entries(DESCRIPTIONS)) {
    if (text.length > 160) throw new Error(`${slug} is ${text.length} characters`);
  }
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    for (const [slug, text] of Object.entries(DESCRIPTIONS)) {
      const r = await client.query(
        `update seo_meta set meta_description=$2, updated_at=now()
         where entity_type='service' and entity_slug=$1`,
        [slug, text]);
      console.log(`${slug}: ${r.rowCount} row(s), ${text.length} chars`);
    }
    await client.query('commit');
    console.log('ok');
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}
main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
