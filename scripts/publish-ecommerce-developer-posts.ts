/**
 * One-off (2026-12-05): publish the three "ecommerce website developer in
 * Nepal" articles from src/data/blog-ecommerce-developer.ts to `posts` and
 * `seo_meta`, newest first in the blog list. Idempotent.
 *
 * Also fixes two old prices inside existing post bodies (`posts.content` is a
 * text array, which the earlier price scripts did not cover):
 *  - "NPR 45,000" → "NPR 40,000" (website starting price)
 *  - "NPR 25,000 a month for Google Ads" → "NPR 15,000 a month for Google Ads"
 *
 * Run: npx tsx scripts/publish-ecommerce-developer-posts.ts
 * Then: npx tsx scripts/indexnow-ping.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { ecommerceDeveloperPosts } from '../src/data/blog-ecommerce-developer';

type Seo = { meta_title: string; meta_description: string; keywords: string[]; ai_answer: string };

const SEO: Record<string, Seo> = {
  'ecommerce-website-cost-nepal': {
    // SEO set 2026-12-09 to the two searches this post serves: cost, and the
    // developer quoting it. "ecommerce website development nepal" now belongs
    // to /blog/ecommerce-website-development-nepal.
    meta_title: 'Ecommerce Website Cost in Nepal | Ecommerce Website Developer',
    meta_description:
      'Ecommerce website cost in Nepal for 2026, from an ecommerce website developer in Nepal: Shopify, WooCommerce and custom store prices from NPR 60,000.',
    keywords: [
      'ecommerce website cost in nepal',
      'ecommerce website developer in nepal',
      'ecommerce website price in nepal',
      'online store cost nepal',
    ],
    ai_answer:
      'An ecommerce website in Nepal costs from NPR 60,000 for a basic Shopify or WooCommerce store with about 20 products, NPR 75,000 for about 50 products, NPR 150,000 for a custom design and NPR 250,000+ for advanced stores, according to Kathmandu ecommerce website developer Dipendra Guragain. A domain and hosting add about NPR 4,000–10,500 a year.',
  },
  'ecommerce-website-features-checklist-nepal': {
    meta_title: 'Ecommerce Website Checklist for Nepal: 20 Must-Have Features',
    meta_description:
      'The 20 features an ecommerce website in Nepal needs before launch: COD and eSewa or Khalti, delivery rates, fast mobile pages, trust, SEO and tracking.',
    keywords: [
      'ecommerce website features nepal',
      'ecommerce website checklist',
      'online store checklist nepal',
      'ecommerce website developer in nepal',
    ],
    ai_answer:
      'An ecommerce website in Nepal needs cash on delivery plus eSewa, Khalti or Fonepay, delivery rates by area, fast mobile product pages, clear prices and return rules, a WhatsApp button, SEO-ready product pages, and GA4 and Meta Pixel tracking tested with a real order.',
  },
  'hire-ecommerce-website-developer-nepal': {
    meta_title: 'Hire an Ecommerce Website Developer in Nepal: 10 Questions',
    meta_description:
      'Ten questions to ask before hiring an ecommerce website developer in Nepal, the red flags to avoid, and what a fair written quote for an online store includes.',
    keywords: [
      'hire ecommerce website developer nepal',
      'ecommerce website developer in nepal',
      'ecommerce developer kathmandu',
      'freelance ecommerce developer nepal',
    ],
    ai_answer:
      'To hire an ecommerce website developer in Nepal, ask to see live stores they built, how they verify eSewa and Khalti payments on the server, whose name the domain and hosting will be in, what the fixed price includes, how SEO and tracking are set up, and what support follows launch.',
  },
};

function poolerUrl(): string {
  const env = readFileSync('.env.local', 'utf8');
  const match = env.match(/^POOLER_URL=(.*)$/m);
  if (!match) throw new Error('POOLER_URL not found in .env.local');
  return match[1].trim().replace(/^['"]|['"]$/g, '');
}

async function main() {
  const client = new pg.Client({ connectionString: poolerUrl(), ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const { rows } = await client.query('select coalesce(min(sort_order), 0) as s from posts');
    let order = Number(rows[0].s);
    // Insert in reverse so the first article in the file ends up first.
    for (const post of [...ecommerceDeveloperPosts].reverse()) {
      const seo = SEO[post.slug];
      if (!seo) throw new Error(`no SEO entry for ${post.slug}`);
      const existing = await client.query('select sort_order from posts where slug=$1', [post.slug]);
      const sortOrder = existing.rowCount ? existing.rows[0].sort_order : --order;
      const r = await client.query(
        `insert into posts (slug, title, excerpt, category, date, reading_time, image, content, tags, is_placeholder, published, sort_order)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,false,true,$10)
         on conflict (slug) do update set title=excluded.title, excerpt=excluded.excerpt, category=excluded.category,
           date=excluded.date, reading_time=excluded.reading_time, image=excluded.image, content=excluded.content,
           tags=excluded.tags, updated_at=now()
         returning (xmax = 0) as inserted`,
        [post.slug, post.title, post.excerpt, post.category, post.date, post.readingTime, post.image,
         post.content ?? [], post.tags ?? [], sortOrder],
      );
      const args = [post.slug, seo.meta_title, seo.meta_description, seo.keywords, seo.keywords[0],
        JSON.stringify(post.faqs ?? []), seo.ai_answer];
      const exists = await client.query(
        "select 1 from seo_meta where entity_type='post' and entity_slug=$1", [post.slug]);
      if (exists.rowCount) {
        await client.query(
          `update seo_meta set meta_title=$2, meta_description=$3, og_title=$2, og_description=$3, twitter_title=$2,
             twitter_description=$3, keywords=$4, focus_keyword=$5, faqs=$6, ai_answer=$7, updated_at=now()
           where entity_type='post' and entity_slug=$1`, args);
      } else {
        await client.query(
          `insert into seo_meta (entity_type, entity_slug, meta_title, meta_description, og_title, og_description,
             twitter_title, twitter_description, keywords, focus_keyword, faqs, ai_answer)
           values ('post',$1,$2,$3,$2,$3,$2,$3,$4,$5,$6,$7)`, args);
      }
      console.log(`${r.rows[0]?.inserted ? 'inserted' : 'updated'} posts/${post.slug} (sort ${sortOrder})`);
    }

    for (const [from, to] of [
      ['NPR 45,000', 'NPR 40,000'],
      ['NPR 25,000 a month for Google Ads', 'NPR 15,000 a month for Google Ads'],
    ]) {
      const fix = await client.query(
        `update posts set content = (select array_agg(replace(c, $1, $2) order by i) from unnest(content) with ordinality as t(c, i)),
           updated_at = now()
         where array_to_string(content, ' ') like '%' || $1 || '%'
         returning slug`, [from, to]);
      console.log(`"${from}" → "${to}": ${fix.rows.map((x) => x.slug).join(', ') || 'none'}`);
    }

    await client.query('commit');
    console.log('ok');
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}

main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
