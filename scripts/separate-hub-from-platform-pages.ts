/**
 * One-off (2026-12-23). Google ranked the Shopify/WooCommerce/WordPress hub
 * (~12) for "shopify developer in nepal" instead of /technologies/shopify, and
 * a blog post (~16) for "ecommerce website developer in nepal" instead of
 * /services/web-development.
 *
 *  - Hub row: "developer" wording becomes "development"; the three
 *    "<platform> developer" FAQs go (the technology pages answer them).
 *  - Posts: the target page is linked near the top, not only in the last
 *    paragraph. The repo copies in src/data were edited to match.
 *
 * Saves the original rows to .hub-backup.json first. Safe to re-run.
 * Run: npx tsx scripts/separate-hub-from-platform-pages.ts
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const HUB = 'shopify-woocommerce-wordpress';
const BACKUP = '.hub-backup.json';
const DESCRIPTION =
  "I offer Shopify, WooCommerce and WordPress development in Nepal, based in Kathmandu. I build on the platform that fits your business: Shopify for easy, hosted stores, WooCommerce for stores that need local payments and full control, and WordPress for business websites your team can edit. Every build is fast on mobile, set up for Google, and ready for marketing from day one.";
const META_DESCRIPTION =
  'Shopify, WooCommerce and WordPress development in Nepal. Stores with eSewa, Khalti and COD from NPR 60,000; WordPress websites from NPR 40,000.';
const KEYWORDS = [
  'Shopify, WooCommerce and WordPress Development in Nepal',
  'Ecommerce Platform Developer in Kathmandu',
  'Shopify vs WooCommerce in Nepal',
];
const DROP_FAQS = [
  'Are you a Shopify developer in Nepal?',
  'Do you work as a WooCommerce developer in Kathmandu?',
  'Do you offer WordPress website development in Nepal?',
];
const POSTS: Array<[slug: string, from: string, to: string]> = [
  [
    'ecommerce-website-development-nepal',
    'I am an ecommerce website developer in Kathmandu, and this is the process',
    'I am an [ecommerce website developer in Nepal](/services/web-development), based in Kathmandu, and this is the process',
  ],
  [
    'ecommerce-website-cost-nepal',
    'I am an ecommerce website developer in Kathmandu, and price is',
    'I am an [ecommerce website developer in Nepal](/services/web-development), based in Kathmandu, and price is',
  ],
  [
    'shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal',
    'ask a developer to confirm exactly how it would work for your Shopify store',
    'ask a [Shopify developer in Nepal](/technologies/shopify) to confirm exactly how it would work for your store',
  ],
];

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
    await db.query('begin');
    const service = await db.query('select * from services where slug=$1', [HUB]);
    const meta = await db.query(
      "select * from seo_meta where entity_type='service' and entity_slug=$1", [HUB]);
    const posts = await db.query('select slug, content from posts where slug = any($1)', [
      POSTS.map(([slug]) => slug)]);
    if (service.rowCount !== 1 || meta.rowCount !== 1 || posts.rowCount !== POSTS.length)
      throw new Error('expected rows not found');
    if (!existsSync(BACKUP))
      writeFileSync(BACKUP, JSON.stringify(
        { service: service.rows, meta: meta.rows, posts: posts.rows }, null, 1));

    const faqs = (meta.rows[0].faqs as Array<{ question: string }>).filter(
      (faq) => !DROP_FAQS.includes(faq.question));
    await db.query('update services set description=$2, updated_at=now() where slug=$1', [
      HUB, DESCRIPTION]);
    await db.query(
      `update seo_meta set faqs=$2, keywords=$3, meta_description=$4, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [HUB, JSON.stringify(faqs), KEYWORDS, META_DESCRIPTION]);
    console.log('hub updated, faqs left:', faqs.length);

    for (const [slug, from, to] of POSTS) {
      const content: string[] = posts.rows.find((row) => row.slug === slug).content;
      if (content.some((p) => p.includes(to))) { console.log('already linked', slug); continue; }
      const i = content.findIndex((p) => p.includes(from));
      if (i < 0) throw new Error(`${slug}: text not found`);
      content[i] = content[i].replace(from, to);
      await db.query('update posts set content=$2, updated_at=now() where slug=$1', [slug, content]);
      console.log('linked', slug);
    }
    await db.query('commit');
  } catch (error) {
    await db.query('rollback');
    throw error;
  } finally {
    await db.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
