/**
 * One-off (2026-12-12): in the homepage's meta keywords, replace
 * "ecommerce seo nepal", "google ads nepal" and "meta ads nepal" with
 * "ecommerce website developer in nepal", "ecommerce marketing expert in nepal"
 * and "ecommerce seo expert in nepal", in the same positions.
 *
 * Dry run by default. Apply (backs up the row to docs/backups/ first):
 *   npx tsx scripts/homepage-keyword-swap.ts --apply
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-12-homepage-keyword-swap.json';
const SWAP: Record<string, string> = {
  'ecommerce seo nepal': 'ecommerce website developer in nepal',
  'google ads nepal': 'ecommerce marketing expert in nepal',
  'meta ads nepal': 'ecommerce seo expert in nepal',
};

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const { rows } = await client.query(
      "select * from seo_meta where entity_type='page' and entity_slug='home'",
    );
    if (rows.length !== 1) throw new Error(`expected 1 homepage row, got ${rows.length}`);
    const row = rows[0];
    const before: string[] = row.keywords ?? [];
    const after = before.map((k) => SWAP[k.toLowerCase()] ?? k);
    console.log('before:', before);
    console.log('after: ', after);
    if (JSON.stringify(before) === JSON.stringify(after)) {
      console.log('Nothing to change.');
      return;
    }
    if (!APPLY) {
      console.log('Dry run. Re-run with --apply to write.');
      return;
    }
    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(BACKUP, JSON.stringify(row, null, 2));
    await client.query(
      "update seo_meta set keywords=$1, updated_at=now() where entity_type='page' and entity_slug='home'",
      [after],
    );
    console.log(`Applied. Backup: ${BACKUP}`);
  } finally {
    await client.end();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
