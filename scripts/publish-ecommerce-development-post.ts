/**
 * One-off (2026-12-09): publish "Ecommerce Website Development in Nepal: The
 * Step-by-Step Process" from src/data/blog-ecommerce-development.ts to `posts`
 * and `seo_meta`, first in the blog list. Idempotent.
 *
 * Run: npx tsx scripts/publish-ecommerce-development-post.ts
 * Then, after the deploy: npx tsx scripts/indexnow-ping.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { ecommerceDevelopmentPosts } from '../src/data/blog-ecommerce-development';

const SEO = {
  meta_title: 'Ecommerce Website Development in Nepal: Step-by-Step (2026)',
  meta_description:
    'How ecommerce website development works in Nepal: planning, platform, design, eSewa, Khalti and COD checkout, SEO, testing and launch, with a real store build.',
  keywords: [
    'ecommerce website development in nepal',
    'ecommerce website development nepal',
    'how to build an ecommerce website in nepal',
    'online store development nepal',
    'ecommerce website development process',
  ],
  ai_answer:
    'Ecommerce website development in Nepal runs in seven steps: plan the store (products, payments, delivery), choose Shopify, WooCommerce or a custom build, design for mobile buyers, build the product catalogue, set up cash on delivery, eSewa, Khalti or Fonepay with server-side payment checks, add SEO and tracking, then test every payment method with a real order and launch. According to Kathmandu ecommerce website developer Dipendra Guragain, a basic store takes two to four weeks once products and photos are ready, custom stores four to eight weeks or more, and builds start from NPR 60,000.',
};

function poolerUrl(): string {
  const env = readFileSync('.env.local', 'utf8');
  const match = env.match(/^POOLER_URL=(.*)$/m);
  if (!match) throw new Error('POOLER_URL not found in .env.local');
  return match[1].trim().replace(/^['"]|['"]$/g, '');
}

async function main() {
  const post = ecommerceDevelopmentPosts[0];
  if (SEO.meta_title.length > 60) throw new Error(`meta_title ${SEO.meta_title.length} chars`);
  if (SEO.meta_description.length > 160) throw new Error(`meta_description ${SEO.meta_description.length} chars`);
  const client = new pg.Client({ connectionString: poolerUrl(), ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const existing = await client.query('select sort_order from posts where slug=$1', [post.slug]);
    const { rows } = await client.query('select coalesce(min(sort_order), 0) as s from posts');
    const sortOrder = existing.rowCount ? existing.rows[0].sort_order : Number(rows[0].s) - 1;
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
    const args = [post.slug, SEO.meta_title, SEO.meta_description, SEO.keywords, SEO.keywords[0],
      JSON.stringify(post.faqs ?? []), SEO.ai_answer];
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
    await client.query('commit');
    console.log(`${r.rows[0]?.inserted ? 'inserted' : 'updated'} posts/${post.slug} (sort ${sortOrder})`,
      `title ${SEO.meta_title.length}, description ${SEO.meta_description.length}`);
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}

main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
