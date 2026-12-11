/**
 * One-off (2026-12-11): retarget /blog/best-ecommerce-marketing-for-small-businesses-2026
 * from a global "10 strategies" article to "ecommerce marketing in Nepal".
 *
 * The post deliberately does NOT take "ecommerce marketing expert in Nepal" as
 * its own keyword: that search is owned by /services/ecommerce-marketing, and
 * two pages targeting it would split the signals. Instead the post links to
 * the service page with "ecommerce marketing expert in Nepal" (author line)
 * and "e-commerce marketing expert in Nepal" (closing call to action).
 *
 * - title, excerpt, tags: Nepal
 * - content: Nepal answer first, author line, a "What's different in Nepal"
 *   section, closing call to action. The 10 strategies are left as they are.
 * - seo_meta: title, description, focus keyword, keywords, AI answer
 *
 * Saves the current rows to docs/backups/ first. Idempotent: a second run
 * finds the new section already present and changes nothing.
 * Run: npx tsx scripts/retarget-ecommerce-marketing-post.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const SLUG = 'best-ecommerce-marketing-for-small-businesses-2026';

const TITLE = 'Ecommerce Marketing in Nepal: 10 Strategies for Small Businesses';
const META_TITLE = 'Ecommerce Marketing in Nepal: 10 Small Business Strategies';
const META_DESCRIPTION =
  'Ecommerce marketing in Nepal: 10 strategies for small online stores, built for cash on delivery, eSewa, Khalti, WhatsApp buyers and Dashain sales.';
const EXCERPT =
  'Ecommerce marketing in Nepal for small businesses: 10 strategies that work in 2026, from SEO, reviews and retargeting to WhatsApp, cash on delivery and festive sales, plus a 30-day action plan.';
const FOCUS_KEYWORD = 'ecommerce marketing in Nepal';
const KEYWORDS = [
  'ecommerce marketing in Nepal',
  'e-commerce marketing strategies in Nepal',
  'ecommerce marketing for small businesses in Nepal',
  'best ecommerce marketing strategies for small businesses',
  'how to market an online store in Nepal',
  'ecommerce marketing tips Nepal',
];

const ANSWER =
  'The best ecommerce marketing strategies for small businesses in Nepal are a store that converts, SEO, helpful content, customer reviews, one or two social platforms, micro-influencers, small retargeting and messaging ads, and keeping existing customers. In Nepal they work best when built around cash on delivery, eSewa and Khalti, and WhatsApp, where most sales are closed. Start with the store, then add one channel at a time.';

const AUTHOR_LINE =
  'Written by [Dipendra Guragain](/about), an [ecommerce marketing expert in Nepal](/services/ecommerce-marketing) based in Kathmandu, from work on online stores selling across Nepal.';

const INTRO_OLD_START = 'In this guide, you will learn 10 proven e-commerce marketing strategies';
const INTRO =
  'In this guide, you will learn 10 proven e-commerce marketing strategies for small businesses, with what changes when your store sells in Nepal. You do not need to do them all at once. Pick two or three, do them well, and build from there.';

const NEPAL_HEADING = "## What's Different About Ecommerce Marketing in Nepal?";
const NEPAL_SECTION = [
  NEPAL_HEADING,
  'The strategies below work anywhere, but an online store in Nepal sells to buyers who pay, trust and shop differently. Plan for these five things before you spend on any channel.',
  '• **Cash on delivery.** Most orders are still paid at the door, so a confirmed order is not a paid one. Returns and unreachable customers are a real cost. Judge your marketing by delivered orders, not checkout clicks or the purchases Ads Manager reports.',
  '• **eSewa, Khalti and Fonepay.** Offer them at checkout and reward prepaid orders with a small discount or free delivery. Every prepaid order is one fewer cash-on-delivery return.',
  '• **WhatsApp closes the sale.** Buyers want to ask if the product is genuine, whether it reaches their city and the final price. Ads that open a WhatsApp chat often sell better than ads to a landing page. In one example, three Meta ads for a Kathmandu camera store started 306 WhatsApp conversations for $22.62 in total ([full breakdown](/blog/meta-ads-whatsapp-chats-nepal)).',
  '• **Daraz and your own store.** Daraz brings shoppers who already want to buy; your own store and WhatsApp keep the margin and the customer for the next order. Use both, and move repeat buyers to your own channels.',
  '• **The festive calendar.** Dashain, Tihar and New Year bring the biggest sales of the year. Plan stock, offers and ads a few weeks before, not in the same week.',
];

const CTA =
  'Need help putting this into practice? I work with online stores across Nepal as an [e-commerce marketing expert in Nepal](/services/ecommerce-marketing), running Meta and Google Ads, WhatsApp campaigns and festive sales, measured in delivered orders. [Get in touch](/contact) for a free review of your store.';

async function main() {
  if (META_TITLE.length > 60) throw new Error(`meta title ${META_TITLE.length} chars`);
  if (META_DESCRIPTION.length > 155) throw new Error(`meta description ${META_DESCRIPTION.length} chars`);

  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();

  try {
    const post = await client.query('select * from posts where slug=$1', [SLUG]);
    const meta = await client.query(`select * from seo_meta where entity_type='post' and entity_slug=$1`, [SLUG]);
    if (post.rowCount !== 1 || meta.rowCount !== 1) throw new Error('post or seo_meta row missing');

    const content: string[] = post.rows[0].content;
    if (!Array.isArray(content)) throw new Error('content is not an array');
    if (content.includes(NEPAL_HEADING)) {
      console.log('already retargeted: nothing changed');
      return;
    }

    mkdirSync('docs/backups', { recursive: true });
    const file = 'docs/backups/2026-12-11-retarget-ecommerce-marketing-post.json';
    writeFileSync(file, JSON.stringify({ posts: post.rows[0], seo_meta: meta.rows[0] }, null, 2));
    console.log('backup saved to', file);

    const overview = content.indexOf('## Quick Overview: 10 Best E-commerce Marketing Strategies');
    const intro = content.findIndex((block) => block.startsWith(INTRO_OLD_START));
    if (overview < 0 || intro < 0) throw new Error('expected blocks not found');

    const next = [...content];
    next[intro] = INTRO;
    next.splice(overview, 0, ...NEPAL_SECTION);
    next[0] = ANSWER;
    next.splice(1, 0, AUTHOR_LINE);
    next.push(CTA);

    const tags: string[] = post.rows[0].tags ?? [];
    const nextTags = tags.includes('Nepal') ? tags : [...tags, 'Nepal'];

    await client.query('begin');
    const p = await client.query(
      'update posts set title=$2, excerpt=$3, content=$4, tags=$5, updated_at=now() where slug=$1',
      // `content` is text[], so pass the array itself (pg maps it), not JSON.
      [SLUG, TITLE, EXCERPT, next, nextTags],
    );
    const m = await client.query(
      `update seo_meta set meta_title=$2, meta_description=$3, focus_keyword=$4, keywords=$5, ai_answer=$6, updated_at=now()
       where entity_type='post' and entity_slug=$1`,
      [SLUG, META_TITLE, META_DESCRIPTION, FOCUS_KEYWORD, KEYWORDS, ANSWER],
    );
    if (p.rowCount !== 1 || m.rowCount !== 1) {
      await client.query('rollback');
      throw new Error(`unexpected row counts posts=${p.rowCount} seo_meta=${m.rowCount}`);
    }
    await client.query('commit');
    console.log(`updated posts (1) and seo_meta (1); content ${content.length} -> ${next.length} blocks`);
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
