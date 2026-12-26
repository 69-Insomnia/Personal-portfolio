/**
 * One-off (2026-12-26): "ecommerce marketing expert in Kathmandu" had one
 * short paragraph on /services/ecommerce-marketing, and the site was not in
 * the first 19 results for it. Adds what is different about marketing a store
 * in the valley. Idempotent.
 *
 * Run: npx tsx scripts/add-kathmandu-marketing-paragraph.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';

const SLUG = 'ecommerce-marketing';
const HEADING = 'Are you an e-commerce marketing expert in Kathmandu?';

async function main() {
  const source = services.find((s) => s.slug === SLUG)?.body?.find((s) => s.heading === HEADING);
  if (!source || source.paragraphs.length !== 2) throw new Error('static section not found');
  const match = readFileSync('.env.local', 'utf8').match(/^POOLER_URL=(.*)$/m);
  if (!match) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({
    connectionString: match[1].trim().replace(/^['"]|['"]$/g, ''),
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  try {
    await client.query('begin');
    const { rows } = await client.query('select body from services where slug=$1 for update', [SLUG]);
    const body = rows[0].body as Array<{ heading: string; paragraphs: string[] }>;
    const section = body.find((s) => s.heading === HEADING);
    if (!section) throw new Error('section not found');
    if (!section.paragraphs.includes(source.paragraphs[1])) section.paragraphs.push(source.paragraphs[1]);
    await client.query('update services set body=$2, updated_at=now() where slug=$1', [SLUG, JSON.stringify(body)]);
    await client.query('commit');
    console.log('updated', SLUG, section.paragraphs.length, 'paragraphs');
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}

main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
