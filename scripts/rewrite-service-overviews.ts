/**
 * One-off (2026-12-04): write the rewritten Overview copy for every service
 * page from src/data/service-overviews.ts.
 *
 *  - services.description  ← description  ("About me" card)
 *  - seo_meta.ai_answer    ← aiAnswer     ("In short" card), where given
 *
 * Only these two fields change. A service with no seo_meta row is reported
 * and skipped, not created. One transaction; idempotent.
 *
 * Run: npx tsx scripts/rewrite-service-overviews.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { SERVICE_OVERVIEWS } from '../src/data/service-overviews';

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    for (const [slug, copy] of Object.entries(SERVICE_OVERVIEWS)) {
      const a = await client.query(
        'update services set description=$2, updated_at=now() where slug=$1', [slug, copy.description]);
      if (a.rowCount !== 1) throw new Error(`services row not found: ${slug}`);
      let answer = 'no answer given';
      if (copy.aiAnswer) {
        const b = await client.query(
          "update seo_meta set ai_answer=$2, updated_at=now() where entity_type='service' and entity_slug=$1",
          [slug, copy.aiAnswer]);
        answer = b.rowCount === 1 ? 'answer updated' : 'no seo_meta row, answer skipped';
      }
      console.log(`${slug}: description updated, ${answer}`);
    }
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
