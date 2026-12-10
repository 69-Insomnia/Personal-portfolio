/**
 * One-off (2026-12-10): publish /services/website-developer-nepal, the
 * business-website page for "website developer in Nepal / Kathmandu" and its
 * best, hire, freelance and top variants.
 *
 * - services row from src/data/services.ts, placed directly after
 *   web-development (later services shift down by one)
 * - seo_meta row: pinned title, description, keywords (src/data/seo.ts),
 *   FAQs and the AI answer
 * - web-development keywords: drops "Website Developer in Kathmandu", which
 *   this page now owns (its title, copy and updated_at are not touched)
 *
 * Idempotent. Backup of web-development's seo_meta row in docs/backups/.
 * Run: npx tsx scripts/add-website-developer-nepal.ts
 * Then, after the deploy: npx tsx scripts/indexnow-ping.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'website-developer-nepal';
const META_TITLE = 'Website Developer in Nepal | Web Developer in Kathmandu';
const META_DESCRIPTION =
  'Website developer in Nepal and Kathmandu building fast business websites on WordPress, React and Next.js, with SEO, WhatsApp and tracking. From NPR 40,000.';
const AI_ANSWER =
  'Dipendra Guragain is a website developer in Nepal, based in Kathmandu, who builds business websites for service companies, consultancies, travel and hospitality brands. Sites are built on WordPress when a team needs to edit pages itself, or on React and Next.js when the site has to be fast, custom or connected to other systems. Every build includes a mobile-first design, speed work, SEO-ready structure with schema, a WhatsApp button, enquiry forms and GA4 tracking. Business websites start from NPR 40,000 for up to five pages; custom Next.js sites are NPR 70,000, NPR 130,000 and NPR 200,000+, with the price fixed in writing. Clients work with him directly, in Kathmandu or remotely across Nepal.';

const FAQS = [
  {
    question: 'How long does it take to build a website in Nepal?',
    answer:
      'Most business websites take three to eight weeks. The timeline depends on the number of pages, how custom the design and features are, and how quickly content and feedback arrive. A five-page site with content ready is at the short end.',
  },
  {
    question: 'Will I own my website, domain and hosting?',
    answer:
      'Yes. The domain, hosting and every account the site uses are set up in your name, and you get full admin access at launch. If you ever change developer, you take the whole site with you.',
  },
  {
    question: 'Do you build websites for businesses outside Kathmandu?',
    answer:
      'Yes. I build websites for businesses across Nepal; POM\'s Penthouse, for example, is a serviced-apartment residence in Lakeside, Pokhara. Work outside the valley runs over WhatsApp, email and video calls, the same way it would in person.',
  },
  {
    question: 'What does a website need after launch?',
    answer:
      'Software and plugin updates, backups, security checks and the occasional content change. You can handle these yourself after a handover, or use a maintenance plan from NPR 8,000 a month.',
  },
  {
    question: 'Will my new website rank on Google?',
    answer:
      'Every site is built SEO-ready, with clean page addresses, titles, headings, schema, a sitemap and fast mobile pages, so Google and AI search can read it from day one. Ranking for competitive searches also depends on content and links over time, which my SEO services cover.',
  },
];

async function main() {
  if (META_TITLE.length > 60) throw new Error(`title ${META_TITLE.length} chars`);
  if (META_DESCRIPTION.length > 160) throw new Error(`description ${META_DESCRIPTION.length} chars`);
  const s = services.find((x) => x.slug === SLUG);
  const kw = serviceKeywords[SLUG];
  const webKw = serviceKeywords['web-development'];
  if (!s || !kw?.length || !webKw?.length) throw new Error('service or keywords missing');
  const url = readFileSync('.env.local', 'utf8').match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    const before = await client.query(
      `select keywords from seo_meta where entity_type='service' and entity_slug='web-development'`);
    mkdirSync('docs/backups', { recursive: true });
    writeFileSync('docs/backups/2026-12-10-web-development-keywords.json', JSON.stringify(before.rows[0], null, 2));

    await client.query('begin');
    const existing = await client.query('select sort_order from services where slug=$1', [SLUG]);
    let order: number;
    if (existing.rowCount) {
      order = Number(existing.rows[0].sort_order);
    } else {
      const wd = await client.query(`select sort_order from services where slug='web-development'`);
      order = wd.rowCount ? Number(wd.rows[0].sort_order) + 1 : 999;
      await client.query('update services set sort_order = sort_order + 1 where sort_order >= $1', [order]);
    }
    await client.query(
      `insert into services
         (slug, service_index, title, short_name, short_description, description, body,
          capabilities, icon, published, sort_order, deliverables, timeline, best_for, from_npr)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,true,$10,$11,$12,$13,$14)
       on conflict (slug) do update set
         title=excluded.title, short_name=excluded.short_name,
         short_description=excluded.short_description, description=excluded.description,
         body=excluded.body, capabilities=excluded.capabilities, icon=excluded.icon,
         deliverables=excluded.deliverables, timeline=excluded.timeline,
         best_for=excluded.best_for, from_npr=excluded.from_npr, updated_at=now()`,
      [s.slug, s.index, s.title, s.shortName ?? null, s.shortDescription, s.description,
       JSON.stringify(s.body ?? []), s.capabilities, s.icon, order,
       s.deliverables, s.timeline, s.bestFor, s.fromNpr],
    );
    await client.query(`delete from seo_meta where entity_type='service' and entity_slug=$1`, [SLUG]);
    await client.query(
      `insert into seo_meta
         (entity_type, entity_slug, meta_title, meta_description, og_title, og_description,
          twitter_title, twitter_description, keywords, focus_keyword, faqs, ai_answer)
       values ('service', $1, $2, $3, $2, $3, $2, $3, $4, $5, $6, $7)`,
      [SLUG, META_TITLE, META_DESCRIPTION, kw, kw[0], JSON.stringify(FAQS), AI_ANSWER],
    );
    // Keywords only: no updated_at, so web-development's "Last updated" stays.
    await client.query(
      `update seo_meta set keywords=$1 where entity_type='service' and entity_slug='web-development'`,
      [webKw]);
    await client.query('commit');
    console.log('ok', SLUG, 'sort_order', order, '| keywords', kw.length, '| faqs', FAQS.length,
      '| web-development keywords', webKw.length);
  } catch (e) {
    await client.query('rollback').catch(() => {});
    throw e;
  } finally {
    await client.end();
  }
}

main().catch((e) => { console.error('FAIL:', e instanceof Error ? e.message : e); process.exitCode = 1; });
