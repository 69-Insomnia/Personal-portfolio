/**
 * One-off (2026-12-24): one section heading on /services/web-development uses
 * the "e-commerce website developer in Kathmandu" spelling; its neighbours keep
 * "ecommerce". Safe to re-run.
 * Run: npx tsx scripts/set-web-development-both-spellings.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';

const FROM = 'Are you an ecommerce website developer in Kathmandu?';
const TO = 'Are you an e-commerce website developer in Kathmandu?';

async function main() {
  const url = readFileSync('.env.local', 'utf8')
    .match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const db = new pg.Client({
    connectionString: url,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 20000,
  });
  await db.connect();
  try {
    const { rows } = await db.query("select body from services where slug='web-development'");
    const body = rows[0]?.body as Array<{ heading: string }> | undefined;
    if (body?.some((section) => section.heading === TO)) return console.log('already set');
    const section = body?.find((item) => item.heading === FROM);
    if (!section) throw new Error('heading not found');
    section.heading = TO;
    const result = await db.query(
      "update services set body=$1, updated_at=now() where slug='web-development'",
      [JSON.stringify(body)],
    );
    console.log('updated', result.rowCount);
  } finally {
    await db.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
