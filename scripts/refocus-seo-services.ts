/**
 * One-off (2026-12-11): focus /services/seo-services on "ecommerce SEO expert
 * in Nepal" and "ecommerce SEO expert in Kathmandu".
 *
 * - seo_meta.keywords: 26 broad SEO terms -> the 6-term ecommerce SEO
 *   Nepal/Kathmandu set (expert, best, hire), the same pattern as
 *   /services/ecommerce-marketing.
 * - services.body: adds one section for the "hire" and "best" searches,
 *   placed after "What results has ecommerce SEO produced?".
 *
 * Saves the current rows to docs/backups/ first. Idempotent: a second run
 * finds the section already present and changes nothing.
 * Run: npx tsx scripts/refocus-seo-services.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const SLUG = 'seo-services';

const KEYWORDS = [
  'Ecommerce SEO Expert in Nepal',
  'Best Ecommerce SEO Expert in Nepal',
  'Hire Ecommerce SEO Expert in Nepal',
  'Ecommerce SEO Expert in Kathmandu',
  'Best Ecommerce SEO Expert in Kathmandu',
  'Hire Ecommerce SEO Expert in Kathmandu',
];

const HIRE_HEADING = 'How do you choose the best ecommerce SEO expert in Nepal?';
const HIRE_SECTION = {
  heading: HIRE_HEADING,
  paragraphs: [
    'Ask for an online store they have ranked, with numbers you can check. The best ecommerce SEO expert in Nepal for your store is the one who can show product and category pages ranking for real buying searches, explain what was changed and in what order, and tell you plainly what will not move quickly. Nano Store is mine: more than 15,000 organic visits a month and over 1,000 ranking keywords.',
    'When you hire an ecommerce SEO expert in Kathmandu, you work directly with me, not an account manager. The work starts with a technical audit of your store, then a prioritised list of fixes for product, category and brand pages, and monthly reporting on rankings, organic traffic and orders from search. You can meet in Kathmandu or work over WhatsApp and video calls.',
  ],
};
const INSERT_AFTER = 'What results has ecommerce SEO produced?';

type Section = { heading: string; paragraphs: string[] };

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();

  try {
    const service = await client.query('select * from services where slug=$1', [SLUG]);
    const meta = await client.query(`select * from seo_meta where entity_type='service' and entity_slug=$1`, [SLUG]);
    if (service.rowCount !== 1 || meta.rowCount !== 1) throw new Error('service or seo_meta row missing');

    const body: Section[] = service.rows[0].body;
    if (!Array.isArray(body)) throw new Error('body is not an array');
    if (body.some((s) => s.heading === HIRE_HEADING)) {
      console.log('already refocused: nothing changed');
      return;
    }
    const at = body.findIndex((s) => s.heading === INSERT_AFTER);
    if (at < 0) throw new Error('results section not found');

    mkdirSync('docs/backups', { recursive: true });
    const file = 'docs/backups/2026-12-11-refocus-seo-services.json';
    writeFileSync(file, JSON.stringify({ services: service.rows[0], seo_meta: meta.rows[0] }, null, 2));
    console.log('backup saved to', file);

    const next = [...body];
    next.splice(at + 1, 0, HIRE_SECTION);

    await client.query('begin');
    const s = await client.query('update services set body=$2::jsonb, updated_at=now() where slug=$1', [
      SLUG,
      JSON.stringify(next),
    ]);
    const m = await client.query(
      `update seo_meta set keywords=$2, updated_at=now() where entity_type='service' and entity_slug=$1`,
      [SLUG, KEYWORDS],
    );
    if (s.rowCount !== 1 || m.rowCount !== 1) {
      await client.query('rollback');
      throw new Error(`unexpected row counts services=${s.rowCount} seo_meta=${m.rowCount}`);
    }
    await client.query('commit');
    console.log(`updated services (1) and seo_meta (1); body ${body.length} -> ${next.length} sections; keywords ${meta.rows[0].keywords.length} -> ${KEYWORDS.length}`);
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
