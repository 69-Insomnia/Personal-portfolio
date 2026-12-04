/**
 * One-off (2026-12-04): shorter, cleaner overview copy for
 * /services/web-development. Updates `services.description` (the Overview
 * paragraph) and `seo_meta.ai_answer` (the quotable answer block under it).
 * Same description text as src/data/services.ts. Idempotent; one transaction.
 *
 * Run: npx tsx scripts/rewrite-web-development-overview.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const SLUG = 'web-development';

const DESCRIPTION =
  "I'm Dipendra Guragain, an ecommerce website developer in Nepal, based in Kathmandu. I build online stores, business websites and custom web apps that load fast, rank on Google and turn visitors into enquiries and sales. Every project covers planning, design, development, local payments, SEO, tracking and launch support, built on the platform that fits your business: Shopify, WooCommerce, WordPress, React or Next.js.";

const AI_ANSWER =
  'Dipendra Guragain is an ecommerce website developer in Nepal, based in Kathmandu. He builds online stores, business websites and custom web apps with Shopify, WooCommerce, WordPress, React and Next.js. Every store includes local checkout (eSewa, Khalti, Fonepay and cash on delivery), fast mobile pages, SEO-ready structure with product schema, and GA4 and Meta Pixel tracking tested with a real order. Business websites start from NPR 40,000 and online stores from NPR 60,000, with the price fixed in writing before work starts. Clients work with him directly, in Kathmandu or remotely across Nepal.';

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const a = await client.query(
      'update services set description=$2, updated_at=now() where slug=$1', [SLUG, DESCRIPTION]);
    if (a.rowCount !== 1) throw new Error('services row not found');
    const b = await client.query(
      "update seo_meta set ai_answer=$2, updated_at=now() where entity_type='service' and entity_slug=$1",
      [SLUG, AI_ANSWER]);
    if (b.rowCount !== 1) throw new Error('seo_meta row not found');
    await client.query('commit');
    console.log('ok', SLUG);
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}
main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
