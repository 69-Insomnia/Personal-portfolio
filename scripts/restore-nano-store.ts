/**
 * One-off (2026-12-22): undo hide-nano-store.ts. Writes back only the columns
 * that script changed, from .nano-backup.json, and republishes the case study
 * and experience entry.
 *
 * Run: npx tsx scripts/restore-nano-store.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

type Row = Record<string, any>;

const CHANGED: [table: string, slug: string, columns: string[]][] = [
  ['seo_meta', 'service/digital-marketing', ['faqs', 'ai_answer']],
  ['seo_meta', 'post/meta-ads-whatsapp-chats-nepal', ['stats']],
  ['seo_meta', 'page/home', ['ai_answer']],
  ['seo_meta', 'service/seo-services', ['faqs', 'ai_answer', 'llm_summary', 'og_description', 'meta_description']],
  ['posts', 'ecommerce-seo-checklist-nepal', ['content']],
  ['services', 'seo-services', ['body', 'description']],
];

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

    for (const [table, id, columns] of CHANGED) {
      const keys = table === 'seo_meta' ? ['entity_type', 'entity_slug'] : ['slug'];
      const vals = id.split('/');
      const row = (backup[table] as Row[]).find((r) => keys.every((k, i) => r[k] === vals[i]));
      if (!row) throw new Error(`no backup row for ${table} ${id}`);
      for (const col of columns) {
        const isJson = cols
          .find((r: Row) => r.table_name === table && r.column_name === col)
          ?.data_type.startsWith('json');
        const where = keys.map((k, i) => `"${k}"=$${i + 2}`).join(' and ');
        const res = await c.query(`update "${table}" set "${col}"=$1 where ${where}`, [
          isJson ? JSON.stringify(row[col]) : row[col],
          ...vals,
        ]);
        if (res.rowCount !== 1) throw new Error(`${table} ${id} ${col}: ${res.rowCount} rows`);
        console.log('restored', table, id, col);
      }
    }

    const expKey = backup.experience?.[0]?.id ? 'id' : 'slug';
    for (const [t, key, val] of [
      ['projects', 'slug', 'nano-store-ecommerce-seo'],
      ['experience', expKey, 'nano-store'],
    ]) {
      const r = await c.query(`update "${t}" set published=true where "${key}"=$1`, [val]);
      console.log('published', t, r.rowCount);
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
