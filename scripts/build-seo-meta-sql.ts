/**
 * Builds seo-reports/seo_meta-full-2026-12-12.sql: every seo_meta row as an
 * upsert, with the SEO/GEO fixes from the 2026-12-12 audit applied in memory.
 * Nothing is written to the database by this script.
 *
 *   npx tsx scripts/build-seo-meta-sql.ts             # write the SQL file
 *   npx tsx scripts/build-seo-meta-sql.ts --validate  # also run it inside a
 *                                                     # transaction and roll back
 *
 * Fixed in code (not here): the homepage and /services/digital-marketing
 * descriptions are pinned in page.tsx, so their database values are left alone.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';

type Row = Record<string, unknown>;
const OUT = 'seo-reports/seo_meta-full-2026-12-12.sql';
const VALIDATE = process.argv.includes('--validate');
/** Build from a JSON backup instead of the live table: `--from <file>`. */
const FROM = process.argv.includes('--from')
  ? process.argv[process.argv.indexOf('--from') + 1]
  : null;

/** Field values to set, keyed by "type/slug", with a one-line reason each. */
const PATCHES: Record<string, { why: string; set: Row }> = {
  // ---------------------------------------------------------------- pages
  'page/about': {
    why: 'og/twitter titles were 63 chars (cut in shares); keywords no longer compete with the homepage and growth page',
    set: {
      og_title: 'About Dipendra Guragain | Ecommerce Specialist, Kathmandu',
      twitter_title: 'About Dipendra Guragain | Ecommerce Specialist, Kathmandu',
      keywords: [
        'about Dipendra Guragain',
        'Dipendra Guragain Kathmandu',
        'Dipendra Guragain ecommerce specialist',
        'Dipendra Guragain SEO',
        'Shopify expert Nepal',
        'Google Ads and Meta Ads for ecommerce Nepal',
      ],
    },
  },
  'page/services': {
    why: 'stat label had a typo ("October 202516") and its source repeated the label',
    set: {
      stats: [
        {
          url: 'https://datareportal.com/reports/digital-2026-nepal',
          label: 'internet users in Nepal, October 2025',
          value: '16.6 million',
          source: 'DataReportal, 2026',
        },
        {
          url: 'https://datareportal.com/reports/digital-2026-nepal',
          label: "of Nepal's internet users used at least one social media platform, October 2025",
          value: '89.3%',
          source: 'DataReportal, 2026',
        },
      ],
    },
  },
  'page/work': {
    why: 'removed the stray "kangra web developer" keyword',
    set: {
      keywords: [
        'ecommerce projects nepal',
        'web development kathmandu',
        'ecommerce seo case studies',
        'online store projects nepal',
        'website portfolio kathmandu',
        'ecommerce growth work',
      ],
    },
  },

  // ---------------------------------------------------------------- posts
  'post/daraz-vs-own-ecommerce-website-nepal': {
    why: 'added llm_summary (used by llms.txt)',
    set: {
      llm_summary:
        'A comparison of selling on Daraz versus your own ecommerce website in Nepal: cost, control, customers and risk, and why most growing sellers use both.',
    },
  },
  'post/digital-marketing-expert-nepal': {
    why: 'focus keyword and title were the same as /services/digital-marketing; retargeted to the hiring-guide search',
    set: {
      meta_title: 'How to Hire a Digital Marketing Expert in Nepal (2026)',
      og_title: 'How to Hire a Digital Marketing Expert in Nepal (2026)',
      twitter_title: 'How to Hire a Digital Marketing Expert in Nepal (2026)',
      focus_keyword: 'how to hire a digital marketing expert in nepal',
      keywords: [
        'how to hire a digital marketing expert in nepal',
        'questions to ask a digital marketer',
        'digital marketing red flags',
        'digital marketing cost kathmandu',
        'digital marketing audit nepal',
      ],
    },
  },
  'post/ecommerce-seo-checklist-nepal': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'An ecommerce SEO checklist for Nepali online stores: English and Nepali keywords, one page per product and category, mobile speed, technical basics, internal links and Search Console tracking.',
    },
  },
  'post/ecommerce-website-cost-nepal': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'Ecommerce website prices in Nepal for 2026: from NPR 60,000 for a basic Shopify or WooCommerce store to NPR 250,000+ for advanced builds, plus yearly domain and hosting costs.',
    },
  },
  'post/ecommerce-website-developer-vs-agency-vs-freelancer-nepal': {
    why: 'description was 159 chars (over 155); added llm_summary',
    set: {
      meta_description:
        'Freelancer, agency or in-house developer for your online store in Nepal? A comparison of cost, risk and speed, plus 7 questions to ask before you hire.',
      og_description:
        'Freelancer, agency or in-house developer for your online store in Nepal? A comparison of cost, risk and speed, plus 7 questions to ask before you hire.',
      twitter_description:
        'Freelancer, agency or in-house developer for your online store in Nepal? A comparison of cost, risk and speed, plus 7 questions to ask before you hire.',
      llm_summary:
        'Freelance ecommerce developer, agency or in-house: a comparison of cost, risk and speed for online stores in Nepal, with questions to ask before hiring.',
    },
  },
  'post/ecommerce-website-development-nepal': {
    why: 'description was 159 chars; added llm_summary',
    set: {
      meta_description:
        'How ecommerce website development works in Nepal: planning, platform, design, eSewa, Khalti and COD checkout, SEO, testing and launch, step by step.',
      og_description:
        'How ecommerce website development works in Nepal: planning, platform, design, eSewa, Khalti and COD checkout, SEO, testing and launch, step by step.',
      twitter_description:
        'How ecommerce website development works in Nepal: planning, platform, design, eSewa, Khalti and COD checkout, SEO, testing and launch, step by step.',
      llm_summary:
        'A step-by-step guide to ecommerce website development in Nepal: planning, platform choice, mobile design, catalogue, cash on delivery, eSewa, Khalti and Fonepay checkout, SEO, testing and launch.',
    },
  },
  'post/ecommerce-website-features-checklist-nepal': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'The 20 features an ecommerce website in Nepal needs before launch, including cash on delivery, eSewa or Khalti, delivery rates, fast mobile pages, SEO and tested tracking.',
    },
  },
  'post/esewa-khalti-payment-integration-guide': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'How eSewa, Khalti and Fonepay payments are added to a website in Nepal: merchant accounts, the payment flow, and why every payment must be verified on the server.',
    },
  },
  'post/geo-vs-seo-how-to-get-your-website-cited-by-ai-search': {
    why: 'custom JSON-LD pointed at a URL that does not exist (/blog/geo-vs-seo-ai-search) and used retired HowTo markup; the page already gets its Article schema from code. Keywords were generic copies shared with other posts',
    set: {
      custom_json_ld: null,
      focus_keyword: 'geo vs seo',
      keywords: [
        'geo vs seo',
        'generative engine optimization',
        'how to get cited by ai search',
        'ai overviews optimization',
        'answer engine optimization',
      ],
    },
  },
  'post/google-ads-vs-meta-ads-nepal': {
    why: 'description was 157 chars; dropped "digital marketing expert in nepal" (belongs to the service page); added llm_summary',
    set: {
      meta_description:
        'Google Ads or Meta Ads first? A comparison for small businesses in Nepal: how each works, when to use which, and how to test on a small budget.',
      og_description:
        'Google Ads or Meta Ads first? A comparison for small businesses in Nepal: how each works, when to use which, and how to test on a small budget.',
      twitter_description:
        'Google Ads or Meta Ads first? A comparison for small businesses in Nepal: how each works, when to use which, and how to test on a small budget.',
      keywords: [
        'google ads vs meta ads nepal',
        'google ads nepal',
        'meta ads nepal',
        'facebook ads nepal',
        'which ads to run first nepal',
      ],
      llm_summary:
        'When a small business in Nepal should start with Google Ads or Meta Ads, how each works, and how to test one channel on a small budget before adding the other.',
    },
  },
  'post/hire-ecommerce-website-developer-nepal': {
    why: 'description was 159 chars and repeated the web-development page phrase; added llm_summary',
    set: {
      meta_description:
        'Ten questions to ask before you hire an ecommerce developer in Nepal, the red flags to avoid, and what a fair written quote for an online store includes.',
      og_description:
        'Ten questions to ask before you hire an ecommerce developer in Nepal, the red flags to avoid, and what a fair written quote for an online store includes.',
      twitter_description:
        'Ten questions to ask before you hire an ecommerce developer in Nepal, the red flags to avoid, and what a fair written quote for an online store includes.',
      llm_summary:
        'Ten questions to ask before hiring an ecommerce developer in Nepal, covering live work, payment verification, ownership of the domain and hosting, fixed pricing, SEO and support.',
    },
  },
  'post/hotel-website-direct-bookings-nepal': {
    why: 'description was 157 chars; added llm_summary',
    set: {
      meta_description:
        'How hotels, homestays and serviced apartments in Nepal can win direct bookings and pay less OTA commission: website, Google Business Profile and offers.',
      og_description:
        'How hotels, homestays and serviced apartments in Nepal can win direct bookings and pay less OTA commission: website, Google Business Profile and offers.',
      twitter_description:
        'How hotels, homestays and serviced apartments in Nepal can win direct bookings and pay less OTA commission: website, Google Business Profile and offers.',
      llm_summary:
        'How hotels, homestays and serviced apartments in Nepal can win more direct bookings with a fast mobile website, WhatsApp booking, a complete Google Business Profile and a direct-booking offer.',
    },
  },
  'post/how-long-does-seo-take': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'How long SEO takes: early results in 3 to 6 months, steady traffic in 6 to 12 months, what changes month by month, and how to tell it is working.',
    },
  },
  'post/how-meta-ads-work-2026': {
    why: 'keywords were empty and there was no focus keyword',
    set: {
      focus_keyword: 'how meta ads work',
      keywords: [
        'how meta ads work',
        'meta ads for beginners',
        'meta ads auction',
        'advantage+ campaigns',
        'facebook ads 2026',
      ],
    },
  },
  'post/how-to-start-online-store-nepal': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'How to start an online store in Nepal: registration and PAN, choosing products and where to sell, eSewa, Khalti and cash on delivery, delivery and finding the first customers.',
    },
  },
  'post/restaurant-qr-ordering-system-nepal': {
    why: 'description was 158 chars; added llm_summary',
    set: {
      meta_description:
        'What a restaurant QR ordering and management system in Nepal should do: table orders, kitchen tickets, IRD billing, eSewa and Khalti, stock and reports.',
      og_description:
        'What a restaurant QR ordering and management system in Nepal should do: table orders, kitchen tickets, IRD billing, eSewa and Khalti, stock and reports.',
      twitter_description:
        'What a restaurant QR ordering and management system in Nepal should do: table orders, kitchen tickets, IRD billing, eSewa and Khalti, stock and reports.',
      llm_summary:
        'What a restaurant QR ordering and management system in Nepal should include: table QR ordering, kitchen tickets, IRD-compliant billing, eSewa, Khalti and Fonepay, stock and daily reports.',
    },
  },
  'post/shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'Shopify, WooCommerce or a custom store for Nepal: local payments, running costs, control and SEO compared, with guidance on which fits which business.',
    },
  },
  'post/technical-seo-foundations': {
    why: 'title and description were cut off mid-sentence; keywords were generic copies; added focus and llm_summary',
    set: {
      meta_title: 'Fix These Technical SEO Basics Before Writing More Content',
      og_title: 'Fix These Technical SEO Basics Before Writing More Content',
      meta_description:
        'Sites that "need more content" usually need their pages to be crawlable, fast and unambiguous first. Here is the order I check things in, and why.',
      og_description:
        'Sites that "need more content" usually need their pages to be crawlable, fast and unambiguous first. Here is the order I check things in, and why.',
      focus_keyword: 'technical seo basics',
      keywords: [
        'technical seo basics',
        'technical seo checklist',
        'fix technical seo before content',
        'crawlability and indexing',
        'core web vitals',
      ],
      llm_summary:
        'A technical SEO checklist from Dipendra Guragain: confirm crawlability and rendering, give each page one search intent, fix titles and structured data, and check real-user Core Web Vitals before publishing more content.',
    },
  },
  'post/what-does-an-ecommerce-growth-expert-do-nepal': {
    why: 'description was 156 chars; added llm_summary',
    set: {
      meta_description:
        'What an ecommerce growth expert does for an online store in Nepal, how it differs from a marketer or developer, and the signs your store needs one.',
      og_description:
        'What an ecommerce growth expert does for an online store in Nepal, how it differs from a marketer or developer, and the signs your store needs one.',
      twitter_description:
        'What an ecommerce growth expert does for an online store in Nepal, how it differs from a marketer or developer, and the signs your store needs one.',
      llm_summary:
        'What an ecommerce growth expert does for an online store in Nepal: fixing where the store loses customers, bringing the right traffic, and measuring orders rather than clicks.',
    },
  },
  'post/whatsapp-marketing-automation-nepal': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'WhatsApp marketing in Nepal: Business API setup, automated replies and ordering, eSewa and Khalti payment links, cash on delivery confirmation, delivery updates and Click-to-WhatsApp ads.',
    },
  },

  // ------------------------------------------------------------- projects
  'project/digital-store': {
    why: 'description was 159 chars; added llm_summary',
    set: {
      meta_description:
        'Ecommerce website for a Nepali tech retailer: 168 products from DJI, Insta360, Samsung and Apple, with EMI pricing and eSewa, Khalti or COD checkout.',
      llm_summary:
        'Case study: an ecommerce website for a Nepali tech retailer with 168 products, EMI pricing, product schema and eSewa, Khalti or cash on delivery checkout, built in React by Dipendra Guragain.',
    },
  },
  'project/drillthru': {
    why: 'description was cut off ("…a work showcase and"); generic copied keywords incl. "kangra web developer"; added focus and llm_summary',
    set: {
      meta_description:
        'Agency website for DrillThru in Kathmandu: web design, SEO and ads services shown with proof stats, a work showcase and an enquiry path on every screen.',
      og_description:
        'Agency website for DrillThru in Kathmandu: web design, SEO and ads services shown with proof stats, a work showcase and an enquiry path on every screen.',
      focus_keyword: 'agency website case study nepal',
      keywords: [
        'agency website case study nepal',
        'web design agency website kathmandu',
        'next.js agency website',
        'drillthru case study',
      ],
      llm_summary:
        'Case study of the DrillThru agency website: a Next.js site for a Kathmandu web design and digital marketing agency, with services, proof, a work showcase and enquiry paths.',
    },
  },
  'project/nano-store-ecommerce-seo': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'Case study: how Dipendra Guragain grew Nano Store, a Nepali electronics retailer, to 15,000+ monthly organic visits and 1,000+ ranking keywords with product, category and technical SEO.',
    },
  },
  'project/poms-penthouse': {
    why: 'generic copied keywords incl. "kangra web developer" and "ecommerce website nepal" (not an ecommerce project); added focus',
    set: {
      focus_keyword: 'serviced apartment booking website pokhara',
      keywords: [
        'serviced apartment booking website pokhara',
        'direct booking website nepal',
        'whatsapp booking website',
        'pom’s penthouse case study',
      ],
    },
  },
  'project/resthru': {
    why: 'description was 157 chars; added llm_summary',
    set: {
      meta_description:
        'Restaurant management system for Nepal: QR ordering, kitchen display, billing and POS, inventory and analytics, with eSewa, Khalti and IRD-ready bills.',
      llm_summary:
        'Case study of Resthru, a restaurant management system for Nepal with QR ordering, kitchen display, billing and POS, inventory and analytics, eSewa and Khalti payments and IRD-ready bills.',
    },
  },
  'project/starglobalvision': {
    why: 'description was cut off ("…free-counselling booking"); generic copied keywords; added focus and llm_summary',
    set: {
      meta_description:
        'Website for a study-abroad consultancy in Kathmandu: fourteen destination guides, test-prep courses, success stories and a free-counselling booking flow.',
      og_description:
        'Website for a study-abroad consultancy in Kathmandu: fourteen destination guides, test-prep courses, success stories and a free-counselling booking flow.',
      focus_keyword: 'education consultancy website nepal',
      keywords: [
        'education consultancy website nepal',
        'study abroad consultancy website kathmandu',
        'react website developer nepal',
        'star global vision case study',
      ],
      llm_summary:
        'Case study of the Star Global Vision website: a React site for a Kathmandu study-abroad consultancy with fourteen destination guides, test-prep pages and a free-counselling booking flow.',
    },
  },
  'project/trip-zone': {
    why: 'description was cut off ("…trip planning"); generic copied keywords; added focus',
    set: {
      meta_description:
        'Nepal tour-package website for nine journeys from Kathmandu, with clear pricing, transport options, destination filters and trip planning by WhatsApp.',
      og_description:
        'Nepal tour-package website for nine journeys from Kathmandu, with clear pricing, transport options, destination filters and trip planning by WhatsApp.',
      focus_keyword: 'travel agency website nepal',
      keywords: [
        'travel agency website development nepal',
        'tour operator website nepal',
        'tour package website design',
        'trip zone case study',
      ],
    },
  },

  // ------------------------------------------------------------- services
  'service/cro-website-optimisation': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'CRO and website optimisation from Dipendra Guragain in Kathmandu: website audits, mobile speed fixes and measured changes that turn more existing visitors into customers.',
    },
  },
  'service/google-ads': {
    why: 'description was 156 chars',
    set: {
      meta_description:
        'Google Ads expert in Nepal and Kathmandu: Search, Shopping, Performance Max and remarketing campaigns, with verified tracking and monthly reports.',
      og_description:
        'Google Ads expert in Nepal and Kathmandu: Search, Shopping, Performance Max and remarketing campaigns, with verified tracking and monthly reports.',
    },
  },
  'service/local-seo': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'Local SEO from Dipendra Guragain in Kathmandu: Google Business Profile, consistent business details, location pages and an honest review process for businesses that serve a place.',
    },
  },
  'service/shopify-woocommerce-wordpress': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'Shopify, WooCommerce and WordPress development in Nepal from Dipendra Guragain: stores with eSewa, Khalti and COD from NPR 60,000, and WordPress websites from NPR 40,000.',
    },
  },
  'service/website-developer-nepal': {
    why: 'added llm_summary',
    set: {
      llm_summary:
        'Website developer in Nepal, based in Kathmandu: Dipendra Guragain builds business websites on WordPress, React and Next.js with SEO, WhatsApp and tracking, from NPR 40,000.',
    },
  },
};

// ----------------------------------------------------------- length checks
const problems: string[] = [];
for (const [id, { set }] of Object.entries(PATCHES)) {
  for (const k of ['meta_title', 'og_title', 'twitter_title'])
    if (typeof set[k] === 'string' && (set[k] as string).length > 60)
      problems.push(`${id} ${k} ${(set[k] as string).length}`);
  for (const k of ['meta_description', 'og_description', 'twitter_description']) {
    const v = set[k];
    if (typeof v === 'string' && (v.length > 155 || v.length < 120)) problems.push(`${id} ${k} ${v.length}`);
  }
}
if (problems.length) {
  console.error('Length problems:\n  ' + problems.join('\n  '));
  process.exit(1);
}

// ------------------------------------------------------------- SQL output
const COLS = [
  'entity_type', 'entity_slug', 'meta_title', 'meta_description', 'og_title', 'og_description',
  'noindex', 'nofollow', 'canonical_override', 'focus_keyword', 'keywords', 'keyword_cluster',
  'ai_answer', 'llm_summary', 'stats', 'faqs', 'entity_signals', 'custom_json_ld',
  'og_image', 'twitter_title', 'twitter_description', 'twitter_image', 'created_at', 'updated_at',
];
const ARRAY_COLS = new Set(['keywords', 'keyword_cluster']);
const JSON_COLS = new Set(['stats', 'faqs', 'entity_signals', 'custom_json_ld']);
const q = (s: string) => `'${s.replace(/'/g, "''")}'`;

function lit(col: string, v: unknown): string {
  if (v === null || v === undefined) return ARRAY_COLS.has(col) ? 'NULL::text[]' : JSON_COLS.has(col) ? 'NULL::jsonb' : 'NULL';
  if (ARRAY_COLS.has(col)) return `ARRAY[${(v as string[]).map(q).join(', ')}]::text[]`;
  if (JSON_COLS.has(col)) return `${q(JSON.stringify(v))}::jsonb`;
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (v instanceof Date) return `${q(v.toISOString())}::timestamptz`;
  return q(String(v));
}

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const rows: Row[] = FROM
      ? JSON.parse(readFileSync(FROM, 'utf8'))
      : (await client.query<Row>('select * from seo_meta order by entity_type, entity_slug')).rows;
    const ids = new Set(rows.map((r) => `${r.entity_type}/${r.entity_slug}`));
    const missing = Object.keys(PATCHES).filter((id) => !ids.has(id));
    if (missing.length) throw new Error(`patches for rows that do not exist: ${missing.join(', ')}`);

    const changed: string[] = [];
    const blocks = rows.map((row) => {
      const id = `${row.entity_type}/${row.entity_slug}`;
      const patch = PATCHES[id];
      const out = { ...row };
      const fields: string[] = [];
      if (patch)
        for (const [k, v] of Object.entries(patch.set))
          if (JSON.stringify(row[k] ?? null) !== JSON.stringify(v)) {
            out[k] = v;
            fields.push(k);
          }
      const isChanged = fields.length > 0;
      if (isChanged) changed.push(`--   ${id}: ${fields.join(', ')}\n--     why: ${patch!.why}`);
      const values = COLS.map((c) => (c === 'updated_at' && isChanged ? 'now()' : lit(c, out[c])));
      return `-- ${id}${isChanged ? '  [CHANGED]' : ''}\n(${values.join(',\n ')})`;
    });

    const updateSet = COLS.filter((c) => !['entity_type', 'entity_slug', 'created_at'].includes(c))
      .map((c) => `  ${c} = EXCLUDED.${c}`)
      .join(',\n');

    const sql = `-- seo_meta: full table for dipendraguragain.tech, ${rows.length} rows
-- Generated 2026-12-12 by scripts/build-seo-meta-sql.ts from the live table,
-- with the SEO/GEO audit fixes below applied. Every row is an upsert on the
-- primary key (entity_type, entity_slug): running this file sets each row to
-- exactly these values. Rows not listed here are left untouched.
-- Rows marked [CHANGED] get updated_at = now(); the rest keep their date.
--
-- Changes (${changed.length} rows):
${changed.join('\n')}
--
-- Not changed here, on purpose:
--   * page/home and service/digital-marketing descriptions: fixed in code
--     (src/app/page.tsx HOME_DESCRIPTION, DM_DESCRIPTION), the DB value is unused.
--   * Service-row custom_json_ld minPrice values: the service page code drops
--     that legacy Service node, so it is never published.
--   * stats on pages without a sourced figure: no figures were invented.
--   * keyword_cluster: admin-only, not rendered on the site.

BEGIN;

INSERT INTO public.seo_meta (${COLS.join(', ')}) VALUES
${blocks.join(',\n')}
ON CONFLICT (entity_type, entity_slug) DO UPDATE SET
${updateSet};

COMMIT;
`;
    writeFileSync(OUT, sql);
    console.log(`Wrote ${OUT}: ${rows.length} rows, ${changed.length} changed.`);

    if (VALIDATE) {
      await client.query('begin');
      try {
        await client.query(sql.replace(/^BEGIN;$/m, '').replace(/^COMMIT;$/m, ''));
        const after = await client.query('select count(*)::int n from seo_meta');
        const check = await client.query(
          `select entity_slug, meta_title, custom_json_ld is null as no_ld from seo_meta
           where (entity_type, entity_slug) in (('post','technical-seo-foundations'),('post','geo-vs-seo-how-to-get-your-website-cited-by-ai-search'))`,
        );
        console.log(`Validated: ran cleanly, ${after.rows[0].n} rows after.`, check.rows);
      } finally {
        await client.query('rollback');
        console.log('Rolled back: nothing was written.');
      }
    }
  } finally {
    await client.end();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
