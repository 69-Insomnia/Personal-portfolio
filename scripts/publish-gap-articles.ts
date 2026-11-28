/**
 * Publishes the three content-gap articles (see
 * dipendraguragain.tech-audit/KEYWORD-MAP.md, section 5) to the live database.
 *
 * Same approach as `publish-growth-articles.ts`: writes `posts` and `seo_meta`,
 * places the new posts in front of the existing ones (-9..-7) and moves nothing
 * else. Idempotent.
 *
 * Run: npx tsx scripts/publish-gap-articles.ts
 * Then: npx tsx scripts/indexnow-ping.ts
 */
import { readFileSync } from 'node:fs';
import pg from 'pg';
import { blogPosts } from '../src/data/blog';

type Seo = { order: number; meta_title: string; meta_description: string; keywords: string[]; ai_answer: string };

const SEO: Record<string, Seo> = {
  'hotel-website-direct-bookings-nepal': {
    order: -12,
    meta_title: 'Hotel Website & SEO in Nepal: Get More Direct Bookings',
    meta_description:
      'How hotels, homestays and serviced apartments in Nepal can win more direct bookings and pay less OTA commission: website, Google Business Profile and offers.',
    keywords: [
      'hotel website nepal',
      'hotel seo nepal',
      'hotel direct booking',
      'hotel website design pokhara',
      'homestay website nepal',
    ],
    ai_answer:
      'To get more direct bookings, a hotel in Nepal needs a fast mobile website with clear rooms, prices and a one-tap booking option such as WhatsApp, a complete Google Business Profile with recent reviews, and a reason to book direct, such as a better rate or a free extra.',
  },
  'restaurant-qr-ordering-system-nepal': {
    order: -11,
    meta_title: 'Restaurant QR Ordering & Management System in Nepal',
    meta_description:
      'What a restaurant QR ordering and management system in Nepal should do: table ordering, kitchen tickets, IRD billing, eSewa and Khalti, inventory and reports.',
    keywords: [
      'restaurant qr ordering system nepal',
      'restaurant management system nepal',
      'restaurant pos nepal',
      'qr menu nepal',
      'restaurant billing software nepal',
    ],
    ai_answer:
      'A good restaurant system for Nepal lets customers order by scanning a table QR code, sends orders straight to the kitchen, produces IRD-compliant bills, accepts eSewa, Khalti and Fonepay, tracks stock, and shows daily sales in one place.',
  },
  'how-long-does-seo-take': {
    order: -10,
    meta_title: 'How Long Does SEO Take? An Honest Timeline for 2026',
    meta_description:
      'How long SEO takes to show results, what to expect month by month, why new sites take longer, and how to tell if SEO is working before traffic arrives.',
    keywords: [
      'how long does seo take',
      'how long for seo results',
      'is seo worth it',
      'seo timeline',
      'seo results time nepal',
    ],
    ai_answer:
      'Most websites start to see SEO results in 3 to 6 months, and steady, meaningful traffic usually takes 6 to 12 months. Established sites fixing technical problems can see changes in weeks, while brand-new sites in competitive markets can take a year or more.',
  },
  'esewa-khalti-payment-integration-guide': {
    order: -9,
    meta_title: 'eSewa & Khalti Payment Integration for Websites in Nepal',
    meta_description:
      'How to add eSewa, Khalti and Fonepay to your website in Nepal: what each provider needs, how the payment flow works, the mistakes that lose orders, and what it costs.',
    keywords: [
      'esewa payment integration',
      'khalti payment integration',
      'esewa integration website',
      'fonepay integration',
      'payment gateway nepal',
      'woocommerce esewa khalti',
    ],
    ai_answer:
      'To accept eSewa or Khalti on a website, sign a merchant agreement with each provider to get live keys. The website sends the customer to the provider to pay, and the server then confirms the payment with the provider before marking the order as paid. That server-side confirmation is the step most broken integrations skip.',
  },
  'daraz-vs-own-ecommerce-website-nepal': {
    order: -8,
    meta_title: 'Daraz vs Your Own Ecommerce Website in Nepal: Where to Sell',
    meta_description:
      'Sell on Daraz, build your own online store, or both? A fair comparison of cost, control, customers and risk for Nepali sellers, with a plan for each stage.',
    keywords: [
      'daraz vs own website',
      'sell on daraz or own website',
      'daraz seller nepal',
      'own ecommerce website nepal',
      'online store nepal',
    ],
    ai_answer:
      'New sellers with no audience should usually start on Daraz, because the customers are already there. Sellers with repeat buyers, a brand, or margins that Daraz fees squeeze should also build their own website. Most growing Nepali sellers use both: Daraz to find new customers and their own website to keep them.',
  },
  'how-to-start-online-store-nepal': {
    order: -7,
    meta_title: 'How to Start an Online Store in Nepal: 2026 Step-by-Step',
    meta_description:
      'Start selling online in Nepal: registration, choosing products, building the store, eSewa and Khalti payments, delivery and getting your first customers.',
    keywords: [
      'how to start online business in nepal',
      'how to start an online store in nepal',
      'ecommerce business in nepal',
      'online business registration nepal',
      'start ecommerce nepal',
    ],
    ai_answer:
      'To start an online store in Nepal, register the business and get a PAN, pick a small range of products you can source reliably, choose where to sell (Daraz, social media, your own website or a mix), set up eSewa, Khalti and cash on delivery, arrange delivery, and plan how your first customers will find you.',
  },
};

function poolerUrl(): string {
  const env = readFileSync(new URL('../.env.local', import.meta.url), 'utf8');
  const match = env.match(/^POOLER_URL=(.*)$/m);
  if (!match) throw new Error('POOLER_URL not found in .env.local');
  return match[1].trim().replace(/^['"]|['"]$/g, '');
}

const client = new pg.Client({ connectionString: poolerUrl(), ssl: { rejectUnauthorized: false } });

async function main() {
  await client.connect();
  for (const [slug, seo] of Object.entries(SEO)) {
    const post = blogPosts.find((p) => p.slug === slug);
    if (!post) throw new Error(`missing in blog.ts: ${slug}`);
    const faqs = JSON.stringify(post.faqs ?? []);
    const posts = await client.query(
      `insert into posts (slug, title, excerpt, category, date, reading_time, image, content, tags, is_placeholder, published, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,false,true,$10)
       on conflict (slug) do update set title=excluded.title, excerpt=excluded.excerpt, category=excluded.category,
         date=excluded.date, reading_time=excluded.reading_time, image=excluded.image, content=excluded.content,
         tags=excluded.tags, sort_order=excluded.sort_order
       returning (xmax = 0) as inserted`,
      [post.slug, post.title, post.excerpt, post.category, post.date, post.readingTime, post.image, post.content ?? [], post.tags ?? [], seo.order],
    );
    const exists = await client.query(`select 1 from seo_meta where entity_type='post' and entity_slug=$1`, [slug]);
    const args = [slug, seo.meta_title, seo.meta_description, seo.keywords, seo.keywords[0], faqs, seo.ai_answer];
    if (exists.rowCount) {
      await client.query(`update seo_meta set meta_title=$2, meta_description=$3, og_title=$2, og_description=$3, twitter_title=$2, twitter_description=$3, keywords=$4, focus_keyword=$5, faqs=$6, ai_answer=$7, updated_at=now() where entity_type='post' and entity_slug=$1`, args);
    } else {
      await client.query(`insert into seo_meta (entity_type, entity_slug, meta_title, meta_description, og_title, og_description, twitter_title, twitter_description, keywords, focus_keyword, faqs, ai_answer) values ('post',$1,$2,$3,$2,$3,$2,$3,$4,$5,$6,$7)`, args);
    }
    console.log(`${posts.rows[0]?.inserted ? 'inserted' : 'updated '} posts/${slug}`);
  }
  await client.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
