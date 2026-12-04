/**
 * One-off (2026-12-04): shorter meta descriptions for three service pages
 * whose database text was over 160 characters, so Google cut them off
 * mid-price ("Stores from NPR…"). Only seo_meta.meta_description changes.
 * One transaction; idempotent.
 *
 * Run: npx tsx scripts/shorten-service-meta-descriptions.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const DESCRIPTIONS: Record<string, string> = {
  'web-development':
    'Ecommerce website developer in Kathmandu, Nepal. Online stores and websites with Shopify, WooCommerce, React and Next.js. Websites from NPR 40,000.',
  'meta-ads':
    'Meta Ads expert in Nepal and Kathmandu: Facebook and Instagram ads for leads, WhatsApp chats and sales, with tracking set up first and a monthly report.',
  'shopify-woocommerce-wordpress':
    'Shopify, WooCommerce and WordPress developer in Nepal. Stores with eSewa, Khalti and COD from NPR 60,000; WordPress websites from NPR 40,000.',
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
        "update seo_meta set meta_description=$2, updated_at=now() where entity_type='service' and entity_slug=$1",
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
