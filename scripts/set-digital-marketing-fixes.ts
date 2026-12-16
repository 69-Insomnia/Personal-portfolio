/**
 * One-off (2026-12-16): copy fixes on /services/digital-marketing and the
 * blog post that targets the same keyword.
 *
 * The audit found three body sections that opened mid-thought ("That is a
 * different job…", "The plan and the numbers behind it.", "For most small
 * businesses in Nepal, search."), as if the question each one answered had
 * been cut. Their first paragraphs now stand on their own. Also:
 *
 *  - services.digital-marketing: the first paragraph of those three sections,
 *    taken from src/data/services.ts so the code and database agree
 *  - seo_meta service/digital-marketing: the "What does a digital marketing
 *    expert actually do?" answer leads with service businesses, the
 *    outside-Kathmandu answer no longer says "ecommerce stores and other
 *    businesses", and ai_answer / llm_summary say a flat NPR 15,000 per month
 *    instead of "from" / "starting at" (from src/data/digital-marketing.ts)
 *  - posts.digital-marketing-expert-nepal: the author line links to the
 *    service page with "digital marketing expert in Nepal", so the guide
 *    sends that phrase to the page meant to rank for it
 *
 * Only the named fields change; everything else in each row is left as the
 * database has it.
 *
 * Dry run by default:   npx tsx scripts/set-digital-marketing-fixes.ts
 * Apply (backs up the current rows first, one transaction):
 *                       npx tsx scripts/set-digital-marketing-fixes.ts --apply
 * Idempotent: values already in place are skipped.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { DM_AI_ANSWER, DM_FAQS } from '../src/data/digital-marketing';

type Faq = { question: string; answer: string };
type BodySection = { heading: string; paragraphs: string[] };

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-16-digital-marketing-fixes.json';
const SLUG = 'digital-marketing';
const POST_SLUG = 'digital-marketing-expert-nepal';

/** Sections whose first paragraph is rewritten, by heading. */
const FIXED_HEADINGS = [
  'Why hire a digital marketing expert in Nepal?',
  'What a digital marketing expert in Kathmandu actually does',
  'Digital marketing services in Kathmandu and across Nepal',
];

/** FAQ answers replaced from DM_FAQS, by question. */
const FIXED_QUESTIONS = [
  'What does a digital marketing expert actually do?',
  'Do you work with businesses outside Kathmandu?',
];

const LLM_SUMMARY =
  'Digital marketing service for Nepal businesses, delivered by Dipendra Guragain from Kathmandu. Covers SEO, Google Ads, Meta Ads, content and conversion optimisation with a 2-3 week audit and ongoing monthly work at a flat NPR 15,000 per month, excluding separately paid ad budgets.';

const OLD_POST_LINE = "I'm Dipendra Guragain, a digital marketing expert in Kathmandu.";
const NEW_POST_LINE =
  "I'm Dipendra Guragain, a [digital marketing expert in Nepal](/services/digital-marketing), based in Kathmandu.";

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();

  try {
    const service = (await client.query(`select * from services where slug = $1`, [SLUG])).rows[0];
    const meta = (
      await client.query(`select * from seo_meta where entity_type = 'service' and entity_slug = $1`, [SLUG])
    ).rows[0];
    const post = (await client.query(`select * from posts where slug = $1`, [POST_SLUG])).rows[0];
    if (!service || !meta || !post) throw new Error('Expected rows not found');

    const codeService = services.find((item) => item.slug === SLUG);
    if (!codeService?.body) throw new Error('digital-marketing body missing from src/data/services.ts');

    const changes: string[] = [];
    const statements: Array<[string, unknown[]]> = [];

    // services.body: first paragraph of each fixed section
    const body: BodySection[] = structuredClone(service.body ?? []);
    let bodyChanged = false;
    for (const heading of FIXED_HEADINGS) {
      const dbSection = body.find((section) => section.heading === heading);
      const codeSection = codeService.body.find((section) => section.heading === heading);
      if (!dbSection || !codeSection) throw new Error(`Section not found: ${heading}`);
      if (dbSection.paragraphs[0] !== codeSection.paragraphs[0]) {
        dbSection.paragraphs[0] = codeSection.paragraphs[0];
        bodyChanged = true;
        changes.push(`services.body: "${heading}" opening`);
      }
    }
    if (bodyChanged) {
      statements.push([
        `update services set body = $1::jsonb, updated_at = now() where slug = $2`,
        [JSON.stringify(body), SLUG],
      ]);
    }

    // seo_meta: two FAQ answers, ai_answer, llm_summary
    const faqs: Faq[] = structuredClone(meta.faqs ?? []);
    let faqsChanged = false;
    for (const question of FIXED_QUESTIONS) {
      const dbFaq = faqs.find((faq) => faq.question === question);
      const codeFaq = DM_FAQS.find((faq) => faq.question === question);
      if (!dbFaq || !codeFaq) throw new Error(`FAQ not found: ${question}`);
      if (dbFaq.answer !== codeFaq.answer) {
        dbFaq.answer = codeFaq.answer;
        faqsChanged = true;
        changes.push(`seo_meta.faqs: "${question}"`);
      }
    }
    const metaSet: Record<string, unknown> = {};
    if (faqsChanged) metaSet.faqs = JSON.stringify(faqs);
    if (meta.ai_answer !== DM_AI_ANSWER) metaSet.ai_answer = DM_AI_ANSWER;
    if (meta.llm_summary !== LLM_SUMMARY) metaSet.llm_summary = LLM_SUMMARY;
    const metaKeys = Object.keys(metaSet);
    if (metaKeys.length) {
      for (const key of metaKeys) if (key !== 'faqs') changes.push(`seo_meta.${key}`);
      statements.push([
        `update seo_meta set ${metaKeys
          .map((k, i) => `${k} = $${i + 1}${k === 'faqs' ? '::jsonb' : ''}`)
          .join(', ')}, updated_at = now() where entity_type = 'service' and entity_slug = $${metaKeys.length + 1}`,
        [...metaKeys.map((k) => metaSet[k]), SLUG],
      ]);
    }

    // posts.content: author line links to the service page
    const content: string[] = [...(post.content ?? [])];
    const index = content.findIndex((paragraph) => paragraph.includes(OLD_POST_LINE));
    if (index >= 0) {
      content[index] = content[index].replace(OLD_POST_LINE, NEW_POST_LINE);
      changes.push('posts.content: author line links to /services/digital-marketing');
      statements.push([
        `update posts set content = $1, updated_at = now() where slug = $2`,
        [content, POST_SLUG],
      ]);
    } else if (!content.some((paragraph) => paragraph.includes(NEW_POST_LINE))) {
      throw new Error('Post author line not found in either form');
    }

    if (changes.length === 0) {
      console.log('Nothing to change: every value is already in place.');
      return;
    }
    console.log(`${APPLY ? 'Applying' : 'Would change'}:\n  ${changes.join('\n  ')}`);
    if (!APPLY) {
      console.log('\nDry run. Re-run with --apply to write.');
      return;
    }

    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(BACKUP, JSON.stringify({ service, meta, post }, null, 2));
    console.log(`Backup written to ${BACKUP}`);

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
