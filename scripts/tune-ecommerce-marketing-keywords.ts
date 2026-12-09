/**
 * One-off (2026-12-09): same treatment as
 * scripts/tune-web-development-ecommerce-keywords.ts, for
 * /services/ecommerce-marketing. Title and description are left as they are
 * (both already name ecommerce marketing in Nepal and Kathmandu).
 *
 * - keywords: the set from src/data/seo.ts (adds "best" and "hire" variants)
 * - body: the price heading from src/data/services.ts
 *
 * Saves the current rows to docs/backups/ first. Idempotent.
 * Run: npx tsx scripts/tune-ecommerce-marketing-keywords.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'ecommerce-marketing';

async function main() {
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
    const file = 'docs/backups/2026-12-09-tune-ecommerce-marketing-keywords.json';
    writeFileSync(file, JSON.stringify({ seo_meta: meta.rows[0], services: svc.rows[0] }, null, 2));
    console.log('backup written', file);

    await client.query('begin');
    await client.query(`update services set body=$2, updated_at=now() where slug=$1`,
      [SLUG, JSON.stringify(s.body ?? [])]);
    await client.query(
      `update seo_meta set keywords=$2, focus_keyword=$3, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, kw, kw[0]]);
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
