/**
 * One-off (2026-12-12): aim the ecommerce pages at the full keyword set, in
 * both spellings and both places:
 *
 *   ecommerce / e-commerce  ×  expert, growth expert, SEO expert, marketing
 *   expert, website developer, website development  ×  Nepal / Kathmandu
 *
 * One page per search (dipendraguragain.tech-audit/KEYWORD-MAP.md):
 *   - ecommerce expert ............................ /  (code-pinned, untouched)
 *   - ecommerce growth expert ..................... /services/ecommerce-growth
 *   - ecommerce website developer / development ... /services/web-development
 *   - ecommerce SEO expert ........................ /services/seo-services
 *   - ecommerce marketing expert .................. /services/ecommerce-marketing
 *
 * Also stops seven other pages competing for those searches: the Nano Store
 * case study (it targeted "e-commerce SEO expert / growth expert / specialist
 * in Nepal") and six blog posts whose titles or keyword lists carried the
 * service pages' phrases. Adds ecommerce website development and ecommerce
 * marketing to the site-wide Person's `knowsAbout`.
 *
 * Dry run by default: prints every field that would change.
 *   npx tsx scripts/target-ecommerce-keyword-set.ts
 * Apply (backs up the current rows to docs/backups/ first, one transaction):
 *   npx tsx scripts/target-ecommerce-keyword-set.ts --apply
 *
 * Idempotent: fields already at their new value are skipped.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

type Faq = { question: string; answer: string };
type Section = { heading: string; paragraphs: string[] };
type Row = Record<string, unknown>;

const APPLY = process.argv.includes('--apply');
const BACKUP = 'docs/backups/2026-12-12-ecommerce-keyword-set.json';

// ------------------------------------------------------------- seo_meta ---

/** Replace the FAQ with `question`, or insert `faq` after `after` (or at the end). */
function withFaq(faqs: Faq[], faq: Faq, opts: { replace?: string; after?: string } = {}): Faq[] {
  // Already there (a re-run): update it in place rather than moving it.
  const existing = faqs.findIndex((f) => f.question === faq.question);
  if (existing >= 0) return faqs.map((f, i) => (i === existing ? faq : f));
  const list = [...faqs];
  if (opts.replace) {
    const i = list.findIndex((f) => f.question === opts.replace);
    if (i >= 0) {
      list.splice(i, 1, faq);
      return list;
    }
  }
  const at = opts.after ? list.findIndex((f) => f.question === opts.after) : -1;
  list.splice(at >= 0 ? at + 1 : list.length, 0, faq);
  return list;
}

const WD_OUTSIDE_KATHMANDU: Faq = {
  question: 'Do you offer ecommerce website development outside Kathmandu?',
  answer:
    'Yes. I am based in Kathmandu and take on ecommerce website development for businesses anywhere in Nepal. Clients in Kathmandu can meet in person; everywhere else, planning, design reviews and training happen over video calls and WhatsApp. The process, the fixed written price and the handover are the same wherever you are.',
};

const SEO_VS_GENERAL: Faq = {
  question: 'What is the difference between an e-commerce SEO expert and a general SEO expert?',
  answer:
    'An e-commerce SEO expert works on the pages that sell: product, category and brand pages, filters that create duplicate URLs, out-of-stock products and product schema. A general SEO expert mostly works on service pages and blog posts. For an online store in Nepal, ecommerce SEO also covers Romanized Nepali searches, competing with Daraz listings, and measuring orders from search, not only traffic.',
};

type MetaChange = {
  type: 'service' | 'project' | 'post';
  slug: string;
  /** Column -> new value, or a function of the current row. */
  set: Record<string, unknown | ((row: Row) => unknown)>;
};

const META: MetaChange[] = [
  {
    type: 'service',
    slug: 'web-development',
    set: {
      meta_description:
        'Ecommerce website development in Nepal and Kathmandu: Shopify and WooCommerce stores with eSewa, Khalti and COD, built by one developer. From NPR 60,000.',
      keywords: [
        'Ecommerce Website Developer in Nepal',
        'E-commerce Website Developer in Nepal',
        'Ecommerce Website Developer in Kathmandu',
        'Ecommerce Website Development in Nepal',
        'E-commerce Website Development in Nepal',
        'Ecommerce Website Development in Kathmandu',
        'Best Ecommerce Website Developer in Nepal',
        'Hire Ecommerce Website Developer in Nepal',
        'Ecommerce Web Developer in Nepal',
        'Online Store Developer in Nepal',
        'Ecommerce Website Design in Nepal',
        'Custom Ecommerce Website Development in Nepal',
      ],
      // Was the generic "web developer / website developer Nepal" cluster that
      // /services/website-developer-nepal owns since 2026-12-10.
      keyword_cluster: [
        'ecommerce website developer nepal',
        'e-commerce website developer nepal',
        'ecommerce website developer kathmandu',
        'ecommerce website development nepal',
        'e-commerce website development nepal',
        'ecommerce website development kathmandu',
        'online store development nepal',
        'shopify store development nepal',
        'woocommerce store development nepal',
        'ecommerce website design nepal',
      ],
      llm_summary:
        'Ecommerce website developer in Nepal, based in Kathmandu: Dipendra Guragain builds online stores on Shopify, WooCommerce and custom Next.js with eSewa, Khalti, Fonepay and cash on delivery. Stores from NPR 60,000.',
      // Ecommerce only, with the four store packages the page's price table
      // shows. Business websites belong to /services/website-developer-nepal.
      ai_answer:
        'Dipendra Guragain is an ecommerce website developer in Nepal, based in Kathmandu. His ecommerce website development covers online stores on Shopify, WooCommerce or a custom Next.js build, with local checkout (eSewa, Khalti, Fonepay and cash on delivery), fast mobile pages, SEO-ready structure with product schema, and GA4 and Meta Pixel tracking tested with a real order. Online stores start from NPR 60,000 for a Basic store; Professional, Custom and Advanced builds are NPR 75,000, NPR 150,000 and NPR 250,000, with the price fixed in writing before work starts. Clients work with him directly, in Kathmandu or remotely across Nepal.',
      // "How much does a website cost in Nepal?" (from NPR 40,000) is the
      // business-website question that /services/website-developer-nepal
      // answers; this page already prices stores twice in its body.
      faqs: (row: Row) =>
        withFaq((row.faqs as Faq[]) ?? [], WD_OUTSIDE_KATHMANDU, { replace: 'How much does a website cost in Nepal?' }),
    },
  },
  {
    type: 'service',
    slug: 'seo-services',
    set: {
      // "SEO Services Kathmandu" brought no visible queries; this carries the
      // hyphenated spelling and the Kathmandu half of the target.
      meta_title: 'Ecommerce SEO Expert in Nepal | E-commerce SEO in Kathmandu',
      keywords: [
        'Ecommerce SEO Expert in Nepal',
        'E-commerce SEO Expert in Nepal',
        'Best Ecommerce SEO Expert in Nepal',
        'Hire Ecommerce SEO Expert in Nepal',
        'Ecommerce SEO Expert in Kathmandu',
        'E-commerce SEO Expert in Kathmandu',
        'Best Ecommerce SEO Expert in Kathmandu',
        'Hire Ecommerce SEO Expert in Kathmandu',
      ],
      keyword_cluster: [
        'ecommerce seo expert nepal',
        'e-commerce seo expert nepal',
        'ecommerce seo expert kathmandu',
        'e-commerce seo expert kathmandu',
        'ecommerce seo services nepal',
        'shopify seo nepal',
        'woocommerce seo nepal',
        'product page seo',
        'category page seo',
        'ecommerce seo cost nepal',
      ],
      llm_summary:
        "Ecommerce SEO expert in Nepal, based in Kathmandu: Dipendra Guragain ranks online stores' product and category pages on Google and in AI search. Nano Store grew to 15,000+ monthly organic visits. From NPR 15,000 a month.",
      faqs: (row: Row) =>
        withFaq((row.faqs as Faq[]) ?? [], SEO_VS_GENERAL, { after: 'What do your ecommerce SEO services in Nepal include?' }),
    },
  },
  {
    type: 'service',
    slug: 'ecommerce-growth',
    set: {
      // Opened with "Ecommerce expert in Nepal and ecommerce specialist in
      // Nepal", the homepage's phrases, and never said "growth expert".
      meta_description:
        'Ecommerce growth expert in Nepal and Kathmandu: an e-commerce expert who runs your store, SEO, ads and analytics as one system for more profitable orders.',
      keywords: [
        'Ecommerce Growth Expert in Nepal',
        'E-commerce Growth Expert in Nepal',
        'Ecommerce Growth Expert in Kathmandu',
        'E-commerce Growth Expert in Kathmandu',
        'Ecommerce Growth Specialist in Nepal',
        'Ecommerce Growth Specialist in Kathmandu',
      ],
    },
  },
  {
    type: 'service',
    slug: 'ecommerce-marketing',
    set: {
      keywords: [
        'Ecommerce Marketing Expert in Nepal',
        'E-commerce Marketing Expert in Nepal',
        'Best Ecommerce Marketing Expert in Nepal',
        'Hire Ecommerce Marketing Expert in Nepal',
        'Ecommerce Marketing Expert in Kathmandu',
        'E-commerce Marketing Expert in Kathmandu',
        'Best Ecommerce Marketing Expert in Kathmandu',
        'Hire Ecommerce Marketing Expert in Kathmandu',
      ],
      keyword_cluster: [
        'ecommerce marketing expert nepal',
        'e-commerce marketing expert nepal',
        'ecommerce marketing expert kathmandu',
        'e-commerce marketing expert kathmandu',
        'ecommerce marketing services nepal',
        'online store marketing nepal',
        'meta ads for online stores nepal',
        'google shopping ads nepal',
      ],
      llm_summary:
        'Ecommerce marketing expert in Nepal, based in Kathmandu: Dipendra Guragain runs Meta, Instagram, Google Search and Shopping ads and WhatsApp campaigns for online stores, measured in orders and return on ad spend. From NPR 15,000 a month.',
    },
  },
  // ---- pages that competed for the service pages' searches ----
  {
    type: 'project',
    slug: 'nano-store-ecommerce-seo',
    set: {
      // Opened with "E-commerce SEO expert and specialist in Nepal" and listed
      // the hyphenated growth-expert and specialist phrases too.
      meta_description:
        'How I grew Nano Store to 15,000+ monthly organic visits and 1,000+ Google keywords: the technical SEO, product page and content work, step by step.',
      focus_keyword: 'ecommerce seo case study nepal',
      keywords: ['ecommerce seo case study nepal', 'nano store seo case study', 'online store seo results nepal'],
    },
  },
  {
    type: 'post',
    slug: 'ecommerce-website-cost-nepal',
    set: {
      // Ended "| Ecommerce Website Developer", the service page's lead phrase.
      // Now matches the article's own H1.
      meta_title: 'How Much Does an Ecommerce Website Cost in Nepal? (2026)',
      og_title: 'How Much Does an Ecommerce Website Cost in Nepal? (2026)',
      keywords: ['ecommerce website cost in nepal', 'ecommerce website price in nepal', 'online store cost nepal', 'shopify store cost nepal'],
    },
  },
  {
    type: 'post',
    slug: 'hire-ecommerce-website-developer-nepal',
    set: {
      // Opened with "Hire an Ecommerce Website Developer in Nepal", one of the
      // service page's own keywords. The H1 already says "How to Hire".
      meta_title: 'How to Hire an Ecommerce Developer in Nepal: 10 Questions',
      og_title: 'How to Hire an Ecommerce Developer in Nepal: 10 Questions',
      focus_keyword: 'how to hire an ecommerce website developer',
      keywords: [
        'how to hire an ecommerce website developer',
        'questions to ask an ecommerce developer',
        'ecommerce developer red flags',
        'freelance ecommerce developer nepal',
      ],
    },
  },
  {
    type: 'post',
    slug: 'ecommerce-website-developer-vs-agency-vs-freelancer-nepal',
    set: {
      focus_keyword: 'ecommerce developer vs agency nepal',
      keywords: [
        'ecommerce developer vs agency nepal',
        'freelancer vs agency nepal',
        'ecommerce agency vs freelancer',
        'freelance web developer nepal',
        'web development agency kathmandu',
      ],
    },
  },
  {
    type: 'post',
    slug: 'what-does-an-ecommerce-growth-expert-do-nepal',
    set: {
      focus_keyword: 'what does an ecommerce growth expert do',
      keywords: [
        'what does an ecommerce growth expert do',
        'what does an ecommerce expert do',
        'ecommerce growth specialist role',
        'ecommerce consultant nepal',
        'increase online store sales nepal',
      ],
    },
  },
  {
    type: 'post',
    slug: 'ecommerce-website-features-checklist-nepal',
    set: {
      keywords: ['ecommerce website features nepal', 'ecommerce website checklist', 'online store checklist nepal', 'ecommerce website requirements'],
    },
  },
  {
    type: 'post',
    slug: 'shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal',
    set: {
      keywords: ['shopify vs woocommerce nepal', 'best ecommerce platform nepal', 'shopify vs woocommerce vs custom', 'woocommerce nepal', 'shopify nepal'],
    },
  },
];

// -------------------------------------------------------- services.body ---

type BodyChange = {
  slug: string;
  heading: { from: string; to: string };
  /** Optional first-sentence rewrite, so the paragraph answers the new heading. */
  lead?: { from: string; to: string };
};

const BODY: BodyChange[] = [
  {
    slug: 'web-development',
    heading: {
      from: 'What does an ecommerce website project include?',
      to: 'What do ecommerce website development services in Nepal include?',
    },
    lead: {
      from: 'An ecommerce project covers the store itself,',
      to: 'Ecommerce website development covers the store itself,',
    },
  },
  {
    slug: 'web-development',
    heading: {
      from: 'How does an ecommerce website project run from brief to launch?',
      to: 'How does e-commerce website development work, from brief to launch?',
    },
  },
  {
    slug: 'ecommerce-marketing',
    heading: {
      from: 'How is ecommerce marketing different from general digital marketing?',
      to: 'How is e-commerce marketing different from general digital marketing?',
    },
  },
];

// -------------------------------------------------------- site_settings ---

/**
 * The site-wide Person's `knowsAbout` named ecommerce SEO but not the other two
 * ecommerce services the keyword set covers. Added after "Ecommerce SEO".
 */
const KNOWS_ABOUT_ADD = ['Ecommerce Website Development', 'Ecommerce Marketing'];

function withKnowsAbout(current: string[]): string[] {
  const missing = KNOWS_ABOUT_ADD.filter((t) => !current.includes(t));
  if (!missing.length) return current;
  const at = current.indexOf('Ecommerce SEO');
  const next = [...current];
  next.splice(at >= 0 ? at + 1 : 0, 0, ...missing);
  return next;
}

// ------------------------------------------------------------------ run ---

const JSONB = new Set(['faqs']);
/** Key order ignored: jsonb returns `{answer, question}` for a written `{question, answer}`. */
const stable = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(stable)
    : v && typeof v === 'object'
      ? Object.fromEntries(Object.keys(v as Row).sort().map((k) => [k, stable((v as Row)[k])]))
      : v;
const same = (a: unknown, b: unknown) => JSON.stringify(stable(a ?? null)) === JSON.stringify(stable(b ?? null));
const show = (v: unknown) => (typeof v === 'string' ? `"${v}"` : JSON.stringify(v));

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();

  try {
    const backup: { seo_meta: Row[]; services: Row[]; site_settings: Row[] } = {
      seo_meta: [],
      services: [],
      site_settings: [],
    };
    const metaUpdates: { type: string; slug: string; cols: Record<string, unknown> }[] = [];
    const bodyUpdates = new Map<string, Section[]>();

    for (const change of META) {
      const res = await client.query('select * from seo_meta where entity_type=$1 and entity_slug=$2', [change.type, change.slug]);
      if (res.rowCount !== 1) throw new Error(`seo_meta ${change.type}/${change.slug} missing`);
      const row = res.rows[0] as Row;
      const cols: Record<string, unknown> = {};
      for (const [col, value] of Object.entries(change.set)) {
        if (!(col in row)) throw new Error(`seo_meta has no column ${col}`);
        const next = typeof value === 'function' ? (value as (r: Row) => unknown)(row) : value;
        if (same(row[col], next)) continue;
        cols[col] = next;
        console.log(`\n${change.type}/${change.slug} · ${col}\n  - ${show(row[col])}\n  + ${show(next)}`);
      }
      if (Object.keys(cols).length) {
        backup.seo_meta.push(row);
        metaUpdates.push({ type: change.type, slug: change.slug, cols });
      }
    }

    for (const change of BODY) {
      let body = bodyUpdates.get(change.slug);
      if (!body) {
        const res = await client.query('select * from services where slug=$1', [change.slug]);
        if (res.rowCount !== 1) throw new Error(`services ${change.slug} missing`);
        const row = res.rows[0] as Row;
        if (!Array.isArray(row.body)) throw new Error(`services ${change.slug} body is not an array`);
        if (!backup.services.some((r) => r.slug === change.slug)) backup.services.push(row);
        body = structuredClone(row.body as Section[]);
      }
      const section = body.find((s) => s.heading === change.heading.from || s.heading === change.heading.to);
      if (!section) throw new Error(`services ${change.slug}: section "${change.heading.from}" not found`);
      let changed = false;
      if (section.heading !== change.heading.to) {
        console.log(`\nservices/${change.slug} · body heading\n  - "${section.heading}"\n  + "${change.heading.to}"`);
        section.heading = change.heading.to;
        changed = true;
      }
      if (change.lead && section.paragraphs[0]?.startsWith(change.lead.from)) {
        console.log(`\nservices/${change.slug} · first sentence\n  - "${change.lead.from}…"\n  + "${change.lead.to}…"`);
        section.paragraphs[0] = change.lead.to + section.paragraphs[0].slice(change.lead.from.length);
        changed = true;
      }
      if (changed || bodyUpdates.has(change.slug)) bodyUpdates.set(change.slug, body);
    }
    // Drop services whose body ended up unchanged (re-run after apply).
    for (const row of backup.services) {
      const next = bodyUpdates.get(row.slug as string);
      if (next && same(row.body, next)) bodyUpdates.delete(row.slug as string);
    }

    const settingsRes = await client.query('select * from site_settings where id = true');
    if (settingsRes.rowCount !== 1) throw new Error('site_settings row missing');
    const settingsRow = settingsRes.rows[0] as Row;
    const knowsNow = (settingsRow.person_knows_about as string[]) ?? [];
    const knowsNext = withKnowsAbout(knowsNow);
    const settingsChanged = !same(knowsNow, knowsNext);
    if (settingsChanged) {
      backup.site_settings.push(settingsRow);
      console.log(`\nsite_settings · person_knows_about\n  - ${show(knowsNow)}\n  + ${show(knowsNext)}`);
    }

    const metaFields = metaUpdates.reduce((n, u) => n + Object.keys(u.cols).length, 0);
    const total = metaFields + bodyUpdates.size + (settingsChanged ? 1 : 0);
    console.log(
      `\n${metaUpdates.length} seo_meta rows (${metaFields} fields), ${bodyUpdates.size} service bodies, ` +
        `${settingsChanged ? 1 : 0} site_settings field to change.`,
    );
    if (total === 0) {
      console.log('Nothing to change.');
      return;
    }
    if (!APPLY) {
      console.log('Dry run: nothing written. Re-run with --apply to write.');
      return;
    }

    mkdirSync('docs/backups', { recursive: true });
    writeFileSync(BACKUP, JSON.stringify(backup, null, 2));
    console.log('backup saved to', BACKUP);

    await client.query('begin');
    try {
      for (const u of metaUpdates) {
        const entries = Object.entries(u.cols);
        const sets = entries.map(([col], i) => `${col}=$${i + 3}${JSONB.has(col) ? '::jsonb' : ''}`).join(', ');
        const values = entries.map(([col, v]) => (JSONB.has(col) ? JSON.stringify(v) : v));
        const r = await client.query(
          `update seo_meta set ${sets}, updated_at=now() where entity_type=$1 and entity_slug=$2`,
          [u.type, u.slug, ...values],
        );
        if (r.rowCount !== 1) throw new Error(`seo_meta ${u.type}/${u.slug}: updated ${r.rowCount} rows`);
      }
      for (const [slug, body] of bodyUpdates) {
        const r = await client.query('update services set body=$2::jsonb, updated_at=now() where slug=$1', [slug, JSON.stringify(body)]);
        if (r.rowCount !== 1) throw new Error(`services ${slug}: updated ${r.rowCount} rows`);
      }
      if (settingsChanged) {
        const r = await client.query('update site_settings set person_knows_about=$1, updated_at=now() where id = true', [knowsNext]);
        if (r.rowCount !== 1) throw new Error(`site_settings: updated ${r.rowCount} rows`);
      }
      await client.query('commit');
    } catch (error) {
      await client.query('rollback');
      throw error;
    }
    console.log('applied.');
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
