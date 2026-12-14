/**
 * One-off (2026-12-14): the Person node's job title says the homepage's
 * target phrase.
 *
 * `site_settings.person_job_title` overrides `identity.role` as the
 * `jobTitle` on every page. It read "Ecommerce Specialist & Growth Expert in
 * Nepal" while the navbar byline (`identity.role`) read "Ecommerce Specialists
 * in Kathmandu, Nepal", so the entity described itself two ways and neither
 * said "ecommerce expert in Nepal", the homepage's title, H1 and focus
 * keyword. Both now read "Ecommerce Expert in Nepal & Kathmandu".
 *
 * Dry run by default:   npx tsx scripts/set-person-job-title-ecommerce-expert.ts
 * Apply (backs up the current row first):
 *                       npx tsx scripts/set-person-job-title-ecommerce-expert.ts --apply
 * Idempotent.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-14-person-job-title.json';
const JOB_TITLE = 'Ecommerce Expert in Nepal & Kathmandu';

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const { rows } = await client.query('select id, person_job_title from site_settings');
    if (rows.length !== 1) throw new Error(`Expected one site_settings row, found ${rows.length}`);
    const [row] = rows;
    if (row.person_job_title === JOB_TITLE) {
      console.log('Nothing to change.');
      return;
    }
    console.log(`person_job_title: "${row.person_job_title}" → "${JOB_TITLE}"`);
    if (!APPLY) {
      console.log('Dry run. Re-run with --apply to write.');
      return;
    }
    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(BACKUP, JSON.stringify(row, null, 2));
    await client.query('update site_settings set person_job_title = $1, updated_at = now() where id = $2', [
      JOB_TITLE,
      row.id,
    ]);
    console.log(`Backup written to ${BACKUP}\nApplied.`);
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
