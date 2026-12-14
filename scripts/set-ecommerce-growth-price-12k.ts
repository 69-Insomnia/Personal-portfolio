/**
 * One-off (2026-12-14): publish the ecommerce growth price as NPR 12,000 per
 * month.
 *
 * Google's AI Overview described Dipendra as offering "2–3 week store audits
 * followed by monthly retainers starting around NPR 60,000". It was reading
 * the site correctly: `services.from_npr` was NULL for ecommerce-growth, so
 * the page fell back to the NPR 60,000 one-off store build tier in
 * src/data/pricing.ts and showed "Starting from NPR 60,000" next to "2–3 week
 * audit, then ongoing monthly work". The code change moves that tier to
 * web-development; this script sets the owner's figure on the row and says it
 * in the text answer engines quote.
 *
 *  - services.ecommerce-growth: from_npr 12000, price_basis 'monthly'
 *  - seo_meta service/ecommerce-growth: ai_answer and llm_summary name the
 *    price; one FAQ on what it costs is added
 *  - seo_meta page/home: the "ecommerce growth consultant cost" FAQ gives the
 *    figure instead of "quoted after reviewing it", and separates it from the
 *    NPR 60,000 store build
 *
 * Dry run by default:   npx tsx scripts/set-ecommerce-growth-price-12k.ts
 * Apply (backs up the current rows first, one transaction):
 *                       npx tsx scripts/set-ecommerce-growth-price-12k.ts --apply
 * Idempotent: values already in place are skipped.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

type Faq = { question: string; answer: string };

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-14-ecommerce-growth-price-12k.json';

const OLD_AI_TAIL = 'It covers Shopify and WooCommerce stores, as a one-off audit or a monthly engagement.';
const NEW_AI_TAIL =
  'It covers Shopify and WooCommerce stores: a 2–3 week audit first, then ongoing work from NPR 12,000 per month, with the ad budget paid directly to Google and Meta.';

const SUMMARY_TAIL = ' Starts with a 2–3 week audit, then from NPR 12,000 per month.';

const GROWTH_FAQ: Faq = {
  question: 'How much does an ecommerce growth expert in Nepal charge?',
  answer:
    'Ecommerce growth with me starts from NPR 12,000 per month. Work begins with a 2–3 week audit of your store, tracking and ads, and the monthly scope is agreed in writing before it starts. The ad budget is separate and is paid directly to Google and Meta.',
};

const HOME_FAQ_QUESTION = 'How much does an ecommerce growth consultant in Nepal cost?';
const HOME_FAQ_ANSWER =
  'Ecommerce growth work starts from NPR 12,000 per month, after a 2–3 week audit of the store. Beyond that, the cost depends on the number of products, how competitive the category is and how much technical work the store needs, and the monthly scope is agreed in writing before it starts. Ad budgets are paid directly to Google and Meta, and building a new online store is a separate one-off project from NPR 60,000.';

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();

  try {
    const service = (
      await client.query(`select * from services where slug = 'ecommerce-growth'`)
    ).rows[0];
    const growthMeta = (
      await client.query(
        `select * from seo_meta where entity_type = 'service' and entity_slug = 'ecommerce-growth'`,
      )
    ).rows[0];
    const homeMeta = (
      await client.query(`select * from seo_meta where entity_type = 'page' and entity_slug = 'home'`)
    ).rows[0];
    if (!service || !growthMeta || !homeMeta) throw new Error('Expected rows not found');

    const changes: string[] = [];
    const statements: Array<[string, unknown[]]> = [];

    // services row
    if (service.from_npr !== 12000 || service.price_basis !== 'monthly') {
      changes.push(`services.ecommerce-growth: from_npr ${service.from_npr} → 12000, price_basis ${service.price_basis} → monthly`);
      statements.push([
        `update services set from_npr = 12000, price_basis = 'monthly', updated_at = now() where slug = 'ecommerce-growth'`,
        [],
      ]);
    }

    // growth seo_meta
    const growthSet: Record<string, unknown> = {};
    const aiAnswer: string = growthMeta.ai_answer ?? '';
    if (!aiAnswer.includes('NPR 12,000')) {
      if (!aiAnswer.includes(OLD_AI_TAIL)) throw new Error('ai_answer no longer ends with the expected sentence; check it by hand');
      growthSet.ai_answer = aiAnswer.replace(OLD_AI_TAIL, NEW_AI_TAIL);
    }
    const summary: string = growthMeta.llm_summary ?? '';
    if (!summary.includes('NPR 12,000')) growthSet.llm_summary = summary.trimEnd() + SUMMARY_TAIL;
    const growthFaqs: Faq[] = Array.isArray(growthMeta.faqs) ? growthMeta.faqs : [];
    console.log('Existing growth FAQ questions:\n  - ' + growthFaqs.map((f) => f.question).join('\n  - '));
    if (!growthFaqs.some((f) => f.question === GROWTH_FAQ.question)) {
      growthSet.faqs = JSON.stringify([...growthFaqs, GROWTH_FAQ]);
    }
    for (const key of Object.keys(growthSet)) changes.push(`seo_meta service/ecommerce-growth: ${key}`);
    if (Object.keys(growthSet).length > 0) {
      const keys = Object.keys(growthSet);
      statements.push([
        `update seo_meta set ${keys.map((k, i) => `${k} = $${i + 1}${k === 'faqs' ? '::jsonb' : ''}`).join(', ')}, updated_at = now() where entity_type = 'service' and entity_slug = 'ecommerce-growth'`,
        keys.map((k) => growthSet[k]),
      ]);
    }

    // home seo_meta FAQ
    const homeFaqs: Faq[] = Array.isArray(homeMeta.faqs) ? homeMeta.faqs : [];
    const index = homeFaqs.findIndex((f) => f.question === HOME_FAQ_QUESTION);
    if (index === -1) throw new Error(`Home FAQ "${HOME_FAQ_QUESTION}" not found`);
    if (homeFaqs[index].answer !== HOME_FAQ_ANSWER) {
      const next = homeFaqs.map((f, i) => (i === index ? { ...f, answer: HOME_FAQ_ANSWER } : f));
      changes.push(`seo_meta page/home: FAQ "${HOME_FAQ_QUESTION}"`);
      statements.push([
        `update seo_meta set faqs = $1::jsonb, updated_at = now() where entity_type = 'page' and entity_slug = 'home'`,
        [JSON.stringify(next)],
      ]);
    }

    if (changes.length === 0) {
      console.log('\nNothing to change.');
      return;
    }
    console.log(`\n${APPLY ? 'Applying' : 'Would change'}:\n  - ${changes.join('\n  - ')}`);
    if (growthSet.ai_answer) console.log(`\nNew ai_answer:\n  ${growthSet.ai_answer}`);
    if (growthSet.llm_summary) console.log(`\nNew llm_summary:\n  ${growthSet.llm_summary}`);
    if (!APPLY) {
      console.log('\nDry run. Re-run with --apply to write.');
      return;
    }

    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(BACKUP, JSON.stringify({ service, growthMeta, homeMeta }, null, 2));
    console.log(`\nBackup written to ${BACKUP}`);

    await client.query('begin');
    try {
      for (const [sql, params] of statements) await client.query(sql, params);
      await client.query('commit');
    } catch (error) {
      await client.query('rollback');
      throw error;
    }
    console.log('Applied.');
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
