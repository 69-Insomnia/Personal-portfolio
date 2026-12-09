/**
 * One-off (2026-12-09): same treatment as
 * scripts/tune-web-development-ecommerce-keywords.ts, for
 * /services/ecommerce-marketing. The title is left as it is.
 *
 * - keywords: the set from src/data/seo.ts ("best" and "hire" ecommerce
 *   marketing expert in Nepal and in Kathmandu)
 * - meta, OG and Twitter descriptions: lead with "Hire an ecommerce marketing
 *   expert in Nepal and Kathmandu"
 * - body: price heading, plus the choose-the-best and how-to-hire sections
 *
 * Saves the current rows to docs/backups/ first. Idempotent.
 * Run: npx tsx scripts/tune-ecommerce-marketing-keywords.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'ecommerce-marketing';
const DESCRIPTION =
  'Hire an ecommerce marketing expert in Nepal and Kathmandu: Meta and Google Ads, social and WhatsApp campaigns for online stores. From NPR 15,000 a month.';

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
    // Second run the same day keeps the first backup and adds this one.
    const file = 'docs/backups/2026-12-09-tune-ecommerce-marketing-keywords-2.json';
    writeFileSync(file, JSON.stringify({ seo_meta: meta.rows[0], services: svc.rows[0] }, null, 2));
    console.log('backup written', file);

    await client.query('begin');
    await client.query(`update services set body=$2, updated_at=now() where slug=$1`,
      [SLUG, JSON.stringify(s.body ?? [])]);
    await client.query(
      `update seo_meta set keywords=$2, focus_keyword=$3, meta_description=$4, og_description=$4,
         twitter_description=$4, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, kw, kw[0], DESCRIPTION]);
    await client.query('commit');
    console.log('ok', SLUG, 'keywords', kw.length, 'sections', (s.body ?? []).length);
  } catch (e) {
    await client.query('rollback').catch(() => {});
    throw e;
  } finally {
    await client.end();
  }
}
main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
