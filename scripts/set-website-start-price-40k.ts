/**
 * One-off (2026-12-04): websites start from NPR 40,000, not 45,000.
 *
 * In `services`, `seo_meta` and `posts` only:
 *  - every text/jsonb column: "NPR 45,000" → "NPR 40,000"
 *  - jsonb: "minPrice": 45000 / "price": 45000 → 40000 (custom JSON-LD)
 *  - services.from_npr 45000 → 40000
 * Prints each change. One transaction; idempotent.
 *
 * Run: npx tsx scripts/set-website-start-price-40k.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const TABLES = ['services', 'seo_meta', 'posts'];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    for (const table of TABLES) {
      const cols = await client.query(
        `select column_name, data_type from information_schema.columns
         where table_schema='public' and table_name=$1 and data_type in ('text','jsonb','character varying')`,
        [table]);
      for (const { column_name: c, data_type: t } of cols.rows) {
        const q = `"${c}"`;
        const sql = t === 'jsonb'
          ? `update ${table} set ${q} = regexp_replace(replace(${q}::text, 'NPR 45,000', 'NPR 40,000'),
               '"(minPrice|price|lowPrice)": ?"?45000"?', '"\\1": 40000', 'g')::jsonb
             where ${q}::text like '%NPR 45,000%' or ${q}::text ~ '"(minPrice|price|lowPrice)": ?"?45000'`
          : `update ${table} set ${q} = replace(${q}, 'NPR 45,000', 'NPR 40,000') where ${q} like '%NPR 45,000%'`;
        const r = await client.query(sql);
        if (r.rowCount) console.log(`${table}.${c}: ${r.rowCount} row(s)`);
      }
    }
    const f = await client.query('update services set from_npr=40000 where from_npr=45000');
    console.log(`services.from_npr: ${f.rowCount} row(s)`);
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
