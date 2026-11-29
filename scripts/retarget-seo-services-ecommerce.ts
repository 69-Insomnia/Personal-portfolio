/**
 * One-off (2026-11-29): retarget /services/seo-services to lead with
 * "Ecommerce SEO Expert in Nepal / Kathmandu".
 *
 * Pushes the services row copy from src/data/services.ts and rewrites the
 * seo_meta row (title, description, keywords, focus keyword, FAQs, ai_answer).
 * Also fixes the FAQ price, which said NPR 45,000 while the page and price card
 * said NPR 15,000.
 *
 * Run: npx tsx scripts/retarget-seo-services-ecommerce.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'seo-services';

const META_DESCRIPTION =
  'Ecommerce SEO expert in Kathmandu, Nepal: product and category page SEO, technical fixes and content that grew Nano Store to 15,000+ monthly visits. From NPR 15,000.';

const AI_ANSWER =
  'Dipendra Guragain is an ecommerce SEO expert in Nepal, based in Kathmandu, who helps online stores rank product and category pages on Google and in AI search. The work covers technical SEO, keyword mapping to product, category and brand pages, product schema, internal linking and search content, with monthly reporting on traffic, rankings and orders. His work for Nano Store grew it to more than 15,000 organic visits a month and over 1,000 ranking keywords. Ecommerce SEO starts from NPR 15,000 per month for Shopify, WooCommerce and custom stores.';

const FAQS = [
  {
    question: 'Who is the best ecommerce SEO expert in Nepal?',
    answer:
      'Look for someone who can show real ecommerce results, not promises. Dipendra Guragain is an ecommerce SEO expert in Kathmandu whose work for Nano Store grew it to more than 15,000 organic visits a month and over 1,000 ranking keywords, and who reports on traffic, rankings and orders every month.',
  },
  {
    question: 'What do your ecommerce SEO services in Nepal include?',
    answer:
      'Technical SEO, keyword research mapped to product, category and brand pages, product and category copy, Product, Offer and breadcrumb schema, internal linking, site speed on mobile, and content for buyer searches. I work on Shopify, WooCommerce and custom stores, so the fixes match the platform.',
  },
  {
    question: 'How much does ecommerce SEO cost in Nepal?',
    answer:
      'SEO with me starts from NPR 15,000 per month. The final cost depends on the number of products and categories, how competitive the market is and how much technical work is needed. An audit comes first, so the scope and price are based on your actual store.',
  },
  {
    question: 'How long does ecommerce SEO take to show results?',
    answer:
      'Technical fixes such as indexing, speed and broken pages can show an effect within weeks. Ranking gains for competitive product and category searches usually build over three to six months, depending on competition and how much content the store needs.',
  },
  {
    question: 'Are you an SEO expert in Kathmandu for non-ecommerce businesses too?',
    answer:
      'Yes. I also work as an SEO expert and SEO consultant in Kathmandu for service businesses, covering technical SEO, content and local search, with the same audit-first approach.',
  },
  {
    question: 'Do you do Shopify SEO and WooCommerce SEO in Nepal?',
    answer:
      'Yes. On Shopify I fix duplicate collection and product URLs, theme speed and structured data; on WooCommerce I handle category archives, filters, plugin bloat and hosting speed. The strategy is the same: product and category pages that match how buyers search.',
  },
  {
    question: 'Can you guarantee first-page rankings on Google?',
    answer:
      'No honest SEO can guarantee rankings, because Google decides them. I can guarantee the work: a clear audit, fixes ordered by impact, and monthly reporting so you can see what changed and whether it worked.',
  },
];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const s = services.find((x) => x.slug === SLUG);
  if (!s?.seoTitle) throw new Error('seo-services missing seoTitle');
  const kw = serviceKeywords[SLUG] ?? [];

  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const a = await client.query(
      `update services set short_description=$2, description=$3, body=$4, updated_at=now() where slug=$1`,
      [SLUG, s.shortDescription, s.description, JSON.stringify(s.body ?? [])],
    );
    if (a.rowCount !== 1) throw new Error('services row not found');
    const b = await client.query(
      `update seo_meta set meta_title=$2, meta_description=$3, keywords=$4, focus_keyword=$5,
         faqs=$6, ai_answer=$7, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, s.seoTitle, META_DESCRIPTION, kw, kw[0], JSON.stringify(FAQS), AI_ANSWER],
    );
    if (b.rowCount !== 1) throw new Error('seo_meta row not found');
    await client.query('commit');
    console.log('ok', SLUG, '|', s.seoTitle, `(${s.seoTitle.length})`, '| desc', META_DESCRIPTION.length);
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}

main().catch((e) => {
  console.error('FAIL:', e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
