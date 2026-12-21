/**
 * One-off (2026-12-21): make blog titles evergreen and tidy focus keywords.
 *
 * 1. Years. Nine published posts said "2026" in their title, meta title,
 *    description, excerpt or answers ("... in 2026", "(2026)", "for 2026").
 *    From 1 January that reads as last year's guide in Google and AI answers.
 *    The year is removed where it only meant "now"; dated facts stay (source
 *    dates such as "October 2026", "Digital 2026: Nepal", the 2025 social
 *    media ban, "checked December 2026"). URLs that contain 2026 are not
 *    changed: a new URL would throw away the rankings the old one has.
 * 2. Post body sentences that said "in 2026" meaning "now" (exact strings).
 * 3. Post dates in one format ("2 November 2026"); two were "November 2,
 *    2026" and "2026-10-12".
 * 4. Focus keywords that did not match the page's title or clashed with
 *    another page.
 *
 * Only `post` rows and the four named service rows are touched.
 *
 * Dry run by default:   npx tsx scripts/seo-evergreen-and-keywords.ts
 * Apply (backs up every row it changes first, one transaction):
 *                       npx tsx scripts/seo-evergreen-and-keywords.ts --apply
 * Idempotent.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-21-seo-evergreen-and-keywords.json';

/** Phrases where the year only means "now". Order matters. */
const YEAR_RULES: Array<[RegExp, string]> = [
  [/ \(2026 Price Guide\)/g, ' (Price Guide)'],
  [/ \(2026 Guide\)/g, ''],
  [/ \(2026\)/g, ''],
  [/: 2026 Step-by-Step\b/g, ': Step-by-Step Guide'],
  [/ for 2026\b/g, ''],
  [/ in 2026\b/g, ''],
  [/\bIn 2026, /g, 'Today, '],
];
const stripYear = (text: string) => YEAR_RULES.reduce((out, [re, to]) => out.replace(re, to), text);
/** Keyword lists: drop a trailing " 2026" ("facebook ads 2026"). */
const stripKeywordYear = (text: string) => stripYear(text).replace(/ 2026$/, '');

/** Body sentences, exact text, per post. */
const BODY_FIXES: Record<string, Array<[string, string]>> = {
  'how-to-grow-ecommerce-business': [
    ['To grow an e-commerce business in 2026,', 'To grow an e-commerce business today,'],
    ['## What Has Changed for E-commerce in 2026?', '## What Has Changed for E-commerce Recently?'],
    ['Growing an e-commerce business in 2026 is', 'Growing an e-commerce business today is'],
  ],
  'how-meta-ads-work-2026': [
    ['Three names come up constantly in 2026', 'Three names come up constantly now'],
    ['In 2026 the trend is toward', 'The trend now is toward'],
    ['## Are interest targeting and lookalikes dead in 2026?', '## Are interest targeting and lookalikes dead?'],
    ['Meta ads in 2026 reward', 'Meta ads now reward'],
  ],
  'how-to-grow-ecommerce-in-nepal-2026': [
    ['how to grow ecommerce in Nepal in 2026, step by step', 'how to grow ecommerce in Nepal, step by step'],
  ],
  'digital-marketing-expert-nepal': [
    ['what the Nepali market looks like in 2026,', 'what the Nepali market looks like now,'],
    ["## Why Nepal's Digital Market Is Worth Attention in 2026", "## Why Nepal's Digital Market Is Worth Attention"],
  ],
};

const DATE_FIXES: Record<string, string> = {
  'how-meta-ads-work-2026': '2 November 2026',
  'geo-vs-seo-how-to-get-your-website-cited-by-ai-search': '12 October 2026',
};

/** Focus keywords: [entity_type, entity_slug, new value]. */
const FOCUS_FIXES: Array<[string, string, string]> = [
  ['service', 'ai-search', 'AI SEO Expert in Nepal'],
  ['service', 'local-seo', 'Local SEO Expert in Nepal'],
  // Was "Shopify Developer in Kathmandu", which /technologies/shopify targets.
  ['service', 'shopify-woocommerce-wordpress', 'Shopify, WooCommerce and WordPress Development in Nepal'],
  // The post is about an online store; "online business" is a different search.
  ['post', 'how-to-start-online-store-nepal', 'how to start an online store in nepal'],
];

const META_TEXT = [
  'meta_title',
  'meta_description',
  'og_title',
  'og_description',
  'twitter_title',
  'twitter_description',
  'ai_answer',
  'llm_summary',
  'focus_keyword',
] as const;

function deepStrip(value: unknown): unknown {
  if (typeof value === 'string') return stripYear(value);
  if (Array.isArray(value)) return value.map(deepStrip);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepStrip(v)]));
  }
  return value;
}

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();

  const backup: { posts: unknown[]; seo_meta: unknown[] } = { posts: [], seo_meta: [] };
  const statements: Array<[string, unknown[]]> = [];
  const log: string[] = [];
  const missing: string[] = [];

  try {
    // posts: title, excerpt, date, body
    const posts = (await client.query(`select slug, title, excerpt, date, content from posts where published`)).rows;
    for (const post of posts) {
      const title = stripYear(post.title ?? '');
      const excerpt = stripYear(post.excerpt ?? '');
      const date = DATE_FIXES[post.slug] ?? post.date;
      let content: string[] = post.content ?? [];
      for (const [from, to] of BODY_FIXES[post.slug] ?? []) {
        if (content.some((p) => p.includes(from))) {
          content = content.map((p) => p.split(from).join(to));
          log.push(`posts.${post.slug} body: "${from}" → "${to}"`);
        } else if (!content.some((p) => p.includes(to))) {
          missing.push(`${post.slug}: "${from}"`);
        }
      }
      const changed =
        title !== post.title || excerpt !== (post.excerpt ?? '') || date !== post.date ||
        JSON.stringify(content) !== JSON.stringify(post.content ?? []);
      if (!changed) continue;
      if (title !== post.title) log.push(`posts.${post.slug} title: "${post.title}" → "${title}"`);
      if (excerpt !== (post.excerpt ?? '')) log.push(`posts.${post.slug} excerpt changed`);
      if (date !== post.date) log.push(`posts.${post.slug} date: "${post.date}" → "${date}"`);
      backup.posts.push(post);
      statements.push([
        `update posts set title = $2, excerpt = $3, date = $4, content = $5, updated_at = now() where slug = $1`,
        [post.slug, title, excerpt, date, content],
      ]);
    }

    // seo_meta: post rows get the year rules; four rows get a focus keyword
    const metas = (await client.query(`select * from seo_meta where entity_type in ('post', 'service')`)).rows;
    for (const meta of metas) {
      const next: Record<string, unknown> = {};
      if (meta.entity_type === 'post') {
        for (const field of META_TEXT) {
          if (typeof meta[field] === 'string') {
            const value = stripYear(meta[field]);
            if (value !== meta[field]) next[field] = value;
          }
        }
        for (const field of ['keywords', 'keyword_cluster'] as const) {
          if (Array.isArray(meta[field])) {
            const value = [...new Set((meta[field] as string[]).map(stripKeywordYear))];
            if (JSON.stringify(value) !== JSON.stringify(meta[field])) next[field] = value;
          }
        }
        if (meta.faqs) {
          const value = deepStrip(meta.faqs);
          if (JSON.stringify(value) !== JSON.stringify(meta.faqs)) next.faqs = JSON.stringify(value);
        }
      }
      const focus = FOCUS_FIXES.find(([type, slug]) => type === meta.entity_type && slug === meta.entity_slug);
      if (focus && meta.focus_keyword !== focus[2]) next.focus_keyword = focus[2];
      if (!Object.keys(next).length) continue;

      for (const [field, value] of Object.entries(next)) {
        const before = field === 'faqs' ? '(faqs)' : JSON.stringify(meta[field]);
        const after = field === 'faqs' ? '(faqs, year removed)' : JSON.stringify(value);
        log.push(`seo_meta.${meta.entity_type}/${meta.entity_slug}.${field}: ${before} → ${after}`);
      }
      backup.seo_meta.push(meta);
      const fields = Object.keys(next);
      statements.push([
        `update seo_meta set ${fields.map((f, i) => `${f} = $${i + 3}${f === 'faqs' ? '::jsonb' : ''}`).join(', ')}, updated_at = now()
           where entity_type = $1 and entity_slug = $2`,
        [meta.entity_type, meta.entity_slug, ...fields.map((f) => next[f])],
      ]);
    }

    console.log(log.join('\n') || 'Nothing to change.');
    if (missing.length) console.log(`\nBody text not found (check by hand):\n  ${missing.join('\n  ')}`);
    if (!statements.length) return;
    if (!APPLY) return console.log(`\nDry run: ${statements.length} rows would change. Re-run with --apply to write.`);

    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(BACKUP, JSON.stringify(backup, null, 2));
    console.log(`\nBackup written to ${BACKUP}`);
    await client.query('begin');
    for (const [sql, params] of statements) await client.query(sql, params);
    await client.query('commit');
    console.log(`Updated ${statements.length} rows.`);
  } catch (error) {
    await client.query('rollback').catch(() => {});
    throw error;
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
