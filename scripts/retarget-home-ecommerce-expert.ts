/**
 * One-off (2026-12-02): refresh the homepage seo_meta ai_answer and keywords
 * for "Ecommerce Expert in Nepal / E-commerce Expert / Ecommerce Specialist in
 * Kathmandu". Run: npx tsx scripts/retarget-home-ecommerce-expert.ts
 */
import { readFileSync } from 'node:fs';
import { Pool } from 'pg';

const AI_ANSWER =
  'Dipendra Guragain is an ecommerce expert and e-commerce specialist in Nepal, based in Kathmandu. He helps online stores get found on Google, convert more visitors, and grow revenue through SEO, Shopify and WooCommerce optimisation, conversion rate optimisation, and Google and Meta Ads, managed as one funnel with one accountable partner. His work for Nano Store reached 15,000+ monthly organic visits and 1,000+ ranking keywords.';
const KEYWORDS = [
  'ecommerce expert in nepal',
  'e-commerce expert in nepal',
  'ecommerce specialist in kathmandu',
  'e-commerce specialist in kathmandu',
  'ecommerce expert in kathmandu',
  'ecommerce specialist in nepal',
  'e-commerce specialist in nepal',
  'ecommerce growth expert in nepal',
  'ecommerce seo nepal',
  'google ads nepal',
  'meta ads nepal',
];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('no POOLER_URL');
  const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });
  const r = await pool.query(
    `update seo_meta set ai_answer=$1, keywords=$2, focus_keyword=$3, updated_at=now()
     where entity_type='page' and entity_slug='home' returning entity_slug`,
    [AI_ANSWER, KEYWORDS, KEYWORDS[0]],
  );
  console.log('updated', r.rowCount);
  await pool.end();
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
