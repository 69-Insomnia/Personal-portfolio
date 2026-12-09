/**
 * One-off (2026-12-09): point /services/web-development at "ecommerce website
 * developer in Nepal / Kathmandu" and its close variants. The title is left
 * exactly as it is.
 *
 * - meta, OG and Twitter descriptions: stores only, from NPR 60,000 (they said
 *   "online stores and websites… websites from NPR 40,000", a second search)
 * - keywords: the ecommerce set from src/data/seo.ts
 * - body: the store-focused headings from src/data/services.ts
 *
 * Saves the current rows to docs/backups/ first. Idempotent.
 * Run: npx tsx scripts/tune-web-development-ecommerce-keywords.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'web-development';
const DESCRIPTION =
  'Ecommerce website developer in Nepal and Kathmandu building online stores on Shopify and WooCommerce with eSewa, Khalti and COD. Stores from NPR 60,000.';

async function main() {
  if (DESCRIPTION.length > 160) throw new Error(`description ${DESCRIPTION.length} chars`);
  const s = services.find((x) => x.slug === SLUG);
  const kw = serviceKeywords[SLUG];
  if (!s || !kw?.length) throw new Error('service or keywords missing');
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const meta = await client.query(`select * from seo_meta where entity_type='service' and entity_slug=$1`, [SLUG]);
    const svc = await client.query(`select body, updated_at from services where slug=$1`, [SLUG]);
    if (meta.rowCount !== 1 || svc.rowCount !== 1) throw new Error('rows missing');
    mkdirSync('docs/backups', { recursive: true });
    const file = 'docs/backups/2026-12-09-tune-web-development-ecommerce-keywords.json';
    writeFileSync(file, JSON.stringify({ seo_meta: meta.rows[0], services: svc.rows[0] }, null, 2));
    console.log('backup written', file);

    await client.query('begin');
    await client.query(`update services set body=$2, updated_at=now() where slug=$1`,
      [SLUG, JSON.stringify(s.body ?? [])]);
    await client.query(
      `update seo_meta set meta_description=$2, og_description=$2, twitter_description=$2,
         keywords=$3, focus_keyword=$4, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, DESCRIPTION, kw, kw[0]]);
    await client.query('commit');
    console.log('ok', SLUG, 'description', DESCRIPTION.length, 'keywords', kw.length, 'sections', (s.body ?? []).length);
  } catch (e) {
    await client.query('rollback').catch(() => {});
    throw e;
  } finally {
    await client.end();
  }
}
main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
