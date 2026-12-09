/**
 * One-off (2026-12-09): narrow /services/web-development and
 * /services/ecommerce-marketing to one search each.
 *
 * - web-development: stored FAQs 19 → 5. The removed ones were rewordings of
 *   "web developer in Nepal/Kathmandu" (best, freelance, full stack, web
 *   designer, company…) or repeated an H2 on the page word for word. Body
 *   loses two sections (see the note in src/data/services.ts).
 * - ecommerce-marketing: stored FAQs 7 → 4 (two repeated H2s, one "who is the
 *   best"). Body gains the festive-campaign section.
 *
 * Both rows get updated_at = now(), so "Last updated" on the page and the
 * schema dateModified show today's edit.
 *
 * Writes the current rows to docs/backups/ before changing anything.
 * Idempotent. Run: npx tsx scripts/refocus-web-dev-ecommerce-marketing.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';

const KEEP: Record<string, string[]> = {
  'web-development': [
    'How long does it take to build an ecommerce website in Nepal?',
    'Which platform is best for an ecommerce website in Nepal?',
    'Can you build an ecommerce website with eSewa, Khalti and cash on delivery?',
    'How much does a website cost in Nepal?',
    'Why should I hire a web developer in Nepal instead of an agency?',
  ],
  'ecommerce-marketing': [
    'How much does ecommerce marketing cost in Nepal?',
    'Which marketing channel works best for online stores in Nepal?',
    'Can you guarantee results from ecommerce marketing?',
    'Do you handle cash on delivery and eSewa or Khalti stores?',
  ],
};

type Faq = { question: string; answer: string };

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const backup: Record<string, unknown> = {};
    for (const slug of Object.keys(KEEP)) {
      const meta = await client.query(
        `select faqs, updated_at from seo_meta where entity_type='service' and entity_slug=$1`, [slug]);
      const svc = await client.query(`select body, updated_at from services where slug=$1`, [slug]);
      if (meta.rowCount !== 1 || svc.rowCount !== 1) throw new Error(`rows missing for ${slug}`);
      backup[slug] = { seo_meta: meta.rows[0], services: svc.rows[0] };
    }
    mkdirSync('docs/backups', { recursive: true });
    const file = 'docs/backups/2026-12-09-refocus-web-dev-ecommerce-marketing.json';
    writeFileSync(file, JSON.stringify(backup, null, 2));
    console.log('backup written', file);

    await client.query('begin');
    for (const [slug, keep] of Object.entries(KEEP)) {
      const s = services.find((x) => x.slug === slug);
      if (!s) throw new Error(`service ${slug} missing from src/data/services.ts`);
      const current = ((backup[slug] as { seo_meta: { faqs: Faq[] } }).seo_meta.faqs ?? []);
      const faqs = keep.map((q) => {
        const f = current.find((x) => x.question === q);
        if (!f) throw new Error(`${slug}: FAQ not found: ${q}`);
        return f;
      });
      const a = await client.query(
        `update services set body=$2, updated_at=now() where slug=$1`,
        [slug, JSON.stringify(s.body ?? [])]);
      if (a.rowCount !== 1) throw new Error(`services row ${slug} not updated`);
      const b = await client.query(
        `update seo_meta set faqs=$2, updated_at=now() where entity_type='service' and entity_slug=$1`,
        [slug, JSON.stringify(faqs)]);
      if (b.rowCount !== 1) throw new Error(`seo_meta row ${slug} not updated`);
      console.log('ok', slug, 'faqs', current.length, '→', faqs.length, 'body sections', (s.body ?? []).length);
    }
    await client.query('commit');
  } catch (e) {
    await client.query('rollback').catch(() => {});
    throw e;
  } finally {
    await client.end();
  }
}
main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
