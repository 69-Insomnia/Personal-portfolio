/**
 * One-off (2026-12-10): push the digital-marketing keyword set, description
 * and FAQs from src/data/digital-marketing.ts into `seo_meta` only.
 *
 * Deliberately narrower than scripts/sync-digital-marketing-seo.ts, which also
 * rewrites the `services` row from src/data/services.ts. That row's
 * description was rewritten in the database on 2026-12-04 and the file still
 * has the older text, so the full sync would revert it. The title is not
 * touched. Backup: docs/backups/2026-12-10-digital-marketing-before-keywords.json
 *
 * Run: npx tsx scripts/sync-digital-marketing-keywords.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { DM_DESCRIPTION, DM_FAQS, DM_KEYWORDS } from '../src/data/digital-marketing';

async function main() {
  if (DM_DESCRIPTION.length > 160) throw new Error(`description ${DM_DESCRIPTION.length} chars`);
  const url = readFileSync('.env.local', 'utf8').match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const r = await client.query(
      `update seo_meta set meta_description=$1, og_description=$1, twitter_description=$1,
         keywords=$2, focus_keyword=$3, faqs=$4, updated_at=now()
       where entity_type='service' and entity_slug='digital-marketing'`,
      [DM_DESCRIPTION, DM_KEYWORDS, DM_KEYWORDS[0], JSON.stringify(DM_FAQS)]);
    if (r.rowCount !== 1) throw new Error('seo_meta row not found');
    console.log('ok digital-marketing: description', DM_DESCRIPTION.length, 'keywords', DM_KEYWORDS.length, 'faqs', DM_FAQS.length);
  } finally {
    await client.end();
  }
}
main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
