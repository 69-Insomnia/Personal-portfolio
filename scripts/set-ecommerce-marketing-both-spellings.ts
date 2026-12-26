/**
 * One-off (2026-12-26): /services/ecommerce-marketing said "e-commerce
 * marketing expert" once, and Google showed the site for the "ecommerce"
 * spelling but not the hyphenated one. Uses both in the opening text, one
 * heading and the meta description. Idempotent.
 *
 * Run: npx tsx scripts/set-ecommerce-marketing-both-spellings.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const SLUG = 'ecommerce-marketing';
const OPENING = ['I help online stores get more profitable orders', 'As an e-commerce marketing expert, I help online stores get more profitable orders'];
const HEADING = ['Are you an ecommerce marketing expert in Kathmandu?', 'Are you an e-commerce marketing expert in Kathmandu?'];
const META =
  'Hire an e-commerce marketing expert in Nepal, based in Kathmandu: Meta and Google Ads, social and WhatsApp campaigns for stores. From NPR 15,000 a month.';

async function main() {
  if (META.length < 140 || META.length > 160) throw new Error(`meta ${META.length}`);
  const match = readFileSync('.env.local', 'utf8').match(/^POOLER_URL=(.*)$/m);
  if (!match) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({
    connectionString: match[1].trim().replace(/^['"]|['"]$/g, ''),
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  try {
    await client.query('begin');
    const { rows } = await client.query('select description, body from services where slug=$1 for update', [SLUG]);
    let description: string = rows[0].description;
    if (!description.includes(OPENING[1])) {
      if (!description.includes(OPENING[0])) throw new Error('opening not found');
      description = description.replace(OPENING[0], OPENING[1]);
    }
    const body = rows[0].body.map((s: { heading: string }) => (s.heading === HEADING[0] ? { ...s, heading: HEADING[1] } : s));
    if (!body.some((s: { heading: string }) => s.heading === HEADING[1])) throw new Error('heading not found');
    await client.query('update services set description=$2, body=$3, updated_at=now() where slug=$1', [SLUG, description, JSON.stringify(body)]);
    const meta = await client.query(
      `update seo_meta set meta_description=$2, og_description=$2, twitter_description=$2, updated_at=now()
       where entity_type='service' and entity_slug=$1`, [SLUG, META]);
    if (meta.rowCount !== 1) throw new Error(`seo_meta rows ${meta.rowCount}`);
    await client.query('commit');
    console.log('updated', SLUG, 'meta', META.length);
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}

main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
