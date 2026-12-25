/**
 * One-off (2026-12-25): list both US posts on /blog. Publishes the
 * "website-redesign-seo-checklist" draft with its own cover, and adds
 * "cost-to-hire-web-developer-usa" from src/data/blog-us.ts to `posts` and
 * `seo_meta`. Idempotent. Run after the deploy that ships the cover image.
 *
 * Run: npx tsx scripts/publish-us-posts.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { usPosts } from '../src/data/blog-us';

const DRAFT = 'website-redesign-seo-checklist';

function poolerUrl(): string {
  const match = readFileSync('.env.local', 'utf8').match(/^POOLER_URL=(.*)$/m);
  if (!match) throw new Error('POOLER_URL not found in .env.local');
  return match[1].trim().replace(/^['"]|['"]$/g, '');
}

async function main() {
  const post = usPosts[0];
  const client = new pg.Client({ connectionString: poolerUrl(), ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const { rows } = await client.query(
      'select coalesce(min(sort_order), 0) as s from posts where slug <> all($1)', [[DRAFT, post.slug]]);
    const first = Number(rows[0].s);
    const draft = await client.query(
      `update posts set published=true, image=$2, date='25 December 2026', sort_order=$3, updated_at=now() where slug=$1`,
      [DRAFT, '/images/blog-website-redesign-seo-checklist.webp', first - 2]);
    if (draft.rowCount !== 1) throw new Error(`draft rows: ${draft.rowCount}`);
    await client.query(
      `insert into posts (slug, title, excerpt, category, date, reading_time, image, content, tags, is_placeholder, published, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,false,true,$10)
       on conflict (slug) do update set title=excluded.title, excerpt=excluded.excerpt, content=excluded.content,
         image=excluded.image, tags=excluded.tags, published=true, sort_order=excluded.sort_order, updated_at=now()`,
      [post.slug, post.title, post.excerpt, post.category, post.date, post.readingTime, post.image,
        post.content ?? [], post.tags ?? [], first - 1]);
    const has = await client.query("select 1 from seo_meta where entity_type='post' and entity_slug=$1", [post.slug]);
    if (!has.rowCount) {
      await client.query(
        `insert into seo_meta (entity_type, entity_slug, meta_title, meta_description, og_title, og_description,
           twitter_title, twitter_description, keywords, focus_keyword, faqs)
         values ('post',$1,$2,$3,$2,$3,$2,$3,$4,$5,$6)`,
        [post.slug, post.title, post.excerpt,
          ['cost to hire a web developer', 'web developer cost usa', 'web developer hourly rate', 'website cost small business'],
          'cost to hire a web developer', JSON.stringify(post.faqs ?? [])]);
    }
    await client.query('commit');
    console.log('published', DRAFT, 'and', post.slug);
  } catch (e) {
    await client.query('rollback');
    throw e;
  } finally {
    await client.end();
  }
}

main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
