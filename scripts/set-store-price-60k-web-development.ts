/**
 * One-off (2026-12-04): ecommerce stores start at NPR 60,000, not 40,000.
 *
 * Rewrites every "NPR 40,000" in the web-development rows of `services` and
 * `seo_meta` (body, descriptions, AI answer, FAQs, stats). On that page every
 * NPR 40,000 refers to ecommerce packages; the WordPress business-site price
 * lives on /technologies/wordpress and is not in these rows. Prints each
 * change, runs in one transaction. Idempotent.
 *
 * Run: npx tsx scripts/set-store-price-60k-web-development.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const SLUG = 'web-development';
const FROM = /NPR 40,000/g;
const TO = 'NPR 60,000';

async function rewrite(client: pg.Client, table: string, where: string) {
  const res = await client.query(`select * from ${table} where ${where}`, [SLUG]);
  if (res.rowCount !== 1) throw new Error(`${table}: expected 1 row, got ${res.rowCount}`);
  const row = res.rows[0];
  const sets: string[] = [];
  const values: unknown[] = [SLUG];
  for (const [col, value] of Object.entries(row)) {
    if (value === null || value instanceof Date || typeof value === 'number' || typeof value === 'boolean') continue;
    const isJson = typeof value === 'object';
    const text = isJson ? JSON.stringify(value) : String(value);
    if (!FROM.test(text)) continue;
    FROM.lastIndex = 0;
    for (const m of text.matchAll(/.{0,60}NPR 40,000.{0,30}/g)) console.log(`  ${table}.${col}: …${m[0]}…`);
    // text[] columns arrive as string arrays and go back as arrays; jsonb
    // (objects or arrays of objects) goes back as JSON text.
    const textArray = Array.isArray(value) && value.every((v) => typeof v === 'string');
    values.push(
      textArray
        ? (value as string[]).map((v) => v.replace(FROM, TO))
        : text.replace(FROM, TO),
    );
    sets.push(`${col}=$${values.length}`);
  }
  if (!sets.length) {
    console.log(`  ${table}: nothing to change`);
    return;
  }
  await client.query(`update ${table} set ${sets.join(', ')}, updated_at=now() where ${where}`, values);
  console.log(`  ${table}: updated ${sets.length} column(s)`);
}

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    await rewrite(client, 'services', 'slug=$1');
    await rewrite(client, 'seo_meta', "entity_type='service' and entity_slug=$1");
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
