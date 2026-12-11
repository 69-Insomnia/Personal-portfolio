/**
 * One-off (2026-12-11): metadata fixes from the full-site /seo audit.
 *
 * - Share titles/descriptions (og_*) that no longer matched the page's search
 *   title: /services/google-ads, /services/meta-ads and the retargeted
 *   ecommerce marketing post.
 * - Meta descriptions over ~160 characters, which search results cut off:
 *   /about, two posts and two case studies.
 * - The Nano Store case study title (64 characters) shortened.
 *
 * Saves the current rows to docs/backups/ first. Each change is applied only
 * if the row still holds the expected old value, so a second run does nothing.
 * Run: npx tsx scripts/fix-audit-meta-2026-12-11.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

type Change = { type: string; slug: string; set: Record<string, string> };

const CHANGES: Change[] = [
  {
    type: 'service',
    slug: 'google-ads',
    set: {
      og_title: 'Google Ads Expert in Nepal | Dipendra Guragain',
      og_description:
        'Google Ads expert in Nepal and Kathmandu: Search, Shopping, Performance Max and remarketing campaigns with verified conversion tracking and monthly reports.',
    },
  },
  {
    type: 'service',
    slug: 'meta-ads',
    set: {
      og_title: 'Meta Ads Expert in Nepal | Dipendra Guragain',
      og_description:
        'Meta Ads expert in Nepal and Kathmandu: Facebook and Instagram ads for leads, WhatsApp chats and sales, with tracking set up first and a monthly report.',
    },
  },
  {
    type: 'post',
    slug: 'best-ecommerce-marketing-for-small-businesses-2026',
    set: {
      og_title: 'Ecommerce Marketing in Nepal: 10 Small Business Strategies',
      og_description:
        'Ecommerce marketing in Nepal: 10 strategies for small online stores, built for cash on delivery, eSewa, Khalti, WhatsApp buyers and Dashain sales.',
    },
  },
  {
    type: 'page',
    slug: 'about',
    set: {
      meta_description:
        'Dipendra Guragain is an ecommerce and SEO specialist in Kathmandu: his background, the stores he has grown, how he works and what he is like to work with.',
    },
  },
  {
    type: 'post',
    slug: 'ecommerce-seo-checklist-nepal',
    set: {
      meta_description:
        'An ecommerce SEO checklist for Nepali online stores: English and Nepali keywords, category and product pages, technical SEO, local search and tracking.',
    },
  },
  {
    type: 'post',
    slug: 'esewa-khalti-payment-integration-guide',
    set: {
      meta_description:
        'How to add eSewa, Khalti and Fonepay to a website in Nepal: what each provider needs, how the payment flow works, mistakes that lose orders, and the cost.',
    },
  },
  {
    type: 'project',
    slug: 'digital-store',
    set: {
      meta_description:
        'Ecommerce website for a Nepali tech retailer: 168 products from DJI, Insta360, Samsung and Apple, with variants, EMI pricing and eSewa, Khalti or COD checkout.',
    },
  },
  {
    type: 'project',
    slug: 'resthru',
    set: {
      meta_description:
        'Restaurant management system built for Nepal: QR ordering, kitchen display, billing and POS, inventory and analytics, with eSewa, Khalti and IRD-ready bills.',
    },
  },
  {
    type: 'project',
    slug: 'nano-store-ecommerce-seo',
    set: { meta_title: 'Nano Store Case Study: 15,000+ Visits from Ecommerce SEO' },
  },
];

const LIMITS: Record<string, number> = { og_title: 60, meta_title: 60, og_description: 160, meta_description: 160 };

async function main() {
  for (const c of CHANGES) {
    for (const [col, value] of Object.entries(c.set)) {
      if (value.length > LIMITS[col]) throw new Error(`${c.slug} ${col} is ${value.length} chars`);
    }
  }

  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();

  try {
    const before: unknown[] = [];
    const pending: Change[] = [];
    for (const c of CHANGES) {
      const r = await client.query('select * from seo_meta where entity_type=$1 and entity_slug=$2', [c.type, c.slug]);
      if (r.rowCount !== 1) throw new Error(`seo_meta row missing: ${c.type}/${c.slug}`);
      before.push(r.rows[0]);
      if (Object.entries(c.set).some(([col, v]) => r.rows[0][col] !== v)) pending.push(c);
    }
    if (pending.length === 0) {
      console.log('already applied: nothing changed');
      return;
    }

    mkdirSync('docs/backups', { recursive: true });
    const file = 'docs/backups/2026-12-11-fix-audit-meta.json';
    writeFileSync(file, JSON.stringify(before, null, 2));
    console.log('backup saved to', file);

    await client.query('begin');
    for (const c of pending) {
      const cols = Object.keys(c.set);
      const assignments = cols.map((col, i) => `${col}=$${i + 3}`).join(', ');
      const r = await client.query(
        `update seo_meta set ${assignments}, updated_at=now() where entity_type=$1 and entity_slug=$2`,
        [c.type, c.slug, ...cols.map((col) => c.set[col])],
      );
      if (r.rowCount !== 1) {
        await client.query('rollback');
        throw new Error(`unexpected row count for ${c.type}/${c.slug}: ${r.rowCount}`);
      }
      console.log(`updated ${c.type}/${c.slug}: ${cols.join(', ')}`);
    }
    await client.query('commit');
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
