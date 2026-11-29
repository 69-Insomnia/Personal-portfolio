/**
 * One-off (2026-11-29): add one contextual, descriptive link from each of four
 * ecommerce-store posts to /services/web-development. Applies the same text
 * replacements to src/data/blog.ts and to the `posts.content` rows, so a later
 * content sync cannot revert it. Idempotent: skips a replacement already made.
 *
 * Run: npx tsx scripts/link-posts-to-web-development.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

const EDITS: Array<[slug: string, from: string, to: string]> = [
  [
    'shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal',
    'take a look at my [web development services](/services/web-development)',
    'take a look at how I work as an [ecommerce website developer in Kathmandu](/services/web-development)',
  ],
  [
    'esewa-khalti-payment-integration-guide',
    'If you want eSewa, Khalti or Fonepay set up on your store, or an existing integration',
    'If you want eSewa, Khalti or Fonepay set up on your store, a new store built by an [ecommerce website developer in Nepal](/services/web-development) with payments included from day one, or an existing integration',
  ],
  [
    'how-to-start-online-store-nepal',
    'from choosing a platform to getting your first hundred orders',
    'from choosing a platform and [ecommerce website development in Nepal](/services/web-development) to getting your first hundred orders',
  ],
  [
    'daraz-vs-own-ecommerce-website-nepal',
    'Plan where your first 1,000 visitors will come from before you pay for the build.',
    'Plan where your first 1,000 visitors will come from before you pay for the build, and choose an [ecommerce web developer in Nepal](/services/web-development) who plans for traffic, not just design.',
  ],
];

async function main() {
  // 1. Repository copy.
  const file = 'src/data/blog.ts';
  let src = readFileSync(file, 'utf8');
  for (const [slug, from, to] of EDITS) {
    if (src.includes(to)) continue;
    const n = src.split(from).length - 1;
    if (n !== 1) throw new Error(`${slug}: expected 1 match in blog.ts, found ${n}`);
    src = src.replace(from, to);
  }
  writeFileSync(file, src);

  // 2. Database copy.
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    for (const [slug, from, to] of EDITS) {
      const r = await client.query('select content from posts where slug=$1', [slug]);
      if (r.rowCount !== 1) throw new Error(`post not found: ${slug}`);
      const content: string[] = r.rows[0].content;
      if (content.some((p) => p.includes(to))) {
        console.log('already linked', slug);
        continue;
      }
      const idx = content.findIndex((p) => p.includes(from));
      if (idx < 0) throw new Error(`${slug}: text not found in database copy`);
      content[idx] = content[idx].replace(from, to);
      await client.query('update posts set content=$2, updated_at=now() where slug=$1', [slug, content]);
      console.log('linked', slug);
    }
    await client.query('commit');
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
