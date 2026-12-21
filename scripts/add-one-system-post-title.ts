/**
 * One-off (2026-12-21): give /blog/ecommerce-one-system its own SEO title.
 *
 * The post had no seo_meta row, so its title was the post title (42
 * characters; the name suffix would pass 60), which `clampTitle` padded to
 * "Ecommerce Is One System, Not Four Channels in Kathmandu". Inserts a row
 * with only the titles set; every other field still falls back to the post.
 *
 * Dry run by default; --apply inserts. Idempotent (skips if the row exists).
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const APPLY = process.argv.includes('--apply');
const SLUG = 'ecommerce-one-system';
const TITLE = 'Ecommerce Is One System: Store, Search, Ads and Tracking';

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const existing = (
      await client.query(`select meta_title from seo_meta where entity_type = 'post' and entity_slug = $1`, [SLUG])
    ).rows[0];
    if (existing) return console.log(`Row exists (meta_title: ${JSON.stringify(existing.meta_title)}). Nothing to change.`);
    console.log(`Insert seo_meta post/${SLUG}: meta_title, og_title, twitter_title = "${TITLE}" (${TITLE.length} chars)`);
    if (!APPLY) return console.log('Dry run. Re-run with --apply to write.');
    await client.query(
      `insert into seo_meta (entity_type, entity_slug, meta_title, og_title, twitter_title)
       values ('post', $1, $2, $2, $2)`,
      [SLUG, TITLE],
    );
    console.log('Inserted.');
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
