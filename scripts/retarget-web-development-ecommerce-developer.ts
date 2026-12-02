/**
 * One-off (2026-12-02): push the ecommerce-website-developer retarget of
 * /services/web-development (copy, meta title/description, ai_answer, FAQs).
 * Idempotent. Run: npx tsx scripts/retarget-web-development-ecommerce-developer.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'web-development';
const META_TITLE = 'Ecommerce Website Developer in Nepal | Kathmandu Web Developer';
const META_DESCRIPTION =
  'Ecommerce website developer in Nepal and Kathmandu building online stores with Shopify, WooCommerce, React and Next.js, eSewa, Khalti and COD checkout. Stores from NPR 40,000.';
const AI_ANSWER =
  'Dipendra Guragain is an ecommerce website developer in Nepal, based in Kathmandu, who builds online stores, business websites and custom web apps with Shopify, WooCommerce, React and Next.js. Every store is planned around local checkout (eSewa, Khalti, Fonepay and cash on delivery), mobile speed, SEO-ready structure with product schema, and GA4 and Meta Pixel tracking tested with a real order. Ecommerce packages start at NPR 40,000, then NPR 75,000, NPR 150,000 and NPR 250,000+ for advanced builds, with a fixed price agreed in writing. Clients work directly with him, in Kathmandu or remotely across Nepal.';
const NEW_FAQS = [
  {
    question: 'Who is the best ecommerce website developer in Nepal?',
    answer:
      'Choose a developer who shows live stores they built, handles eSewa, Khalti and cash on delivery properly, fixes the price in writing and supports the store after launch. Dipendra Guragain is an ecommerce website developer in Kathmandu who works that way for online stores across Nepal.',
  },
  {
    question: 'Are you an ecommerce website developer in Kathmandu?',
    answer:
      'Yes. I am based in Kathmandu and build ecommerce websites for brands in the valley and across Nepal, working directly with the store owner in person or over WhatsApp and calls.',
  },
  {
    question: 'How much does an ecommerce website cost in Nepal?',
    answer:
      'Ecommerce packages start at NPR 40,000 (Basic), then NPR 75,000 (Professional), NPR 150,000 (Custom) and NPR 250,000+ (Advanced). The price is fixed in writing before work starts.',
  },
  {
    question: 'How long does it take to build an ecommerce website in Nepal?',
    answer:
      'A Basic store usually takes two to four weeks once products, images and content are ready. Custom and advanced stores with migrations or integrations take four to eight weeks or more.',
  },
  {
    question: 'Which platform is best for an ecommerce website in Nepal?',
    answer:
      'Shopify is the quickest to launch with the least maintenance; WooCommerce suits stores that need direct eSewa, Khalti and Fonepay integration and full control; a custom Next.js build suits unusual requirements. I recommend the one that fits your products, budget and team.',
  },
  {
    question: 'Can you build an ecommerce website with eSewa, Khalti and cash on delivery?',
    answer:
      'Yes. Cash on delivery is set up on every store. eSewa, Khalti and Fonepay integrate directly on WooCommerce and custom builds, and through payment apps or custom flows on Shopify. I confirm the exact payment setup before the build starts.',
  },
];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const s = services.find((x) => x.slug === SLUG);
  if (!s) throw new Error('service missing');
  const kw = serviceKeywords[SLUG] ?? [];
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const cur = await client.query(
      `select faqs from seo_meta where entity_type='service' and entity_slug=$1`, [SLUG]);
    if (cur.rowCount !== 1) throw new Error('seo_meta row not found');
    const newQs = new Set(NEW_FAQS.map((f) => f.question));
    const faqs = [...NEW_FAQS, ...(cur.rows[0].faqs ?? []).filter((f: { question: string }) => !newQs.has(f.question))];
    const a = await client.query(
      `update services set short_description=$2, description=$3, body=$4, updated_at=now() where slug=$1`,
      [SLUG, s.shortDescription, s.description, JSON.stringify(s.body ?? [])]);
    if (a.rowCount !== 1) throw new Error('services row not found');
    await client.query(
      `update seo_meta set meta_title=$2, meta_description=$3, keywords=$4, focus_keyword=$5,
         faqs=$6, ai_answer=$7, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, META_TITLE, META_DESCRIPTION, kw, kw[1] ?? kw[0], JSON.stringify(faqs), AI_ANSWER]);
    await client.query('commit');
    console.log('ok', SLUG, 'faqs', faqs.length);
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}
main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
