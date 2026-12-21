/**
 * One-off (2026-12-21), follow-up to scripts/seo-evergreen-and-keywords.ts.
 *
 * Removing "2026" left five post titles under 50 characters, and
 * `clampTitle` (src/utils/metadata.ts) pads any title under 50 with a place
 * name, which produced "How Long Does SEO Take? An Honest Timeline in
 * Kathmandu". These titles say what each post covers instead (52–61
 * characters), so nothing is padded. Sets meta, og and twitter titles.
 *
 * Dry run by default; --apply backs up the rows first. Idempotent.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-21-evergreen-post-titles.json';

const TITLES: Record<string, string> = {
  'how-long-does-seo-take': 'How Long Does SEO Take? A Realistic Month-by-Month Timeline',
  'how-meta-ads-work-2026': 'How Meta Ads Work: Auction, Targeting, Creative and Costs',
  'digital-marketing-expert-nepal': 'How to Hire a Digital Marketing Expert in Nepal: 8 Questions',
  'ecommerce-website-cost-nepal': 'How Much Does an Ecommerce Website Cost in Nepal? Price Guide',
  'how-to-grow-ecommerce-in-nepal-2026': 'How to Grow Ecommerce in Nepal: A Step-by-Step Guide',
  // Was 49 characters and came out as "WhatsApp Marketing in Kathmandu, Nepal | Expert in Kathmandu".
  'whatsapp-marketing-automation-nepal': 'WhatsApp Marketing in Nepal: Automation & Business API Guide',
};

/** Descriptions under 140 characters get " Based in Kathmandu, Nepal." appended by clampDescription. */
const DESCRIPTIONS: Record<string, string> = {
  'how-meta-ads-work-2026':
    'Learn how Meta ads work: the auction, Andromeda, Advantage+, targeting, creative, tracking and costs, plus a step-by-step guide to your first campaign.',
};

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const rows = (
      await client.query(
        `select * from seo_meta where entity_type = 'post' and entity_slug = any($1)`,
        [[...new Set([...Object.keys(TITLES), ...Object.keys(DESCRIPTIONS)])]],
      )
    ).rows;
    if (rows.length !== new Set([...Object.keys(TITLES), ...Object.keys(DESCRIPTIONS)]).size) throw new Error('Expected seo_meta rows not found');
    const todo = rows.filter((row) => {
      const title = TITLES[row.entity_slug] ?? row.meta_title;
      const description = DESCRIPTIONS[row.entity_slug];
      return (
        row.meta_title !== title || row.og_title !== title || row.twitter_title !== title ||
        (description !== undefined &&
          (row.meta_description !== description || row.og_description !== description || row.twitter_description !== description))
      );
    });
    for (const row of todo) console.log(`${row.entity_slug}: "${row.meta_title}" → "${TITLES[row.entity_slug] ?? row.meta_title}"${DESCRIPTIONS[row.entity_slug] ? " (+ description)" : ""}`);
    if (!todo.length) return console.log('Nothing to change.');
    if (!APPLY) return console.log('\nDry run. Re-run with --apply to write.');

    mkdirSync('docs/backups', { recursive: true });
    const previous = (() => { try { return JSON.parse(readFileSync(BACKUP, 'utf8')); } catch { return []; } })();
    writeFileSync(BACKUP, JSON.stringify([...previous, ...todo], null, 2));
    await client.query('begin');
    for (const row of todo) {
      await client.query(
        `update seo_meta set meta_title = $2, og_title = $2, twitter_title = $2,
           meta_description = coalesce($3, meta_description), og_description = coalesce($3, og_description),
           twitter_description = coalesce($3, twitter_description), updated_at = now()
           where entity_type = 'post' and entity_slug = $1`,
        [row.entity_slug, TITLES[row.entity_slug] ?? row.meta_title, DESCRIPTIONS[row.entity_slug] ?? null],
      );
    }
    await client.query('commit');
    console.log(`Backup written to ${BACKUP}\nUpdated ${todo.length} rows.`);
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
