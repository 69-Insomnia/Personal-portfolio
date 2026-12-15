/**
 * One-off (2026-12-15): /services/website-developer-nepal targets "web
 * developer in Nepal" as well as "website developer in Nepal".
 *
 * The page said "website developer in Nepal" 11 times but "web developer in
 * Nepal" only in its keyword list. The code change pins the new title, H1
 * and description and adds the service, technology, process and why-hire
 * sections (src/components/common/WebsiteDeveloperSections.tsx). This script
 * brings the database copy in line:
 *
 *  - services.website-developer-nepal: short_description (the hero line),
 *    the first sentence of description, a new body section on "website
 *    developer or web developer", and the "What kind of websites do you
 *    build?" section removed (the service cards replace it)
 *  - seo_meta service/website-developer-nepal: titles and descriptions,
 *    ai_answer and llm_summary name both, a "How much does a web developer in
 *    Nepal charge?" FAQ first, and "Web Developer in Nepal" second in keywords
 *
 * Dry run by default:   npx tsx scripts/set-website-developer-web-developer.ts
 * Apply (backs up the current rows first, one transaction):
 *                       npx tsx scripts/set-website-developer-web-developer.ts --apply
 * Idempotent: values already in place are skipped.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

type Faq = { question: string; answer: string };
type BodySection = { heading: string; paragraphs: string[] };

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-15-website-developer-web-developer.json';
const SLUG = 'website-developer-nepal';

const TITLE = 'Website Developer & Web Developer in Nepal | Kathmandu';
const DESCRIPTION =
  'Website developer and web developer in Nepal, based in Kathmandu: fast business websites and web apps on WordPress, React and Next.js. From NPR 40,000.';

const OLD_INTRO = "I'm Dipendra Guragain, a website developer in Nepal based in Kathmandu.";
const NEW_INTRO = "I'm Dipendra Guragain, a website developer and web developer in Nepal, based in Kathmandu.";

const NEW_SECTION: BodySection = {
  heading: 'Website developer or web developer in Nepal: is there a difference?',
  paragraphs: [
    'In Nepal the two titles are used for the same job, and most businesses searching for either want the same thing: someone who can plan, design and build a website that brings in customers. "Website developer" usually means building the sites businesses use to win enquiries; "web developer" is the wider term and also covers web applications such as booking systems, dashboards and portals.',
    'I work as both. Most projects are business websites on WordPress, React and Next.js, and some are web applications, such as the Resthru restaurant system with QR ordering, a kitchen display and billing. Whichever title you search for, ask to see live work of the kind you need.',
  ],
};
const AFTER_HEADING = 'What does a website developer in Nepal do?';
const REMOVED_HEADING = 'What kind of websites do you build?';

const OLD_AI_START =
  'Dipendra Guragain is a website developer in Nepal, based in Kathmandu, who builds business websites for service companies';
const NEW_AI_START =
  'Dipendra Guragain is a website developer and web developer in Nepal, based in Kathmandu, who builds business websites and web applications for service companies';

const SUMMARY =
  'Website developer and web developer in Nepal, based in Kathmandu: Dipendra Guragain builds business websites and web apps on WordPress, React and Next.js with SEO, WhatsApp and tracking, from NPR 40,000.';

const PRICE_FAQ: Faq = {
  question: 'How much does a web developer in Nepal charge?',
  answer:
    'With me, a business website starts from NPR 40,000 for up to five pages. A custom React or Next.js website is NPR 70,000, a site with custom features such as user accounts, a database and payments is NPR 130,000, and a full web application starts from NPR 200,000. The price is fixed in writing before work starts, and the domain and hosting are paid separately, in your name.',
};

const KEYWORDS = [
  'Website Developer in Nepal',
  'Web Developer in Nepal',
  'Best Website Developer in Nepal',
  'Hire Website Developer in Nepal',
  'Website Developer in Kathmandu',
  'Web Developer in Kathmandu',
  'Best Website Developer in Kathmandu',
  'Hire Website Developer in Kathmandu',
  'Freelance Website Developer in Nepal',
  'Top Website Developer in Nepal',
  'Website Design in Kathmandu',
  'Business Website Development in Nepal',
];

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
    if (!service || !meta) throw new Error('Expected rows not found');

    const changes: string[] = [];
    const statements: Array<[string, unknown[]]> = [];
    const update = (table: string, where: string, set: Record<string, unknown>, jsonb: string[]) => {
      const keys = Object.keys(set);
      if (keys.length === 0) return;
      for (const key of keys) changes.push(`${table}: ${key}`);
      statements.push([
        `update ${table} set ${keys.map((k, i) => `${k} = $${i + 1}${jsonb.includes(k) ? '::jsonb' : ''}`).join(', ')}, updated_at = now() where ${where}`,
        keys.map((k) => (jsonb.includes(k) ? JSON.stringify(set[k]) : set[k])),
      ]);
    };

    // services row
    const serviceSet: Record<string, unknown> = {};
    if (service.short_description !== DESCRIPTION) serviceSet.short_description = DESCRIPTION;
    const description: string = service.description ?? '';
    if (!description.startsWith(NEW_INTRO)) {
      if (!description.startsWith(OLD_INTRO)) throw new Error('description no longer starts with the expected sentence; check it by hand');
      serviceSet.description = NEW_INTRO + description.slice(OLD_INTRO.length);
    }
    const body: BodySection[] = Array.isArray(service.body) ? service.body : [];
    let nextBody = body.filter((section) => section.heading !== REMOVED_HEADING);
    if (!nextBody.some((section) => section.heading === NEW_SECTION.heading)) {
      const at = nextBody.findIndex((section) => section.heading === AFTER_HEADING);
      if (at === -1) throw new Error(`Body section "${AFTER_HEADING}" not found`);
      nextBody = [...nextBody.slice(0, at + 1), NEW_SECTION, ...nextBody.slice(at + 1)];
    }
    if (JSON.stringify(nextBody) !== JSON.stringify(body)) serviceSet.body = nextBody;
    update('services', `slug = '${SLUG}'`, serviceSet, ['body']);

    // seo_meta row
    const metaSet: Record<string, unknown> = {};
    for (const key of ['meta_title', 'og_title', 'twitter_title']) if (meta[key] !== TITLE) metaSet[key] = TITLE;
    for (const key of ['meta_description', 'og_description', 'twitter_description'])
      if (meta[key] !== DESCRIPTION) metaSet[key] = DESCRIPTION;
    const aiAnswer: string = meta.ai_answer ?? '';
    if (!aiAnswer.startsWith(NEW_AI_START)) {
      if (!aiAnswer.startsWith(OLD_AI_START)) throw new Error('ai_answer no longer starts with the expected sentence; check it by hand');
      metaSet.ai_answer = NEW_AI_START + aiAnswer.slice(OLD_AI_START.length);
    }
    if (meta.llm_summary !== SUMMARY) metaSet.llm_summary = SUMMARY;
    const faqs: Faq[] = Array.isArray(meta.faqs) ? meta.faqs : [];
    if (!faqs.some((faq) => faq.question === PRICE_FAQ.question)) metaSet.faqs = [PRICE_FAQ, ...faqs];
    if (JSON.stringify(meta.keywords) !== JSON.stringify(KEYWORDS)) {
      const missing = (meta.keywords ?? []).filter((k: string) => !KEYWORDS.includes(k));
      if (missing.length) throw new Error(`keywords would drop ${missing.join(', ')}; check by hand`);
      metaSet.keywords = KEYWORDS;
    }
    update('seo_meta', `entity_type = 'service' and entity_slug = '${SLUG}'`, metaSet, ['faqs']);

    if (changes.length === 0) {
      console.log('Nothing to change.');
      return;
    }
    console.log(`${APPLY ? 'Applying' : 'Would change'}:\n  - ${changes.join('\n  - ')}`);
    if (serviceSet.body) console.log(`\nBody headings:\n  - ${nextBody.map((s) => s.heading).join('\n  - ')}`);
    if (metaSet.ai_answer) console.log(`\nNew ai_answer:\n  ${metaSet.ai_answer}`);
    if (!APPLY) {
      console.log('\nDry run. Re-run with --apply to write.');
      return;
    }

    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(BACKUP, JSON.stringify({ service, meta }, null, 2));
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
