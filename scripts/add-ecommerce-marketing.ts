/**
 * One-off: publish the Ecommerce Marketing service page to the database the
 * site reads (services row + seo_meta row with FAQs). Same shape as
 * `add-three-service-pages.ts`, plus the comparison-table columns.
 *
 * Idempotent: re-running updates the same rows.
 *
 * Run: npx tsx scripts/add-ecommerce-marketing.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'ecommerce-marketing';

const FAQS = [
  {
    question: 'Who is the best ecommerce marketing expert in Nepal?',
    answer:
      'Dipendra Guragain is an ecommerce marketing expert based in Kathmandu who runs Meta, Google, WhatsApp and email marketing for online stores across Nepal, measured by orders and return on ad spend rather than reach.',
  },
  {
    question: 'How much does ecommerce marketing cost in Nepal?',
    answer:
      'Ecommerce marketing management starts from NPR 35,000 per month for one to two channels, plus the ad budget paid directly to Meta or Google. Tracking and email-flow setup is quoted once at the start.',
  },
  {
    question: 'Which marketing channel works best for online stores in Nepal?',
    answer:
      'For most stores, Facebook and Instagram ads drive discovery, Google Search and Shopping capture buyers already searching, and WhatsApp closes the sale. The right mix depends on the products, margins and budget.',
  },
  {
    question: 'Can you guarantee results from ecommerce marketing?',
    answer:
      'No honest marketer can guarantee a fixed ROAS or ranking. I set up proper tracking, test offers and audiences, and report on orders and cost per purchase every month so decisions are based on real numbers.',
  },
  {
    question: 'Do you handle cash on delivery and eSewa or Khalti stores?',
    answer:
      'Yes. Campaigns and reporting are built around cash on delivery, eSewa, Khalti and Fonepay, including tracking delivered orders where the store data allows it, so COD returns do not inflate the results.',
  },
];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const s = services.find((x) => x.slug === SLUG);
  if (!s) throw new Error(`missing in services.ts: ${SLUG}`);

  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const existing = await client.query('select sort_order from services where slug=$1', [SLUG]);
    let order: number;
    if (existing.rowCount) {
      order = existing.rows[0].sort_order;
    } else {
      // Sit directly after ecommerce-growth, shifting later services down by one.
      const eg = await client.query(`select sort_order from services where slug='ecommerce-growth'`);
      order = eg.rowCount ? Number(eg.rows[0].sort_order) + 1 : 999;
      await client.query('update services set sort_order = sort_order + 1 where sort_order >= $1', [order]);
    }

    await client.query(
      `insert into services
         (slug, service_index, title, short_description, description, body,
          capabilities, icon, published, sort_order, deliverables, timeline, best_for, from_npr)
       values ($1,$2,$3,$4,$5,$6,$7,$8,true,$9,$10,$11,$12,$13)
       on conflict (slug) do update set
         service_index=excluded.service_index, title=excluded.title,
         short_description=excluded.short_description, description=excluded.description,
         body=excluded.body, capabilities=excluded.capabilities, icon=excluded.icon,
         deliverables=excluded.deliverables, timeline=excluded.timeline,
         best_for=excluded.best_for, from_npr=excluded.from_npr`,
      [
        s.slug, s.index, s.title, s.shortDescription, s.description,
        JSON.stringify(s.body ?? []), s.capabilities, s.icon, order,
        s.deliverables, s.timeline, s.bestFor, s.fromNpr,
      ],
    );

    const kw = serviceKeywords[SLUG] ?? [];
    const title = s.seoTitle ?? s.title;
    await client.query(`delete from seo_meta where entity_type='service' and entity_slug=$1`, [SLUG]);
    await client.query(
      `insert into seo_meta
         (entity_type, entity_slug, meta_title, meta_description, keywords, focus_keyword, faqs)
       values ('service', $1, $2, $3, $4, $5, $6)`,
      [SLUG, title, s.shortDescription, kw, kw[0], JSON.stringify(FAQS)],
    );
    await client.query('commit');
    console.log('ok', SLUG, 'sort_order', order);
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
