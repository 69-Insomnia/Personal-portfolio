/**
 * One-off (2026-11-29 audit): shorten `seo_meta.meta_title` values that ran
 * past ~60 characters and were truncated in Google results. Updates only the
 * rows listed; prints before/after.
 *
 * Run: npx tsx scripts/shorten-meta-titles.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const TITLES: Array<[type: string, slug: string, title: string]> = [
  ['page', 'about', 'About Dipendra Guragain | Ecommerce & SEO Specialist'],
  ['post', 'whatsapp-marketing-automation-nepal', 'WhatsApp Marketing in Nepal | Expert in Kathmandu'],
  ['project', 'trip-zone', 'Trip Zone Travel & Tours Case Study | Web Development'],
  ['service', 'cro-website-optimisation', 'CRO Expert in Nepal | Conversion Optimization Kathmandu'],
  ['service', 'google-ads', 'Google Ads Expert in Nepal | Ads Management Kathmandu'],
  ['service', 'local-seo', 'Local SEO Expert in Nepal | Google Maps SEO Kathmandu'],
  ['service', 'meta-ads', 'Facebook & Meta Ads Expert in Nepal | Kathmandu'],
  ['service', 'shopify-woocommerce-wordpress', 'Shopify, WooCommerce & WordPress Development in Nepal'],
  ['service', 'web-development', 'Ecommerce Website Developer in Nepal | Web Development'],
];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    for (const [type, slug, title] of TITLES) {
      if (title.length > 60) throw new Error(`still too long: ${title}`);
      const r = await client.query(
        `update seo_meta set meta_title=$3, updated_at=now()
          where entity_type=$1 and entity_slug=$2
          returning (select meta_title from seo_meta where entity_type=$1 and entity_slug=$2) as old`,
        [type, slug, title],
      );
      if (r.rowCount !== 1) throw new Error(`no seo_meta row for ${type}/${slug}`);
      console.log(`${type}/${slug}: ${r.rows[0].old} -> ${title} (${title.length})`);
    }
    await client.query('commit');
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
