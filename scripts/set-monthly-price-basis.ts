/**
 * One-off (2026-12-21): mark the monthly services as monthly.
 *
 * meta-ads, google-ads, digital-marketing and ecommerce-marketing all charge
 * from NPR 15,000 per month (src/data/pricing.ts, /pricing and their own
 * copy), but `services.price_basis` was NULL, so the page's "Starting from"
 * box read "NPR 15,000" with no "per month" and the Service schema published
 * a one-off price. Answer engines read that as a one-off fee.
 *
 * seo-services stays as it is (it has a one-off audit and a monthly plan at
 * the same figure), and ai-search is left until its price is settled
 * (NPR 10,000 on the page, NPR 20,000 on /pricing).
 *
 * Dry run by default:   npx tsx scripts/set-monthly-price-basis.ts
 * Apply (backs up the rows first, one transaction):
 *                       npx tsx scripts/set-monthly-price-basis.ts --apply
 * Idempotent.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-21-monthly-price-basis.json';
const SLUGS = ['meta-ads', 'google-ads', 'digital-marketing', 'ecommerce-marketing'];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const rows = (
      await client.query(`select slug, from_npr, price_basis from services where slug = any($1)`, [SLUGS])
    ).rows;
    if (rows.length !== SLUGS.length) throw new Error(`Expected ${SLUGS.length} rows, found ${rows.length}`);
    const todo = rows.filter((row) => row.price_basis !== 'monthly');
    for (const row of rows) {
      console.log(`${row.slug}: from_npr ${row.from_npr}, price_basis ${row.price_basis ?? 'NULL'}${row.price_basis === 'monthly' ? ' (already monthly)' : ' → monthly'}`);
    }
    if (!todo.length) return console.log('Nothing to change.');
    if (!APPLY) return console.log('\nDry run. Re-run with --apply to write.');

    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(BACKUP, JSON.stringify(rows, null, 2));
    console.log(`Backup written to ${BACKUP}`);
    await client.query('begin');
    await client.query(
      `update services set price_basis = 'monthly', updated_at = now() where slug = any($1) and price_basis is distinct from 'monthly'`,
      [todo.map((row) => row.slug)],
    );
    await client.query('commit');
    console.log(`Updated ${todo.length} rows.`);
  } catch (error) {
    await client.query('rollback').catch(() => {});
    throw error;
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
