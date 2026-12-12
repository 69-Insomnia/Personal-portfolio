/**
 * One-off (2026-12-12): six seo_meta fixes left over from the ecommerce
 * keyword-set work (scripts/target-ecommerce-keyword-set.ts):
 *
 *   1. Twitter titles on the cost and hire posts still used the
 *      web-development page's phrase; they now match the posts' titles.
 *   2. The homepage keyword_cluster still listed ecommerce SEO / Google Ads /
 *      Meta Ads Nepal; it now matches the homepage meta keywords.
 *   3. /services/ecommerce-growth's og and twitter descriptions opened with
 *      the homepage phrases ("Ecommerce expert in Nepal…").
 *   4. /blog/how-to-grow-ecommerce-in-nepal-2026 targeted "ecommerce expert in
 *      Nepal" (the homepage's keyword) in its title, description and keywords.
 *   5. /about listed "ecommerce expert in Nepal / Kathmandu" as keywords.
 *   6. /blog/ecommerce-seo-checklist-nepal listed "seo expert in nepal".
 *
 * Dry run by default; `--apply` backs up the rows to docs/backups/ and writes
 * in one transaction. Idempotent.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

type Row = Record<string, unknown>;
type Change = { type: string; slug: string; fields: (row: Row) => Row };

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-12-seo-meta-tidy.json';

const swap = (list: unknown, map: Record<string, string | null>) => {
  const out: string[] = [];
  for (const k of (list as string[] | null) ?? []) {
    const key = k.toLowerCase();
    if (key in map) {
      const to = map[key];
      if (to && !out.includes(to)) out.push(to);
    } else if (!out.includes(k)) out.push(k);
  }
  return out;
};

const GROWTH_SOCIAL =
  'Ecommerce growth expert in Nepal and Kathmandu: your storefront, SEO, ads and analytics run as one growth system, not four separate projects.';

const CHANGES: Change[] = [
  {
    type: 'post',
    slug: 'ecommerce-website-cost-nepal',
    fields: () => ({ twitter_title: 'How Much Does an Ecommerce Website Cost in Nepal? (2026)' }),
  },
  {
    type: 'post',
    slug: 'hire-ecommerce-website-developer-nepal',
    fields: () => ({ twitter_title: 'How to Hire an Ecommerce Developer in Nepal: 10 Questions' }),
  },
  {
    type: 'page',
    slug: 'home',
    fields: (r) => ({
      keyword_cluster: swap(r.keyword_cluster, {
        'ecommerce seo nepal': 'Ecommerce Website Developer Nepal',
        'google ads nepal': 'Ecommerce Marketing Expert Nepal',
        'meta ads nepal': 'Ecommerce SEO Expert Nepal',
      }),
    }),
  },
  {
    type: 'service',
    slug: 'ecommerce-growth',
    fields: () => ({ og_description: GROWTH_SOCIAL, twitter_description: GROWTH_SOCIAL }),
  },
  {
    type: 'post',
    slug: 'how-to-grow-ecommerce-in-nepal-2026',
    fields: (r) => ({
      meta_title: 'How to Grow Ecommerce in Nepal in 2026: A Practical Guide',
      meta_description:
        'How to grow ecommerce in Nepal in 2026: legal setup, eSewa and Khalti, delivery, SEO, AI search and ads, with a step-by-step plan for online stores.',
      keywords: swap(r.keywords, {
        'ecommerce expert in nepal': 'grow an online store in Nepal',
        'e-commerce expert in nepal': 'ecommerce business in Nepal',
        'e commerce expert in nepal': null,
      }),
    }),
  },
  {
    type: 'page',
    slug: 'about',
    fields: (r) => ({
      keywords: swap(r.keywords, {
        'ecommerce expert in nepal': 'about Dipendra Guragain',
        'ecommerce expert in kathmandu': 'Dipendra Guragain Kathmandu',
      }),
    }),
  },
  {
    type: 'post',
    slug: 'ecommerce-seo-checklist-nepal',
    fields: (r) => ({
      keywords: swap(r.keywords, { 'seo expert in nepal': 'ecommerce seo tips nepal' }),
    }),
  },
];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const backups: Row[] = [];
    const updates: { c: Change; set: Row }[] = [];
    for (const c of CHANGES) {
      const { rows } = await client.query(
        'select * from seo_meta where entity_type=$1 and entity_slug=$2',
        [c.type, c.slug],
      );
      if (rows.length !== 1) throw new Error(`${c.type}/${c.slug}: expected 1 row, got ${rows.length}`);
      const row = rows[0];
      const set: Row = {};
      for (const [k, v] of Object.entries(c.fields(row))) {
        if (JSON.stringify(row[k]) !== JSON.stringify(v)) {
          set[k] = v;
          console.log(`${c.type}/${c.slug} ${k}:\n  - ${JSON.stringify(row[k])}\n  + ${JSON.stringify(v)}`);
        }
      }
      if (Object.keys(set).length) {
        backups.push(row);
        updates.push({ c, set });
      }
    }
    if (!updates.length) return console.log('Nothing to change.');
    if (!APPLY) return console.log(`\n${updates.length} rows would change. Re-run with --apply.`);

    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(BACKUP, JSON.stringify(backups, null, 2));
    await client.query('begin');
    try {
      for (const { c, set } of updates) {
        const keys = Object.keys(set);
        const sets = keys.map((k, i) => `${k}=$${i + 3}`).join(', ');
        await client.query(
          `update seo_meta set ${sets}, updated_at=now() where entity_type=$1 and entity_slug=$2`,
          [c.type, c.slug, ...keys.map((k) => set[k])],
        );
      }
      await client.query('commit');
    } catch (e) {
      await client.query('rollback');
      throw e;
    }
    console.log(`\nApplied ${updates.length} rows. Backup: ${BACKUP}`);
  } finally {
    await client.end();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
