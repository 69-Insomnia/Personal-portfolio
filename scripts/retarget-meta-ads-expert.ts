/**
 * One-off (2026-11-29): retarget /services/meta-ads to lead with
 * "Meta Ads Expert in Nepal / Kathmandu".
 *
 * Pushes the services row copy from src/data/services.ts and rewrites the
 * seo_meta title, description, keywords, focus keyword, FAQs and ai_answer.
 * Leaves `from_npr` and the existing price FAQ as they are.
 *
 * Run: npx tsx scripts/retarget-meta-ads-expert.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { services } from '../src/data/services';
import { serviceKeywords } from '../src/data/seo';

const SLUG = 'meta-ads';

const META_DESCRIPTION =
  'Meta Ads expert in Nepal and Kathmandu: Facebook and Instagram ads for leads, WhatsApp chats and sales, with Pixel and Conversions API tracking and clear monthly reports.';

const AI_ANSWER =
  'Dipendra Guragain is a Meta Ads expert in Nepal, based in Kathmandu, who manages Facebook and Instagram advertising for businesses and online stores. He sets up the Meta Pixel and Conversions API first so leads and purchases are counted correctly, structures audiences for the smaller Nepali market, and tests images, videos and Reels in batches. Campaigns include lead forms, click-to-WhatsApp and Messenger ads, Advantage+ shopping and catalogue retargeting for ecommerce. Clients work directly with him and get a monthly report on cost per lead or purchase and return on ad spend. Ad spend is paid directly to Meta.';

const NEW_FAQS = [
  {
    question: 'Who is the best Meta Ads expert in Nepal?',
    answer:
      'Choose someone who sets up tracking before spending, shows you cost per lead or sale rather than reach, and tests creative methodically. Dipendra Guragain is a Meta Ads expert in Kathmandu who runs Facebook and Instagram campaigns that way for businesses and online stores across Nepal.',
  },
  {
    question: 'Are you a Meta Ads expert in Kathmandu?',
    answer:
      'Yes. I am a Meta Ads expert and Facebook Ads expert based in Kathmandu, running Facebook, Instagram, Messenger and WhatsApp ad campaigns for businesses across Nepal.',
  },
  {
    question: 'Do you run click-to-WhatsApp and Messenger ads?',
    answer:
      'Yes. Many buyers in Nepal prefer to ask questions in chat before ordering, so I run click-to-WhatsApp and Messenger campaigns, set up quick replies, and track which conversations turn into orders so the campaigns can be optimised on real results.',
  },
  {
    question: 'How quickly do Facebook and Instagram ads show results?',
    answer:
      'Campaigns usually produce leads or sales within the first week once tracking and creative are live. The first two to four weeks are a learning period for finding the audiences and ads that work, and cost per result typically improves month on month after that.',
  },
];

async function main() {
  const env = readFileSync('.env.local', 'utf8');
  const url = env.match(/^POOLER_URL=(.*)$/m)?.[1]?.trim().replace(/^['"]|['"]$/g, '');
  if (!url) throw new Error('POOLER_URL not found in .env.local');
  const s = services.find((x) => x.slug === SLUG);
  if (!s?.seoTitle) throw new Error('meta-ads missing seoTitle');
  const kw = serviceKeywords[SLUG] ?? [];

  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query('begin');
    const cur = await client.query(
      `select faqs from seo_meta where entity_type='service' and entity_slug=$1`,
      [SLUG],
    );
    if (cur.rowCount !== 1) throw new Error('seo_meta row not found');
    // Drop the old identity questions; the new ones above replace them.
    const kept = (cur.rows[0].faqs ?? []).filter(
      (f: { question: string }) =>
        !/^Are you a Facebook Ads expert|^What does a Meta Ads specialist in Kathmandu do/i.test(f.question),
    );
    // Idempotent: never keep an earlier copy of one of the new questions.
    const newQs = new Set(NEW_FAQS.map((f) => f.question));
    const faqs = [...NEW_FAQS, ...kept.filter((f: { question: string }) => !newQs.has(f.question))];

    const a = await client.query(
      `update services set short_description=$2, description=$3, body=$4, updated_at=now() where slug=$1`,
      [SLUG, s.shortDescription, s.description, JSON.stringify(s.body ?? [])],
    );
    if (a.rowCount !== 1) throw new Error('services row not found');
    await client.query(
      `update seo_meta set meta_title=$2, meta_description=$3, keywords=$4, focus_keyword=$5,
         faqs=$6, ai_answer=$7, updated_at=now()
       where entity_type='service' and entity_slug=$1`,
      [SLUG, s.seoTitle, META_DESCRIPTION, kw, kw[0], JSON.stringify(faqs), AI_ANSWER],
    );
    await client.query('commit');
    console.log('ok', SLUG, '|', s.seoTitle, `(${s.seoTitle.length})`, '| desc', META_DESCRIPTION.length, '| faqs', faqs.length);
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
