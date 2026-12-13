/**
 * One-off (2026-12-13): two fixes for the ecommerce keyword set.
 *
 * 1. /services/web-development still carried the summary fields from when it
 *    sold business websites too, which contradicted its own ecommerce-only
 *    copy and leaked into /llms.txt's comparison table:
 *      - "Starting from NPR 40,000" (the page's stores start at NPR 60,000;
 *        NPR 40,000 is the business-website price on
 *        /services/website-developer-nepal)
 *      - "Who it's for: A business that needs the site built properly…"
 *      - generic website deliverables and "Covers Custom Websites, Business
 *        Website Development, …" as the first three capabilities
 *      - card text and overview listing "business websites and custom web apps"
 *    Every new value restates facts the page already publishes (platforms,
 *    eSewa/Khalti/Fonepay/COD, product schema, GA4 + Meta Pixel tested with a
 *    real order, NPR 60,000).
 *
 * 2. The hyphenated spelling. "e-commerce expert / website developer / growth
 *    expert / marketing expert in Nepal" appeared zero times on their target
 *    pages (and the SEO one only once, from a site-wide link). One existing
 *    heading per page is reworded to carry it; the unhyphenated phrase stays
 *    in each page's title, H1 and other headings.
 *
 * Dry run by default:   npx tsx scripts/ecommerce-spelling-web-dev-facts.ts
 * Apply (backs up the current rows first, one transaction):
 *                       npx tsx scripts/ecommerce-spelling-web-dev-facts.ts --apply
 * Idempotent: fields already at their new value are skipped.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

type Section = { heading: string; paragraphs: string[] };
type Row = Record<string, unknown>;

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-13-ecommerce-spelling-web-dev-facts.json';

/** Plain `services` columns to set, per slug. */
const COLUMNS: Record<string, Record<string, unknown>> = {
  'web-development': {
    from_npr: 60000,
    best_for: 'A business in Nepal that needs an online store built properly the first time',
    deliverables: [
      'Custom-designed, mobile-first online store',
      'Shopify, WooCommerce or custom Next.js build',
      'eSewa, Khalti, Fonepay and cash on delivery checkout',
      'SEO-ready product and category pages with product schema',
      'GA4 and Meta Pixel tracking tested with a real order',
      'Handover, training and post-launch support',
    ],
    capabilities: [
      'Ecommerce Stores',
      'Shopify',
      'WooCommerce',
      'eSewa, Khalti & COD Checkout',
      'Product SEO & Schema',
      'React & Next.js',
      'Responsive Design',
      'Performance Optimization',
      'API Integration',
      'Secure & Scalable Builds',
      'Website Maintenance',
    ],
    short_description:
      'E-commerce website developer in Nepal, based in Kathmandu: online stores on Shopify, WooCommerce and Next.js with eSewa, Khalti and cash on delivery. From NPR 60,000.',
    description:
      "I'm Dipendra Guragain, an ecommerce website developer in Nepal, based in Kathmandu. I build online stores that load fast, rank on Google and turn visitors into orders. Every project covers planning, design, development, local payments (eSewa, Khalti, Fonepay and cash on delivery), SEO, tracking and launch support, on the platform that fits your business: Shopify, WooCommerce or a custom React and Next.js build.",
  },
};

/** Body headings to reword: slug -> [from, to]. Paragraphs are untouched. */
const HEADINGS: Array<[string, string, string]> = [
  [
    'web-development',
    'What should you look for when hiring an ecommerce website developer?',
    'What should you look for when hiring an e-commerce website developer in Nepal?',
  ],
  [
    'ecommerce-growth',
    'What does an ecommerce growth specialist actually work on?',
    'What does an e-commerce growth expert in Nepal actually work on?',
  ],
  [
    'ecommerce-marketing',
    'How do you choose the best ecommerce marketing expert in Nepal?',
    'How do you choose the best e-commerce marketing expert in Nepal?',
  ],
  [
    'seo-services',
    'How do you choose the best ecommerce SEO expert in Nepal?',
    'How do you choose the best e-commerce SEO expert in Nepal?',
  ],
];

const same = (a: unknown, b: unknown) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const show = (v: unknown) => (typeof v === 'string' ? `"${v}"` : JSON.stringify(v));

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();

  try {
    const slugs = [...new Set([...Object.keys(COLUMNS), ...HEADINGS.map(([s]) => s)])];
    const rows = new Map<string, Row>();
    for (const slug of slugs) {
      const res = await client.query('select * from services where slug=$1', [slug]);
      if (res.rowCount !== 1) throw new Error(`services ${slug} missing`);
      rows.set(slug, res.rows[0] as Row);
    }

    /** slug -> column -> new value */
    const updates = new Map<string, Record<string, unknown>>();
    const set = (slug: string, col: string, value: unknown) => {
      updates.set(slug, { ...(updates.get(slug) ?? {}), [col]: value });
    };

    for (const [slug, cols] of Object.entries(COLUMNS)) {
      const row = rows.get(slug)!;
      for (const [col, next] of Object.entries(cols)) {
        if (!(col in row)) throw new Error(`services has no column ${col}`);
        if (same(row[col], next)) continue;
        set(slug, col, next);
        console.log(`\nservices/${slug} · ${col}\n  - ${show(row[col])}\n  + ${show(next)}`);
      }
    }

    for (const [slug, from, to] of HEADINGS) {
      const row = rows.get(slug)!;
      const body = structuredClone((updates.get(slug)?.body ?? row.body) as Section[]);
      if (!Array.isArray(body)) throw new Error(`services ${slug} body is not an array`);
      const section = body.find((s) => s.heading === from || s.heading === to);
      if (!section) throw new Error(`services ${slug}: heading "${from}" not found`);
      if (section.heading === to) continue;
      section.heading = to;
      set(slug, 'body', body);
      console.log(`\nservices/${slug} · body heading\n  - "${from}"\n  + "${to}"`);
    }

    const fieldCount = [...updates.values()].reduce((n, cols) => n + Object.keys(cols).length, 0);
    console.log(`\n${updates.size} services rows, ${fieldCount} fields to change.`);
    if (fieldCount === 0) {
      console.log('Nothing to change.');
      return;
    }
    if (!APPLY) {
      console.log('Dry run: nothing written. Re-run with --apply to write.');
      return;
    }

    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(
      BACKUP,
      JSON.stringify({ services: [...updates.keys()].map((slug) => rows.get(slug)) }, null, 2),
    );
    console.log('backup saved to', BACKUP);

    await client.query('begin');
    try {
      for (const [slug, cols] of updates) {
        const entries = Object.entries(cols);
        const sets = entries
          .map(([col], i) => `${col}=$${i + 2}${col === 'body' ? '::jsonb' : ''}`)
          .join(', ');
        const values = entries.map(([col, v]) => (col === 'body' ? JSON.stringify(v) : v));
        const r = await client.query(
          `update services set ${sets}, updated_at=now() where slug=$1`,
          [slug, ...values],
        );
        if (r.rowCount !== 1) throw new Error(`services ${slug}: updated ${r.rowCount} rows`);
      }
      await client.query('commit');
    } catch (error) {
      await client.query('rollback');
      throw error;
    }
    console.log('applied.');
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
