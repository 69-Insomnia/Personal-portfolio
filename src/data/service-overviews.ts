/**
 * Overview copy for every service page (2026-12-04 rewrite), shown in the
 * two Overview cards near the top of /services/<slug>:
 *
 *  - `description` → the "About me" card (`services.description`), first
 *    person, short and plain.
 *  - `aiAnswer` → the "In short" card (`seo_meta.ai_answer`), third person and
 *    self-contained, so Google and AI answers can quote it on its own.
 *
 * Every fact comes from copy the page already published; nothing here is a
 * new claim or price. Both fields live in the database, so this file is the
 * source for `scripts/rewrite-service-overviews.ts`, which writes them.
 * web-development was rewritten separately (scripts/rewrite-web-development-
 * overview.ts). The hub's "In short" text is PLATFORM_ANSWER in
 * platform-services.ts, because that page renders it from code.
 */
export const SERVICE_OVERVIEWS: Record<string, { description: string; aiAnswer?: string }> = {
  'seo-services': {
    description:
      "I'm Dipendra Guragain, an ecommerce SEO expert in Nepal, based in Kathmandu. I help online stores get more visitors and sales from Google and AI search by fixing what stops product and category pages from ranking: technical SEO, keyword research, page optimisation, internal links and helpful content. For Nano Store, this grew the site to more than 15,000 organic visits a month.",
    aiAnswer:
      'Dipendra Guragain is an ecommerce SEO expert in Nepal, based in Kathmandu. He helps online stores rank product and category pages on Google and in AI search. The work covers technical SEO, keyword research mapped to product, category and brand pages, product schema, internal linking and search content, including Romanized Nepali terms. His work for Nano Store grew it to more than 15,000 organic visits a month and over 1,000 ranking keywords. Ecommerce SEO starts from NPR 15,000 per month for Shopify, WooCommerce and custom stores, with a monthly report on traffic, rankings and orders.',
  },
  'local-seo': {
    description:
      "I'm a local SEO expert in Nepal, based in Kathmandu. I help businesses get found when people nearby search for what they do, in Google Maps and local results. I set up and improve your Google Business Profile, keep your name, address and phone number the same everywhere, build clear location and service pages, and help you collect and reply to reviews. No fake reviews, and no promised map position.",
    aiAnswer:
      'Dipendra Guragain is a local SEO expert in Nepal, based in Kathmandu. He helps shops, clinics, restaurants, agencies and other local businesses appear in Google Maps and local search results. The work covers setting up and optimising the Google Business Profile, keeping the business name, address and phone number consistent online, building location and service pages, and a steady process for collecting and answering reviews. He does not buy fake reviews or listings, because they get profiles suspended, and does not promise a map position, which no one can guarantee.',
  },
  'ai-search': {
    description:
      "I help businesses show up when people ask AI tools like Google AI Overviews, ChatGPT, Perplexity and Copilot about their services. AI search optimization is still SEO at its core, because AI answers mostly quote pages that already rank well. So I start with strong Google rankings, then add what AI tools like to quote: clear answers, original data, dated content and a brand people mention online.",
    aiAnswer:
      'Dipendra Guragain provides AI search optimization in Kathmandu, Nepal. He helps businesses get mentioned or cited when Google AI Overviews, ChatGPT, Perplexity and Copilot answer questions about their services. The work starts with classic Google rankings, because AI answers draw mostly on pages that already rank well. It then adds what answer engines quote: original data, self-contained answers, dated and attributed content, structured data, brand signals and open access for AI crawlers. Labels such as AEO and GEO describe the same work, not separate channels. It suits businesses that already have a working website.',
  },
  'google-ads': {
    description:
      "I'm Dipendra Guragain, a Google Ads expert in Nepal, based in Kathmandu. I set up and manage Google Ads for businesses and online stores that want enquiries and sales from people already searching for what they sell. I run Search, Shopping, Performance Max, YouTube and remarketing campaigns, check the tracking before anything else, and cut wasted spend every month. Ad spend is paid directly to Google.",
    aiAnswer:
      'Dipendra Guragain is a Google Ads expert in Nepal, based in Kathmandu. He sets up and manages Search, Shopping, Performance Max, YouTube, Display and remarketing campaigns for businesses and online stores. Conversion tracking is checked in Google Ads and GA4 before any changes are made. Accounts are kept tight with matched keywords and negative keyword lists, and campaigns also cover Romanized Nepali searches that English-only accounts miss. Clients work with one person and get a monthly report on cost per enquiry or sale and return on ad spend. Ad spend is paid directly to Google.',
  },
  'meta-ads': {
    description:
      "I'm Dipendra Guragain, a Meta Ads expert in Nepal, based in Kathmandu. I run Facebook and Instagram ads for businesses and online stores that want leads, WhatsApp messages and sales, not just likes. I set up tracking first, build audiences that suit Nepal's smaller market, and test images, videos and Reels in batches. You work with me directly and get a clear report every month.",
    aiAnswer:
      'Dipendra Guragain is a Meta Ads expert in Nepal, based in Kathmandu. He manages Facebook and Instagram ads for businesses and online stores. The Meta Pixel and Conversions API are set up first, so leads and purchases are counted correctly. Audiences are built for the smaller Nepali market, and images, videos and Reels are tested in batches. Campaigns include lead forms, click-to-WhatsApp and Messenger ads, Advantage+ shopping and catalogue retargeting. Clients get a monthly report on cost per lead or purchase and return on ad spend. Ad spend is paid directly to Meta.',
  },
  'ecommerce-growth': {
    description:
      "I'm Dipendra Guragain, an ecommerce growth expert in Nepal, based in Kathmandu. I help online stores get more traffic, sales and revenue by treating the store, SEO, ads and tracking as one system. Most store problems, like falling traffic, rising ad costs or a weak checkout, share one cause. I find where customers drop off, fix that first, and then grow the channels that work.",
    aiAnswer:
      'Dipendra Guragain is an ecommerce growth expert and ecommerce specialist in Nepal, based in Kathmandu. He treats an online store\'s product pages, ecommerce SEO, ads and analytics as one system instead of four separate projects. Falling traffic, weak conversion and rising ad costs often share one cause, such as a product page that loads slowly on mobile. The work starts by finding where visitors drop off and fixing that before sending more traffic, then improves SEO, Google and Meta ads, retargeting and tracking. It covers Shopify and WooCommerce stores, as a one-off audit or a monthly engagement.',
  },
  'ecommerce-marketing': {
    description:
      "I'm Dipendra Guragain, an ecommerce marketing expert in Nepal, based in Kathmandu. As an e-commerce marketing expert, I help online stores get more profitable orders with Meta and Instagram ads, Google Shopping and Search ads, TikTok, WhatsApp marketing, influencer campaigns and festive sales like Dashain and Tihar. Every campaign is tracked, so results are measured in orders and return on ad spend, not likes, and built for how Nepal buys: cash on delivery, eSewa, Khalti and WhatsApp.",
    aiAnswer:
      'Dipendra Guragain is an ecommerce marketing expert in Nepal, based in Kathmandu. He plans and runs Meta and Instagram ads, Google Search and Shopping ads, and WhatsApp marketing for online stores. Tracking is set up first with the Meta Pixel, Conversions API and GA4, so results are measured in orders, cost per purchase and return on ad spend, including cash on delivery returns. Clients work with him directly and get a monthly report. Management starts from NPR 15,000 per month, plus ad spend paid directly to Meta or Google.',
  },
  'digital-marketing': {
    description:
      "I'm Dipendra Guragain, a digital marketing expert in Nepal, based in Kathmandu. I help businesses get more enquiries and sales from Google search, Google Ads, Meta Ads, content and website improvements. Instead of hiring four separate suppliers, you get one plan, one tracking setup and one monthly report. Every project starts with a 2–3 week audit.",
    aiAnswer:
      'Dipendra Guragain is a digital marketing expert in Nepal, based in Kathmandu. He helps businesses get more enquiries and sales from Google search, Google Ads, Meta Ads, content and conversion optimisation. Clients get one strategy, one tracking setup and one monthly report instead of four separate suppliers. Work starts with a 2–3 week audit, then runs from NPR 15,000 per month, with ad budget paid directly to Google and Meta. The Nano Store and DrillThru case studies show what was changed and what happened next.',
  },
  'cro-website-optimisation': {
    description:
      "I'm a CRO expert in Nepal, based in Kathmandu. I help online stores and business websites turn more of their existing visitors into customers. I find where people leave and why, such as a slow page, a confusing product page, a long checkout or a form that breaks on a phone, then fix the biggest problems first and measure what changed. I won't promise a set increase, but I'll show you the results.",
    aiAnswer:
      'Dipendra Guragain is a CRO (conversion rate optimization) expert in Nepal, based in Kathmandu. He helps online stores and business websites convert more of the visitors they already have. The work starts with a website audit covering page speed, mobile performance and how visitors move through the site. He then fixes the problems most likely to cost sales, such as slow pages, unclear product pages, long checkouts and broken mobile forms, and measures what each change did. Converting existing traffic is usually cheaper than buying more, so CRO pairs well with SEO and advertising.',
  },
  'shopify-woocommerce-wordpress': {
    description:
      "I offer Shopify, WooCommerce and WordPress development in Nepal, based in Kathmandu. I build on the platform that fits your business: Shopify for easy, hosted stores, WooCommerce for stores that need local payments and full control, and WordPress for business websites your team can edit. Every build is fast on mobile, set up for Google, and ready for marketing from day one.",
  },
};
