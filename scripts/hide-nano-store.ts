/**
 * One-off (2026-12-22): hide every Nano Store mention in the database.
 * Unpublishes the case study and the experience entry (nothing is deleted) and
 * strips the sentences that name the store. Original rows are saved in
 * .nano-backup.json.
 *
 * Run: npx tsx scripts/hide-nano-store.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

type Row = Record<string, any>;

const rules: [RegExp, string][] = [
  [/ ?\(Nanostore, October 2026\)/g, ', October 2026'],
  [/The Nano Store and DrillThru case studies show/g, 'The DrillThru case study shows'],
  [/ ?For Nano Store, this grew the site[^"]*?a month\./g, ''],
  [/ ?His work for Nano Store[^"]*?keywords\./g, ''],
  [/ whose work for Nano Store grew it[^"]*?ranking keywords, and who/g, ' who'],
  [/ ?Nano Store is mine:[^"]*?keywords\./g, ''],
  [/ ?Nano Store grew to 15,000\+ monthly organic visits\./g, ''],
  [/ that grew Nano Store to 15,000\+ monthly visits/g, ''],
  [/My \[Nano Store case study\].*?keyword figures\. /g, ''],
  [/## Want to see it applied to a real store\?/g, '## Want a second pair of eyes on your store?'],
];

const fix = (v: any): any =>
  typeof v === 'string'
    ? rules.reduce((s, [r, n]) => s.replace(r, n), v)
    : Array.isArray(v)
      ? v.map(fix)
      : v && typeof v === 'object'
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fix(x)]))
        : v;

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const backup = JSON.parse(readFileSync('.nano-backup.json', 'utf8'));

  const c = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await c.connect();
  try {
    await c.query('begin');
    const cols = (
      await c.query(
        `select table_name, column_name, data_type from information_schema.columns where table_schema='public'`,
      )
    ).rows;
    const type = (t: string, k: string): string | undefined =>
      cols.find((r: Row) => r.table_name === t && r.column_name === k)?.data_type;

    for (const table of ['seo_meta', 'posts', 'services']) {
      for (const row of (backup[table] ?? []) as Row[]) {
        if (row.entity_slug === 'nano-store-ecommerce-seo') continue;
        const keys = table === 'seo_meta' ? ['entity_type', 'entity_slug'] : ['slug'];
        const where = (from: number) => keys.map((k, i) => `"${k}"=$${from + i}`).join(' and ');
        const vals = keys.map((k) => row[k]);
        const src =
          table === 'services'
            ? { ...row, body: row.body.filter((s: Row) => s.heading !== 'What results has ecommerce SEO produced?') }
            : row;

        for (const k of Object.keys(row)) {
          const next = fix(src[k]);
          if (JSON.stringify(next) === JSON.stringify(row[k])) continue;
          const value = type(table, k)?.startsWith('json') ? JSON.stringify(next) : next;
          await c.query(`update "${table}" set "${k}"=$1 where ${where(2)}`, [value, ...vals]);
          console.log('set', table, vals.join('/'), k);
        }

        const after = (await c.query(`select x::text t from "${table}" x where ${where(1)}`, vals)).rows[0].t;
        const left = after.match(/.{0,80}nano.?store.{0,80}/i);
        if (left) console.log('LEFT', table, vals.join('/'), left[0]);
      }
    }

    const expKey = backup.experience?.[0]?.id ? 'id' : 'slug';
    for (const [t, key, val] of [
      ['projects', 'slug', 'nano-store-ecommerce-seo'],
      ['experience', expKey, 'nano-store'],
    ]) {
      const r = await c.query(`update "${t}" set published=false where "${key}"=$1`, [val]);
      console.log('unpublished', t, r.rowCount);
    }
    await c.query('commit');
  } catch (e) {
    await c.query('rollback');
    throw e;
  } finally {
    await c.end();
  }
}

main().catch((e) => {
  console.error('FAIL:', e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
