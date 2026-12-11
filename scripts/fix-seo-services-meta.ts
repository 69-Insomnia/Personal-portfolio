/**
 * One-off (2026-12-11): fixes from the /seo page audit of /services/seo-services.
 *
 * - seo_meta.og_title / og_description: were still "SEO Specialist in
 *   Kathmandu" with a general SEO description, so shares on LinkedIn,
 *   WhatsApp and Facebook did not match the page's ecommerce SEO target.
 * - seo_meta.meta_description: opened with the same words as the title;
 *   now leads with "Hire an ecommerce SEO expert in Kathmandu".
 * - services.body: drops the paragraph telling readers map-pack ranking needs
 *   a Google Business Profile (the site does not offer or promote that work).
 *
 * Saves the current rows to docs/backups/ first. Idempotent.
 * Run: npx tsx scripts/fix-seo-services-meta.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const SLUG = 'seo-services';

const OG_TITLE = 'Ecommerce SEO Expert in Nepal | Dipendra Guragain';
const OG_DESCRIPTION =
  'Ecommerce SEO expert in Kathmandu, Nepal: product and category page SEO that grew Nano Store to 15,000+ monthly visits. Plans from NPR 15,000.';
const META_DESCRIPTION =
  'Hire an ecommerce SEO expert in Kathmandu: technical SEO, product pages and content that grew Nano Store to 15,000+ monthly visits. From NPR 15,000.';

const GBP_PARAGRAPH_START = 'For local searches the geography matters a great deal';

type Section = { heading: string; paragraphs: string[] };

async function main() {
  for (const [name, text, max] of [
    ['og title', OG_TITLE, 60],
    ['og description', OG_DESCRIPTION, 160],
    ['meta description', META_DESCRIPTION, 160],
  ] as const) {
    if (text.length > max) throw new Error(`${name} is ${text.length} chars`);
  }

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
    const next = body.map((s) => ({
      ...s,
      paragraphs: s.paragraphs.filter((p) => !p.startsWith(GBP_PARAGRAPH_START)),
    }));
    const removed = body.reduce((n, s, i) => n + s.paragraphs.length - next[i].paragraphs.length, 0);
    const m0 = meta.rows[0];
    if (
      removed === 0 &&
      m0.og_title === OG_TITLE &&
      m0.og_description === OG_DESCRIPTION &&
      m0.meta_description === META_DESCRIPTION
    ) {
      console.log('already applied: nothing changed');
      return;
    }

    mkdirSync('docs/backups', { recursive: true });
    const file = 'docs/backups/2026-12-11-fix-seo-services-meta.json';
    writeFileSync(file, JSON.stringify({ services: service.rows[0], seo_meta: m0 }, null, 2));
    console.log('backup saved to', file);

    await client.query('begin');
    const s = await client.query('update services set body=$2::jsonb, updated_at=now() where slug=$1', [
      SLUG,
      JSON.stringify(next),
    ]);
    const m = await client.query(
      `update seo_meta set og_title=$2, og_description=$3, meta_description=$4, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, OG_TITLE, OG_DESCRIPTION, META_DESCRIPTION],
    );
    if (s.rowCount !== 1 || m.rowCount !== 1) {
      await client.query('rollback');
      throw new Error(`unexpected row counts services=${s.rowCount} seo_meta=${m.rowCount}`);
    }
    await client.query('commit');
    console.log(`updated services (1) and seo_meta (1); removed ${removed} paragraph(s)`);

    const faqs = JSON.stringify(m0.faqs ?? []);
    if (/business profile|map pack/i.test(faqs)) console.log('note: seo_meta.faqs still mention Business Profile / map pack');
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
