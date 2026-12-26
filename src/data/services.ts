import type { EngagementOption, Service } from '@/types';
import {
  aiSearchCapabilities,
  digitalMarketingCapabilities,
  ecommerceCapabilities,
  googleAdsCapabilities,
  metaAdsCapabilities,
  seoCapabilities,
  webDevelopmentCapabilities,
} from '@/data/skills';

/**
 * Service pages.
 *
 * Each `description` is written as a self-contained answer block of roughly
 * 134-167 words, which is the passage length AI citations tend to extract, and
 * it is front-loaded because most citations come from the first third of a
 * page. Each `body` then answers the questions someone actually asks about
 * that service, under question-shaped headings.
 *
 * Titles name the offering, not the role: "SEO Services" rather than "SEO
 * Specialist". The heading is the strongest on-page signal, and the queries
 * this site targets are service-shaped — which is also how `servicesSEO` and
 * `engagementOptions` below already phrase the same work.
 *
 * NOTE: the site reads these from the `services` table, not from this file.
 * Run `npx tsx scripts/sync-content.ts` after editing, or the change will not
 * reach the live site.
 */

/** A service before its position in the list has been turned into its number. */
export type UnnumberedService = Omit<Service, 'index'>;

/**
 * The list, in display order, with NO index on any entry — `numberServices`
 * below derives that from the position here.
 *
 * Each entry used to carry a hand-typed `index`, and it drifted: `ai-search`
 * held "07" while sitting third, so the grid read 01, 02, 07, 03, 04, 05, 06.
 * `src/data/sections.ts` hit this same bug with section eyebrows and fixed it
 * the same way — derive from position, so inserting, removing or reordering an
 * entry renumbers everything downstream instead of silently disagreeing with
 * the render order.
 */
const serviceOrder: UnnumberedService[] = [
  {
    slug: 'web-development',
    /**
     * The short, card-friendly name — what the `/services` grid and the
     * homepage Services band render as the card heading, matching its
     * siblings ("SEO Services", "Digital Marketing Services", "Ecommerce
     * Growth Services"). The keyword-bearing phrase lives in `seoTitle` (the
     * `<title>` tag, via `serviceSEO`'s `isWebDevelopment` branch in
     * `src/data/seo.ts`) and in the H1 override in
     * `services/[slug]/page.tsx` ("Ecommerce Website Developer in Nepal") —
     * the same split `ecommerce-growth` and `digital-marketing` use.
     */
    title: 'Web Development Services',
    seoTitle: 'Ecommerce Website Developer in Nepal | Kathmandu Web Developer',
    shortDescription:
      'Ecommerce website developer in Kathmandu, Nepal building online stores, business websites and custom web apps with Shopify, WooCommerce, React and Next.js. Stores from NPR 60,000.',
    description:
      "I'm Dipendra Guragain, an ecommerce website developer in Nepal, based in Kathmandu. I build online stores, business websites and custom web apps that load fast, rank on Google and turn visitors into enquiries and sales. Every project covers planning, design, development, local payments, SEO, tracking and launch support, built on the platform that fits your business: Shopify, WooCommerce, WordPress, React or Next.js.",
    body: [
      {
        heading: 'What does an ecommerce website developer in Nepal do?',
        paragraphs: [
          'An ecommerce website developer plans, designs and builds an online store so that visitors can find products, trust the shop and complete a purchase. The work covers the store platform, product and category structure, checkout and payments, delivery rules, speed on mobile, SEO foundations and the tracking that shows which pages sell.',
          'In Nepal the details decide the result: eSewa, Khalti, Fonepay and cash on delivery have to work at checkout, product pages have to load on a mobile connection, and buyers want visible delivery, returns and contact information before they order. I build the store around those realities from the first wireframe.',
        ],
      },
      {
        heading: 'Are you an e-commerce website developer in Kathmandu?',
        paragraphs: [
          'Yes. I am based in Kathmandu and build ecommerce websites for brands in the valley and across Nepal, from fashion, beauty and electronics stores to home goods and food brands. You work directly with the person building the store, in person in Kathmandu or over WhatsApp, email and calls, with no account manager in between.',
        ],
      },
      {
        heading: 'How much does an ecommerce website cost in Nepal?',
        paragraphs: [
          'Ecommerce website packages start at NPR 60,000 for a Basic store (theme setup, five pages, about 20 products, mobile responsive, basic SEO), then NPR 75,000 for Professional, NPR 150,000 for Custom and NPR 250,000+ for Advanced builds with custom development, migration and integrations. A fixed price is agreed in writing before the work starts.',
          'Platform detail and package contents are on the Shopify and WooCommerce pages, so you can compare what each store type includes before you contact me.',
        ],
      },
      {
        heading: 'What should you look for when hiring an ecommerce website developer?',
        paragraphs: [
          'Ask to see live stores they built, how they handle eSewa, Khalti and cash on delivery, who owns the store and hosting account, what the price includes, and who fixes problems after launch. A written scope with a fixed price and a support window matters more than a long feature list.',
          'Ask also whether the store is built to be found: clean category and product URLs, product schema, fast pages and a structure Google and AI assistants can read. A store that cannot be crawled and understood will struggle to get orders from search however good it looks.',
        ],
      },
      // 2026-12-09: removed "What does a web developer in Nepal do for a
      // business?" and "How do you choose between React, Next.js, WordPress
      // and Shopify?". The first pulled the page toward the generic "web
      // developer" search and repeated the opening section; the second
      // repeated the platform FAQ and the React/Next.js technology pages.
      // One search per page: "ecommerce website developer in Nepal".
      {
        heading: 'What does an ecommerce website project include?',
        paragraphs: [
          'An ecommerce project covers the store itself, the business pages around it, and the maintenance that keeps a launched store healthy. A typical project includes information architecture, product and category structure, page design, frontend and backend development, store setup, payment and API integration, analytics tracking and launch support.',
          'Most stores run on Shopify or WooCommerce, where the product catalogue is the centre of the business; React and Next.js suit stores that need a fully custom build, and WordPress suits a team that mainly publishes content. Speed work, SEO-friendly structure and post-launch fixes sit inside the same engagement rather than being a separate service ordered later.',
        ],
      },
      {
        heading:
          'Do you build ecommerce websites with Shopify, WooCommerce and local payments?',
        paragraphs: [
          'Yes. I build ecommerce websites for brands that need product pages, clean product information, trust signals and a checkout that works on a phone. Shopify is the fastest route to a store a non-technical team can run; WooCommerce fits a business that already works in WordPress and wants the catalogue inside the same dashboard. Either way the store is judged on product discovery, speed, and how many visitors actually complete a purchase. I also build custom web applications when a business needs more than a static site, such as booking tools, enquiry systems, dashboards or internal workflows.',
          'Checkout is where a store in Nepal loses the most sales, so the payment options are planned early: eSewa and Khalti wallets, Fonepay, cards and bank transfer, and cash on delivery where the business needs it. WooCommerce and custom builds integrate the gateways directly, while a Shopify store uses the payment apps available to it. The setup is part of the build rather than an afterthought.',
          'The store is also given an SEO-friendly structure from the start: clean category and product URLs, product and review schema, internal links between categories, and images and pages that load quickly on a mobile connection. That structure, not the theme, is what lets a new store get found on Google and in AI search results.',
        ],
      },
      {
        heading: 'Why do speed and SEO matter for a new online store?',
        paragraphs: [
          'A website that loads slowly or has weak technical structure will lose visitors before it ever has a chance to convert them. That is why I build with responsive layouts, clean information architecture, semantic HTML, fast performance and SEO-friendly foundations from the start instead of treating these as a final checklist.',
          'This matters even more for online stores in Kathmandu and across Nepal, where most buyers shop on a phone and compare several shops before ordering. A store built for both speed and search crawlers gets found, trusted and used from day one.',
        ],
      },
      {
        heading: 'Why work with an independent ecommerce website developer in Kathmandu?',
        paragraphs: [
          'One person owns the project from the first conversation to the launch checklist. The same person who scopes the work writes the code and answers the messages, so nothing is lost in a handoff between a designer, a developer and an account manager. I work from Kathmandu with clients across Nepal, in person when it helps and over WhatsApp, email and calls when it does not.',
          'The build is measured against what the business needs rather than what looks impressive in a portfolio: pages that load quickly on a mobile connection, structure that search engines can read, forms that reach the right inbox, and a layout a visitor can act on. The case studies in Related Work below are real projects, and the scope, timeline and starting price for this service are stated at the top of the page.',
        ],
      },
      {
        heading: 'How does an ecommerce website project run from brief to launch?',
        paragraphs: [
          'It starts with a short conversation about what the store has to sell and who it is for, followed by a written scope, a timeline and a fixed quote. Then comes structure and layout, the build, content and product data, and a round of testing on real devices before the site goes live.',
          'You get something to react to at each stage instead of one reveal at the end. After launch the site is handed over with the access it needs, analytics already recording, and a window for the fixes and adjustments that only appear once real visitors arrive.',
        ],
      },
      {
        heading: 'How is an ecommerce website project priced?',
        paragraphs: [
          'Online stores on Shopify or WooCommerce start from NPR 60,000, and focused business websites from NPR 40,000. The final figure follows the number of pages, how custom the design and features are, and whether the project includes an online store or a custom application. Ecommerce and web application work is quoted per project once the catalogue size and any data migration are known.',
          'Every quote states what is included, how payment is scheduled and what support follows launch, so the number agreed is the number to plan around. The pricing page sets out the starting figure for each service.',
        ],
      },
    ],
    capabilities: webDevelopmentCapabilities,
    deliverables: [
      'Custom business website or web application',
      'Responsive website design for desktop, tablet and mobile',
      'SEO-friendly structure and speed optimisation',
      'Analytics, conversion tracking and launch support',
      'Documentation and guidance for ongoing maintenance',
    ],
    timeline: '3–8 weeks',
    bestFor:
      'Businesses in Nepal and Kathmandu that need a professional website developer for a business website, ecommerce website or custom web platform.',
    // Published starting price. The UI renders this value in the service card and comparison table.
    fromNpr: 40000,
    icon: 'code',
  },
  {
    slug: 'website-developer-nepal',
    /**
     * Added 2026-12-10. Owns "website developer in Nepal / Kathmandu" and its
     * best, hire and freelance variants: business websites that bring
     * enquiries. /services/web-development owns the ecommerce half
     * ("ecommerce website developer in Nepal"), so the two pages answer
     * different searches. H1 and title are pinned in services/[slug]/page.tsx.
     * Prices are the published web packages (src/data/platform-pricing.ts);
     * the examples are the business-website case studies.
     */
    title: 'Business Website Development',
    shortName: 'Business Websites',
    // 2026-12-15: title, description and the "website or web developer"
    // section now target "web developer in Nepal" as well. The "What kind of
    // websites do you build?" section became the service cards in
    // src/components/common/WebsiteDeveloperSections.tsx.
    seoTitle: 'Website Developer & Web Developer in Nepal | Kathmandu',
    shortDescription:
      'Website developer and web developer in Nepal, based in Kathmandu: fast business websites and web apps on WordPress, React and Next.js. From NPR 40,000.',
    description:
      "I'm Dipendra Guragain, a website developer and web developer in Nepal, based in Kathmandu. I design and build business websites for service companies, consultancies, travel and hospitality brands and other businesses that need enquiries rather than an online store. Each site is built on the platform that fits how you will run it: WordPress when your team needs to edit pages and publish posts, or React and Next.js when the site has to be fast, custom or connected to other systems. Every build includes a mobile-first design, page speed work, an SEO-ready structure with schema, a WhatsApp button and enquiry forms that reach the right inbox, and GA4 tracking that shows which pages bring enquiries. Business websites start from NPR 40,000 for up to five pages, with the price fixed in writing before work starts. You work directly with the developer, in Kathmandu or remotely anywhere in Nepal.",
    body: [
      {
        heading: 'What does a website developer in Nepal do?',
        paragraphs: [
          'A website developer plans, designs and builds the site a business uses to win customers online. The work starts with what visitors need to find and do, turns that into a page structure and a design, then builds it so it loads quickly on a phone, reads clearly to Google and AI search, and sends every enquiry somewhere it will be answered.',
          'For businesses in Nepal that usually means a WhatsApp button next to the call to action, enquiry forms that reach the right inbox, Nepali and English content where customers need it, and pages that still load on a mobile connection outside the valley. After launch the developer hands over the access, the analytics and the know-how to keep the site current.',
        ],
      },
      {
        heading: 'Website developer or web developer in Nepal: is there a difference?',
        paragraphs: [
          'In Nepal the two titles are used for the same job, and most businesses searching for either want the same thing: someone who can plan, design and build a website that brings in customers. "Website developer" usually means building the sites businesses use to win enquiries; "web developer" is the wider term and also covers web applications such as booking systems, dashboards and portals.',
          'I work as both. Most projects are business websites on WordPress, React and Next.js, and some are web applications, such as the Resthru restaurant system with QR ordering, a kitchen display and billing. Whichever title you search for, ask to see live work of the kind you need.',
        ],
      },
      {
        heading: 'Are you a website developer in Kathmandu?',
        paragraphs: [
          'Yes. I am based in Kathmandu and build websites for businesses in the valley and across Nepal. Star Global Vision is a Kathmandu consultancy, Trip Zone is a travel company and POM\'s Penthouse is a serviced-apartment residence in Lakeside, Pokhara; each case study shows what was built and why.',
          'You work directly with the person designing and building your site, in person in Kathmandu or over WhatsApp, email and calls, with no account manager in between.',
        ],
      },
      {
        heading: 'How much does a website cost in Nepal?',
        paragraphs: [
          'A business website starts from NPR 40,000 for up to five pages with a responsive design, a contact form, basic SEO and launch. A custom React or Next.js website is NPR 70,000 for 10–15 pages with a custom design and a blog or CMS, NPR 130,000 for custom features such as user accounts, a database, integrations and payments, and NPR 200,000 or more for a full web application.',
          'On top of the build, a .com domain costs about NPR 1,800–2,400 a year (a .com.np domain is free for businesses registered in Nepal) and shared hosting about NPR 2,000–8,000 a year, both in your own name. Optional maintenance starts from NPR 8,000 a month. The price is fixed in writing before work starts.',
        ],
      },
      {
        heading: 'WordPress, React or Next.js: which is right for a business website?',
        paragraphs: [
          'Choose WordPress when someone on your team will add pages, update prices or publish posts without calling a developer. Choose React or Next.js when the site has to be as fast as possible, needs features a theme cannot offer, or connects to other systems such as bookings, payments or a database.',
          'The choice is about how the site will be run after launch, not which tool is fashionable. A site that is easy to edit and fast to load is worth more than an impressive build a business cannot maintain.',
        ],
      },
      {
        heading: 'How do you choose the best website developer in Nepal?',
        paragraphs: [
          'The best website developer in Nepal for your business is the one who can show live sites they built, and whose sites load quickly on a phone. Open their work on your own mobile before you talk about price.',
          'Then check four things: that the domain and hosting will be in your name, that the price is fixed in writing with a clear list of pages and features, that the site is built with SEO basics (titles, headings, schema, a sitemap) rather than adding them later, and that someone fixes problems after launch. If you want the best website developer in Kathmandu specifically, ask to meet in person and walk through a live project together.',
        ],
      },
      {
        heading: 'How do you hire a website developer in Nepal or Kathmandu?',
        paragraphs: [
          'To hire a website developer in Nepal, start with a short call about what the site has to do and who it is for. You then get a written scope, a timeline and a fixed quote. The build runs in stages, structure and layout, design, development, content, and testing on real devices, so you have something to react to at each step.',
          'If you want to hire a website developer in Kathmandu, we can meet in person; businesses elsewhere in Nepal work with me over WhatsApp and video calls. At launch you get the site, the accounts, analytics already recording and a support window for the fixes that only appear once real visitors arrive.',
        ],
      },
      {
        heading: 'Should you hire a freelance website developer or an agency in Nepal?',
        paragraphs: [
          'A freelance website developer in Nepal suits most small and medium businesses: you deal directly with the person building the site, the price usually carries no agency markup, and nothing is lost in handovers between a designer, a developer and an account manager.',
          'An agency makes sense when a project needs several specialists working at the same time, such as a large content team or ongoing campaigns across many channels. For a business website, one accountable developer is usually faster and cheaper.',
        ],
      },
    ],
    capabilities: [
      'Business Websites',
      'WordPress Development',
      'React & Next.js',
      'Responsive Design',
      'Technical SEO',
      'Speed Optimisation',
      'WhatsApp & Enquiry Forms',
      'GA4 Tracking',
    ],
    deliverables: [
      'Custom-designed, mobile-first business website',
      'WordPress or Next.js build matched to how you run the site',
      'SEO-ready structure, titles and schema',
      'Enquiry forms, WhatsApp button and GA4 tracking',
      'Speed work tested on a real phone',
      'Handover with access, guidance and a support window',
    ],
    timeline: '3–8 weeks',
    bestFor: 'A business in Nepal that needs a website that brings enquiries',
    fromNpr: 40000,
    icon: 'layers',
  },
  {
    slug: 'seo-services',
    title: 'SEO Services',
    seoTitle: 'Ecommerce SEO Expert in Nepal | SEO Services Kathmandu',
    shortDescription: 'Ecommerce SEO expert in Kathmandu, Nepal: product and category page SEO, technical SEO and search content that bring online stores organic sales.',
    description:
      "I am Dipendra Guragain, an ecommerce SEO expert in Nepal based in Kathmandu. I help online stores get more organic traffic and sales from Google and AI search by fixing what stops product and category pages from ranking. The work covers technical SEO (crawling, indexing, site speed on mobile, structured data), keyword research mapped to product, category and brand pages, on-page optimisation of titles, descriptions and product copy, internal linking, and content that answers what buyers actually search for, including Romanized Nepali terms. For Nano Store, an electronics retailer in Nepal, this approach grew the site to more than 15,000 organic visits a month and over 1,000 ranking keywords. I work on Shopify, WooCommerce and custom stores, check that analytics and conversion tracking are accurate, and report on traffic, rankings and orders every month. SEO services also cover non-ecommerce businesses that need the same technical foundations.",
    body: [
      {
        heading: 'What does an ecommerce SEO expert in Kathmandu do?',
        paragraphs: [
          'An ecommerce SEO expert makes an online store easy for Google and AI search engines to crawl, understand and rank, then matches each product and category page to the searches buyers actually make. In practice that means fixing technical problems, mapping keywords to the right pages, rewriting thin product and category copy, adding product, review and breadcrumb schema, and linking related pages so authority flows to the pages that sell.',
          'For stores in Nepal there are local details that matter: buyers search on mid-range Android phones, mix English with Romanized Nepali, and look for trust signals such as cash on delivery, eSewa and Khalti. Pages that handle those details rank and convert better than pages copied from global templates.',
        ],
      },
      {
        heading: 'How do you optimise product and category pages?',
        paragraphs: [
          'Category pages usually carry the biggest commercial searches, such as "DJI drones price in Nepal", so they get unique introductory copy, clean filters that do not create thousands of duplicate URLs, and internal links from related categories and guides. Product pages get unique descriptions, specifications search engines can read, Product and Offer schema with price and availability, and image alt text that describes the product.',
          'Duplicate manufacturer descriptions, out-of-stock pages that return errors, and variant URLs competing with each other are the most common problems I fix first, because they waste crawl budget and split ranking signals.',
        ],
      },
      {
        heading: 'What results has ecommerce SEO produced?',
        paragraphs: [
          'Nano Store, a Kathmandu electronics and camera retailer, now attracts more than 15,000 organic visits a month and ranks for over 1,000 keywords after product page optimisation, category and brand page work, technical fixes and search-focused content. The full case study shows what was changed and in what order.',
        ],
      },
      {
        heading: 'What does SEO actually involve?',
        paragraphs: [
          'Four things, in this order: make the site crawlable, make it fast, make each page about one thing, then build content around what people search for. The order matters because each step depends on the one before it.',
          'It is not a channel you bolt on at the end. When SEO is treated as something that happens to a finished website, most of the leverage is already gone, because the decisions that matter most (URL structure, page focus, how content is organised) were made during the build.',
        ],
      },
      {
        heading: 'Why does the technical work come first?',
        paragraphs: [
          'Because content on a site that cannot be crawled just adds to the pile. I have lost count of the times someone has asked for help ranking, and the real problem was eight existing pages a search engine could not read properly, not a shortage of new ones.',
          'The technical list is short and unglamorous. Can Google fetch the page. Does it render without JavaScript being executed. Is it fast on a mid-range Android phone, which is what most visitors in Nepal are using. Do two pages compete for the same query. None of that requires new content, and all of it caps what new content can achieve.',
        ],
      },
      {
        heading: 'How long before rankings move?',
        paragraphs: [
          'Technical fixes can show up within days if the page was previously blocked or broken. Content and authority work is measured in months, not weeks, and anyone promising otherwise is guessing.',
          'What I will commit to is a shorter list of things worth doing, ordered by impact, and a clear indication of whether each one worked. If a fix does not move anything within a reasonable window, that is information too, and it is better to know it early.',
        ],
      },
      {
        heading: 'Do you work with businesses outside Nepal?',
        paragraphs: [
          'Yes. I am based in Kathmandu and most of my client work has been for businesses in Nepal, but I work remotely and I am used to running projects over written updates rather than meetings.',
          'For local searches the geography matters a great deal, and it is worth being explicit: ranking in the map pack for a Nepali city needs a Google Business Profile and consistent business details, which is a different job from the on-page work.',
        ],
      },
    ],
    capabilities: seoCapabilities,
    deliverables: [
      'Technical audit, with the fixes sequenced by impact',
      'Keyword research and page-level targeting',
      'On-page work on the pages that already exist',
      'Content plan and briefs',
      'Internal linking',
      'Monthly reporting on rankings, traffic and enquiries',
    ],
    // Deliberately longer than the other services. The page's own copy says
    // "Technical fixes can show up within days … content and authority work is
    // measured in months, not weeks", and a shorter figure here would promise
    // something the page then contradicts.
    timeline: '3–6 months before rankings move',
    bestFor: 'A site with pages that exist but do not rank',
    fromNpr: 15000,
    icon: 'search',
  },
  {
    slug: 'shopify-seo-nepal',
    title: 'Shopify SEO Nepal',
    seoTitle: 'Shopify SEO Nepal | Ecommerce SEO Expert in Kathmandu',
    shortDescription:
      'Shopify SEO services in Nepal to improve product rankings, category visibility, and ecommerce traffic quality.',
    description:
      'I help Shopify stores in Nepal improve product and category visibility through structured SEO work built for ecommerce. Shopify is a strong platform for online stores, but many stores still lose rankings because the product titles, collection pages, site architecture, metadata, internal links, and mobile speed are not built around buyer intent. My Shopify SEO work focuses on the pages and signals that help searchers discover the right products and convert once they land. That means better search ranking, better storefront structure, and more revenue from the traffic the store already attracts.',
    body: [
      {
        heading: 'Why Shopify SEO is different from a regular website',
        paragraphs: [
          'Shopify stores usually have a large number of product and collection pages competing with each other. If those pages are thin, duplicated, or poorly structured, Google has a difficult time deciding which one should rank.',
          'The best Shopify SEO work starts with intent-based category pages, stronger product copy, better metadata, and cleaner internal linking so the store becomes easier to understand and easier to trust.',
        ],
      },
      {
        heading: 'What do I improve first on Shopify?',
        paragraphs: [
          'I usually start with technical SEO, site speed, crawlability, canonical setup, collection structure, and product-page quality. Then I work on category-level relevance, collection descriptions, and internal links that help Google understand why the page exists.',
          'This is especially important for Nepal ecommerce stores, where buyers often search with both English and Romanized Nepali terms. The content and page structure need to reflect both buyer intent and product context.',
        ],
      },
      {
        heading: 'How does Shopify SEO affect revenue?',
        paragraphs: [
          'More relevant product and collection rankings usually mean more qualified visits. When the store is structured correctly, shoppers arrive with clearer intent and the conversion funnel is more efficient. SEO is not just brand visibility; it is also a stronger path to sales and lower acquisition costs.',
          'I treat Shopify SEO as part of the revenue system, not a separate marketing task. That is how you get compounding results instead of isolated ranking gains.',
        ],
      },
    ],
    capabilities: seoCapabilities,
    deliverables: [
      'Shopify technical SEO audit',
      'Collection and product page optimisation',
      'Internal linking and content planning',
      'Metadata and schema improvements',
      'Tracking and organic traffic review',
    ],
    timeline: '3–6 months for stronger rankings; faster technical fixes possible',
    bestFor: 'A Shopify store in Nepal that wants better organic visibility and better product-page conversion',
    fromNpr: 25000,
    icon: 'search',
  },
  {
    slug: 'woocommerce-seo-nepal',
    title: 'WooCommerce SEO Nepal',
    seoTitle: 'WooCommerce SEO Nepal | SEO for Ecommerce Stores in Kathmandu',
    shortDescription:
      'WooCommerce SEO in Nepal for better product rankings, category visibility, and stronger ecommerce sales from search.',
    description:
      'I provide WooCommerce SEO services for ecommerce businesses in Kathmandu and across Nepal who want more visibility in search and a cleaner path from product discovery to checkout. WooCommerce can be a powerful platform, but many stores lose performance because catalog pages, product titles, category structure, metadata, and technical SEO settings are not aligned with how buyers search. My work focuses on making the store easier for Google to understand and easier for shoppers to trust, which leads to better ranking potential and stronger conversion performance.',
    body: [
      {
        heading: 'What usually blocks WooCommerce rankings?',
        paragraphs: [
          'Thin product descriptions, duplicate category content, poor internal structure, slow mobile performance, weak metadata, and unreadable filter pages are common issues. These problems reduce both search performance and conversion rate.',
          'For WooCommerce stores, the biggest opportunity is usually not just adding more content. It is making the pages that already exist more relevant, more specific, and easier for shoppers to trust.',
        ],
      },
      {
        heading: 'How do I improve WooCommerce SEO?',
        paragraphs: [
          'I audit the technical setup, product and category pages, metadata, internal links, crawl efficiency, and conversion path. Then I improve the most important pages first so the store starts ranking for real buying intent instead of broad, weak terms.',
          'This matters especially in ecommerce, where a product page that ranks for the right keyword but fails to convert is still a missed opportunity. SEO and conversion need to work together.',
        ],
      },
      {
        heading: 'Does WooCommerce SEO help the whole funnel?',
        paragraphs: [
          'Yes. Better ranking is only half the story. A stronger ecommerce funnel also improves product page clarity, mobile usability, shopper confidence, and the likelihood of repeat orders. The work should support both search visibility and purchase confidence.',
          'That is the balance I aim for when working with WooCommerce stores in Nepal.',
        ],
      },
    ],
    capabilities: seoCapabilities,
    deliverables: [
      'WooCommerce technical SEO audit',
      'Product and category SEO improvements',
      'Metadata and category content structure',
      'Internal linking strategy for search and discovery',
      'Conversion-aware SEO improvements for product landing pages',
    ],
    timeline: '3–6 months for sustainable growth; technical fixes can appear faster',
    bestFor: 'A WooCommerce store in Nepal that needs stronger organic visibility and more sales from search traffic',
    fromNpr: 25000,
    icon: 'search',
  },
  {
    slug: 'ai-search',
    title: 'AI Search Optimization',
    seoTitle: 'AI SEO Expert in Nepal | AI Search & Local SEO Services',
    shortDescription:
      'AI search visibility: getting mentioned or cited by AI Overviews, ChatGPT and Perplexity.',
    description:
      "I work on AI search visibility: whether AI Overviews, ChatGPT, Perplexity and Copilot mention or cite a business when someone asks about its services. Google's own guidance is blunt about this and worth repeating, because a lot of agencies are selling it as a new discipline: optimising for generative AI search is still SEO, and the labels in circulation — AEO (Answer Engine Optimization), GEO (Generative Engine Optimization), AIO (AI Overviews Optimization), LLMO (Large Language Model Optimization) and LMO — describe overlapping work rather than separate channels. Google also states directly that llms.txt and similar files neither help nor hurt its rankings. What does move it is less exotic. Ranking classically comes first, because most AI citations are pulled from pages that already rank in the top ten. Then original data worth quoting, self-contained answers, dated and attributed content, and a brand that exists outside your own website.",
    body: [
      {
        heading: 'What is AI search optimization?',
        paragraphs: [
          'It is SEO applied to surfaces that answer questions instead of listing links. When someone asks an AI assistant which SEO specialist to hire in Kathmandu, the assistant assembles an answer from sources it already trusts, and the question is whether your business is one of them.',
          'The acronyms you will see quoted at you mostly describe the same work. Answer Engine Optimization and Generative Engine Optimization are the two with real usage; AI Overviews Optimization, Large Language Model Optimization and LMO are later additions describing pieces of the same problem. Treating each as its own service to buy is how a business ends up paying five times for one job.',
        ],
      },
      {
        heading: 'How do AI systems decide what to cite?',
        paragraphs: [
          'Two mechanisms, and they behave differently. Google AI Overviews leans heavily on classic ranking: the large majority of pages it cites are already in the top ten results, so the traditional work feeds it directly.',
          'ChatGPT and Perplexity draw on a wider pool and weight things differently. Both lean on sources that exist off your own site, and studies of AI citations consistently find brand mentions correlate with visibility far more strongly than backlinks do. Presence on Wikipedia, Reddit, YouTube and LinkedIn matters more here than another directory listing.',
        ],
      },
      {
        heading: 'What actually moves AI visibility?',
        paragraphs: [
          'Four things, roughly in order of leverage. Rank well in normal search, because most AI citations come from pages that already do. Write passages that survive being quoted out of context, since a claim that only makes sense beside the paragraph above it will not be extracted. Put a date and a name on your content, because recency and authorship both correlate with citation. And exist elsewhere, which for a person or a small business means the unglamorous work of profiles, answers and mentions.',
          'I have already made the technical side of this site ready: AI crawlers are allowed explicitly in robots.txt, the structured data describes the person and the business, and every page carries a byline.',
        ],
      },
      {
        heading: 'What I will not promise',
        paragraphs: [
          'I will not promise a citation. Nobody controls what an AI assistant says, the systems change monthly, and any agency quoting a guaranteed share of AI answers is describing something they cannot deliver.',
          'What I can do is make the site legible and quotable to systems that read it, fix the technical things that stop it being read at all, and tell you honestly which of the changes were worth the money. If a tactic has no evidence behind it, I would rather say so than bill for it.',
        ],
      },
    ],
    capabilities: aiSearchCapabilities,
    deliverables: [
      'AI crawler access review',
      'Citable passage structure across key pages',
      'Entity and brand signal work',
      'Structured data review',
      'Monitoring of what AI systems currently say about you',
    ],
    timeline: '2–4 months',
    bestFor: 'A business whose buyers already ask AI assistants',
    fromNpr: 20000,
    icon: 'sparkles',
  },
  {
    slug: 'meta-ads',
    title: 'Meta Ads Management',
    seoTitle: 'Meta Ads Expert in Nepal | Facebook Ads Expert Kathmandu',
    shortDescription:
      'Meta Ads expert in Kathmandu, Nepal: Facebook and Instagram ad campaigns for leads, WhatsApp chats and online sales, with Pixel and Conversions API tracking.',
    description:
      "I am Dipendra Guragain, a Meta Ads expert in Nepal based in Kathmandu. I plan, build and manage Facebook and Instagram ad campaigns for businesses and online stores that want leads, WhatsApp and Messenger enquiries, or online sales, not just likes and reach. The work runs in a deliberate order: conversion tracking first, with the Meta Pixel and Conversions API set up and checked so purchases and leads are counted once and correctly; then audience structure suited to the smaller audiences in Nepal; then creative testing in disciplined batches of images, videos and Reels. Campaigns include lead forms, click-to-WhatsApp ads, catalogue and Advantage+ shopping campaigns for ecommerce, and retargeting of people who visited or engaged. You work directly with the person running the account, and every month you get a report on cost per lead or purchase and return on ad spend. Ad spend is paid directly to Meta.",
    body: [
      {
        heading: 'What does a Meta Ads expert in Nepal do?',
        paragraphs: [
          'A Meta Ads expert sets up and manages paid campaigns on Facebook, Instagram, Messenger and WhatsApp so a business reaches the right people and turns that attention into leads or sales. That covers campaign objectives, audiences, ad creative and copy, budgets, Pixel and Conversions API tracking, landing pages or lead forms, and the weekly optimisation that keeps cost per result falling.',
          'In Nepal, much of the buying journey happens in chat. Click-to-WhatsApp and Messenger campaigns, fast replies and tracking which chats become orders matter as much as the ad itself, so I set those up as part of the campaign rather than leaving them to chance.',
        ],
      },
      {
        heading: 'Do you run Facebook and Instagram ads for online stores?',
        paragraphs: [
          'Yes. For ecommerce I connect the product catalogue from Shopify or WooCommerce, set up purchase tracking with the Pixel and Conversions API, and run Advantage+ shopping, catalogue retargeting and prospecting campaigns. Cash on delivery orders are tracked so the reported return on ad spend reflects real, confirmed sales as closely as the store data allows.',
        ],
      },
      {
        heading: 'What does Meta Ads management actually cover?',
        paragraphs: [
          'The account structure, the audiences, the creative pipeline and the measurement. Those four things produce the result; the daily bidding tweaks that agencies like to describe are mostly noise at small budgets.',
          'Audience structure means deciding who sees what and making sure the account does not compete with itself. In Nepal the audiences are smaller than in larger markets, which changes the strategy: fewer, broader buckets usually beat a long list of narrow interests, because narrow audiences exhaust quickly and start showing the same people the same ad.',
        ],
      },
      {
        heading: 'Why fix tracking before spending more?',
        paragraphs: [
          'Because a wrong number is worse than no number. If your reported cost per purchase is half the real one, you will scale the campaign that is losing money and pause the one that works.',
          'The failure modes are dull and common. The purchase event fires on page load as well as on completion. It fires on desktop but not on mobile, which is most of the traffic here. It fires from the test pixel for months because nobody removed it. I check all of this before touching the budget.',
        ],
      },
      {
        heading: 'How is creative testing structured?',
        paragraphs: [
          'One variable at a time, enough spend to mean something, and enough patience not to call it early. Testing four concepts and twelve headlines at once tells you nothing about which change made the difference.',
          'For most small budgets, the creative is the main lever. Audience targeting has been progressively automated by Meta, so the ad itself, and the product page it lands on, do most of the work.',
        ],
      },
    ],
    capabilities: metaAdsCapabilities,
    deliverables: [
      'Audience and campaign structure',
      'Creative testing in controlled batches',
      'Meta Pixel and event setup, verified against a test conversion',
      'Retargeting for people who already engaged',
      'Monthly reporting on cost per result',
    ],
    timeline: 'Setup in 1–2 weeks',
    bestFor: 'A store or lead-generation business already on Instagram and Facebook',
    fromNpr: 15000,
    icon: 'target',
  },
  {
    slug: 'google-ads',
    title: 'Google Ads Management',
    seoTitle: 'Google Ads Expert in Nepal | Ads Management Kathmandu',
    shortDescription: 'Google Ads expert in Kathmandu, Nepal: Search, Shopping, Performance Max, YouTube and remarketing campaigns measured on enquiries and sales, not clicks.',
    description:
      "I am Dipendra Guragain, a Google Ads expert in Nepal based in Kathmandu. I plan, build and manage Google Ads campaigns for businesses and online stores that want enquiries and sales from people who are already searching for what they sell. The work covers Search, Shopping and Performance Max for ecommerce, YouTube and Display, and remarketing, with conversion tracking set up and verified in Google Ads and GA4 before any optimisation starts. Accounts are kept tight: keywords matched to what each landing page delivers, maintained negative keyword lists, ad copy tested against real search terms, and budgets moved towards the campaigns that produce enquiries or purchases. For businesses in Nepal, campaigns also cover Romanized Nepali searches that English-only accounts miss. You get one person who sets up, manages and reports on the account, and a monthly report on cost per enquiry or sale and return on ad spend. Ad spend is paid directly to Google.",
    body: [
      {
        heading: 'What does a Google Ads expert in Kathmandu do?',
        paragraphs: [
          'A Google Ads expert sets up and manages the campaigns that put a business in front of people searching on Google and YouTube, and makes sure each click has the best chance of becoming an enquiry or a sale. That means keyword research, account structure, ad copy, bidding strategy, landing page recommendations, conversion tracking and regular optimisation based on real search terms rather than guesses.',
          'For a business in Kathmandu or anywhere in Nepal, the job also includes local details: targeting the right cities and radius, writing ads that mention cash on delivery, eSewa or Khalti where relevant, sending calls and WhatsApp clicks to the right place, and tracking them as conversions.',
        ],
      },
      {
        heading: 'Do you run Google Shopping and Performance Max for online stores?',
        paragraphs: [
          'Yes. For ecommerce stores I connect the product catalogue to Google Merchant Center, fix feed errors and disapprovals, and run Shopping or Performance Max campaigns split by margin and best sellers so budget goes to the products that make money. Search campaigns then cover brand and high-intent product queries.',
        ],
      },
      {
        heading: 'What does Google Ads management do differently?',
        paragraphs: [
          'Mostly, they delete things. The first pass on an inherited account is usually removing keywords that were never going to convert, pausing ad groups with no impressions, and rebuilding the negative keyword list.',
          'The second difference is matching the ad to the page. Sending a search for one specific product to a category page is one of the most common and most expensive mistakes in ecommerce, and it is invisible in the ads dashboard because the click did happen. It just did not become anything.',
        ],
      },
      {
        heading: 'Where does the budget usually leak?',
        paragraphs: [
          'Broad match keywords with no negatives, which is Google happily spending on searches you cannot serve. Display placements bundled into a Search campaign. And conversion actions counted twice, which makes a bad campaign look efficient.',
          'In Nepal there is a specific one worth knowing: a lot of search volume is in romanised Nepali rather than English, and campaigns targeting only English miss buyers who are searching for exactly what you sell.',
        ],
      },
      {
        heading: 'Which campaign types are worth running?',
        paragraphs: [
          'Search first, always, because it captures existing demand and it is the only place where the person has already told you what they want. Remarketing second, because it is cheap and the audience is qualified by definition.',
          'Display and YouTube depend on the business. They are awareness tools, and awareness is hard to attribute and easy to overspend on. I will run them when there is a reason to, not because the account looks fuller with them in it.',
        ],
      },
    ],
    capabilities: googleAdsCapabilities,
    deliverables: [
      'Account structure and keyword strategy',
      'Ad copy writing and testing',
      'Negative keyword maintenance',
      'Conversion tracking setup and verification',
      'Landing page recommendations',
    ],
    timeline: 'Setup in 1–2 weeks',
    bestFor: 'A business whose customers are already searching for it',
    fromNpr: 15000,
    icon: 'chart',
  },
  {
    slug: 'ecommerce-growth',
    title: 'Ecommerce Growth Services',
    /**
     * This page is the single canonical target for the whole Nepal/Kathmandu
     * ecommerce growth, expert and specialist search cluster — including the
     * e-commerce and "e commerce" spelling variants.
     *
     * Three near-duplicate pages used to split this same cluster:
     * `ecommerce-growth-expert-nepal`, `ecommerce-growth-specialist-kathmandu`
     * and `ecommerce-growth-specialist-nepal` (all unpublished, all 301'd here
     * via the `redirects` table — see `scripts/consolidate-ecommerce-growth.ts`).
     * Multiple pages on one site competing for the same exact-match query is
     * cannibalization: Google has to pick one of your own pages to rank and
     * often ranks neither well. Consolidating the link equity and content onto
     * one page is the fix, not writing a fourth page to compete with the other
     * three.
     *
     * `title` stays the short, card-friendly name — it is what the `/services`
     * grid and the homepage Services band render as the card heading, and it
     * should read like its siblings ("SEO Services", "Digital Marketing
     * Services"), not like a meta title. The keyword-bearing phrase lives in
     * `seoTitle` (the `<title>` tag) and in the `isEcommerceGrowth` override in
     * `services/[slug]/page.tsx`, which sets this page's own `<h1>` to
     * "Ecommerce Growth Expert in Nepal" without touching the shared `title`
     * field every card reads from — the exact split `digital-marketing`
     * already uses (`DM_H1` vs. this service's own "Digital Marketing
     * Services" card title).
     */
    seoTitle: 'Ecommerce Growth Expert in Nepal | Specialist in Kathmandu',
    shortDescription:
      'Storefront, e-commerce SEO, product pages, ads and analytics for online stores in Nepal, run as one funnel instead of four separate projects.',
    description:
      'I am an ecommerce growth expert based in Kathmandu, helping online stores across Nepal improve traffic quality, conversion rate, and revenue through one connected growth system. In practice the work connects storefront performance, e-commerce SEO, paid acquisition, analytics, and conversion optimization so the store keeps converting instead of leaking customers at different points. Most e commerce problems look like separate issues until you follow the funnel end to end. Traffic falls, ad cost rises, or checkout drops, and the real cause is usually a weak page, unclear product intent, poor mobile UX, or bad tracking that keeps the business guessing. I fix the leak first and then choose the channel changes that actually improve the result.',
    body: [
      {
        heading: 'Ecommerce expert, ecommerce specialist, or ecommerce growth expert — what\'s the difference?',
        paragraphs: [
          'In practice, not much — they describe the same work from different angles, and people search for all of them (plus "e-commerce" and "e commerce" spelled as two words) when they mean the same thing: someone who connects an online store\'s SEO, product pages, ads and analytics into one system instead of leaving a business to coordinate four suppliers.',
          'I use "ecommerce growth expert" to describe the full-funnel version of the job, and "ecommerce specialist in Nepal, Kathmandu" for the same work with the location made explicit. Whichever term you search, you land on this one page rather than three thin variations of it.',
        ],
      },
      {
        heading: 'Why do ecommerce growth problems look like several different issues?',
        paragraphs: [
          'Because each team sees a different symptom. SEO notices a slow product page that cannot rank well. Ads sees a high cost per purchase. The store owner sees fewer completed sales. They are all describing the same leak, but from different parts of the funnel.',
          'That is exactly why growth stalls. The problem is not a single channel failure; it is the missing connection between traffic, page experience, product intent and conversion tracking. I diagnose that entire path before recommending a paid campaign or new content.',
        ],
      },
      {
        heading: 'How does e-commerce SEO differ from a normal website?',
        paragraphs: [
          'A normal website may have a handful of important pages. An ecommerce store has category pages, product pages, collection filters, tags, variants and transactional landing pages, all of which compete for the same search intent. If those pages do not match user search intent, the store cannot scale sustainably.',
          'The biggest issues are usually repetitive product descriptions, thin category pages, poor internal linking, weak mobile performance, inconsistent product page metadata and conversion paths that fail on mobile. In Nepal, one extra challenge is that buyers often search using both English and Romanized Nepali terms, so the page has to serve both search styles naturally without keyword stuffing.',
        ],
      },
      {
        heading: 'What does an ecommerce growth specialist actually work on?',
        paragraphs: [
          'I look at the full funnel: store speed, product page structure, category intent, search visibility, landing-page messaging, and analytics quality. If conversion tracking is wrong, the business is making decisions from poor data and spending money in the wrong place.',
          'I fix the weak points that actually block growth first, then align SEO, paid media, CRO and merchandising so they reinforce each other instead of working against each other. That is how ecommerce growth becomes repeatable rather than dependent on guesswork.',
        ],
      },
      {
        heading: 'Do you work on Shopify, WooCommerce and custom stores?',
        paragraphs: [
          'Yes. The platform influences the implementation, but not the strategy. The core growth problems are similar across Shopify, WooCommerce and custom storefronts: product intent, load speed, mobile checkout friction, page structure and trust signals.',
          'I work on the areas that matter most for revenue, whether that means storefront changes, category architecture, product copy, tracking setup, or paid campaign alignment. I will explain what can be fixed quickly and what needs a deeper build before we commit.',
        ],
      },
    ],
    capabilities: ecommerceCapabilities,
    deliverables: [
      'Storefront and product page optimization',
      'Category structure built for search and conversion',
      'Checkout and mobile funnel improvements',
      'SEO + paid acquisition aligned as one growth system',
      'Analytics and conversion tracking verified against real customer behavior',
    ],
    timeline: '4–10 weeks for a build, ongoing after',
    bestFor: 'An online store losing people before checkout',
    // Monthly, after the audit (2026-12-14). The NPR 60,000 here was the
    // one-off store build price, which belongs to web-development.
    fromNpr: 12000,
    icon: 'shopping-bag',
  },
  {
    slug: 'ecommerce-marketing',
    /**
     * Targets the "ecommerce marketing expert/specialist/services/agency in
     * Nepal/Kathmandu" cluster. Kept distinct from `ecommerce-growth` (the
     * full-funnel / store-side page) by owning the acquisition and retention
     * half: ads, social, WhatsApp, influencer and launch campaigns.
     * The two pages link to each other rather than competing for one query.
     * H1 is overridden in `services/[slug]/page.tsx` (ECOMMERCE_MARKETING_H1).
     */
    title: 'Ecommerce Marketing Services',
    seoTitle: 'Ecommerce Marketing Expert in Nepal | Kathmandu Specialist',
    shortDescription:
      'Ecommerce marketing expert in Nepal: Meta and Google Ads, social media and WhatsApp campaigns that bring online stores in Kathmandu profitable orders.',
    description:
      'I am Dipendra Guragain, an ecommerce marketing expert in Nepal based in Kathmandu. As an e-commerce marketing expert, I help online stores get more profitable orders by planning and running the marketing that brings buyers to the store and brings them back: Meta and Instagram ads, Google Shopping and Search ads, TikTok and social content, WhatsApp marketing, influencer and launch campaigns, and festive sales such as Dashain, Tihar and New Year. Every campaign is tied to conversion tracking, so the result is measured in orders, cost per purchase and return on ad spend rather than likes or reach. Ecommerce marketing in Nepal has its own realities, including cash on delivery, eSewa and Khalti payments, WhatsApp-first buyers and Romanized Nepali search terms, and the campaigns are built around them. One person owns the strategy, the ads and the reporting, from the first audit to the monthly review.',
    body: [
      {
        heading: 'What does an ecommerce marketing expert in Nepal do?',
        paragraphs: [
          'An ecommerce marketing expert plans and runs the channels that bring buyers to an online store and turn first orders into repeat customers. In practice that means choosing which channels deserve the budget, building the ads and offers, setting up the tracking that proves which ones sell, and improving the numbers month after month.',
          'For stores in Kathmandu and across Nepal, the work usually combines Meta and Instagram ads for discovery, Google Search and Shopping ads for buyers who already know what they want, WhatsApp for the conversation that closes the sale, and retargeting ads and WhatsApp follow-ups to bring customers back for a second purchase.',
        ],
      },
      {
        heading: 'Are you an e-commerce marketing expert in Kathmandu?',
        paragraphs: [
          'Yes. I am based in Kathmandu and work with online stores in the valley and across Nepal, from fashion, electronics and beauty to home and grocery brands. You deal directly with the person planning the campaigns, not an account manager, and can meet in Kathmandu or work remotely over WhatsApp and video calls.',
          'Selling in the valley is different from selling nationwide. Ads can target Kathmandu, Lalitpur and Bhaktapur separately from the rest of Nepal, so the delivery time and delivery charge in the ad match what the buyer will actually get. Results are then compared by area, because an order that costs more to win in Kathmandu can still be the better one if fewer cash on delivery parcels come back.',
        ],
      },
      {
        heading: 'Which ecommerce marketing services do you offer?',
        paragraphs: [
          'Paid social on Facebook, Instagram and TikTok; Google Search, Shopping and Performance Max campaigns; WhatsApp Business marketing and automation, including abandoned cart and repeat-order follow-ups; influencer and creator campaigns; product launch and festive sale campaigns; and the analytics, pixel and Conversions API setup that makes all of it measurable.',
          'Search visibility for product and category pages is handled through my SEO services, and storefront fixes through ecommerce growth work, so a campaign is never sending paid traffic to a page that cannot convert it.',
        ],
      },
      {
        heading: 'How is ecommerce marketing different from general digital marketing?',
        paragraphs: [
          'General digital marketing is usually judged on leads, reach or brand awareness. Ecommerce marketing is judged on orders, average order value, cost per purchase, return on ad spend and repeat purchase rate. That changes what gets built: product catalogues connected to ads, dynamic retargeting, offer testing, and tracking that follows a buyer all the way to a confirmed, delivered order.',
          'In Nepal, a confirmed order is not always a paid one. Cash on delivery returns and unreachable customers are real costs, so I report on delivered revenue wherever the store data allows it, not just checkout clicks.',
        ],
      },
      {
        heading: 'How quickly can ecommerce marketing show results?',
        paragraphs: [
          'Paid campaigns can start producing orders within the first one to two weeks once tracking and creatives are live, but the first month is mostly learning which products, audiences and offers are profitable. Retargeting and WhatsApp follow-ups to past visitors and buyers usually pay back within the first month because they work on customers you already have.',
          'Organic results from SEO and content take longer, typically three to six months. Anyone promising guaranteed first-page Google rankings or a fixed ROAS before seeing your store is guessing.',
        ],
      },
      {
        heading: 'Do you work with Shopify, WooCommerce and Daraz sellers?',
        paragraphs: [
          'Yes. I connect Shopify and WooCommerce catalogues to Meta and Google, set up the pixel and server-side events, and build campaigns around the products with the best margins. Brands that also sell on Daraz or through social pages can use the same campaigns to grow their own store, so they depend less on marketplace fees and algorithm changes.',
        ],
      },
      // 2026-12-09: "best" and "hire" ecommerce marketing expert in Nepal /
      // Kathmandu, answered as a buyer's checklist and the actual hiring
      // steps rather than a claim to be the best.
      {
        heading: 'How do you choose the best ecommerce marketing expert in Nepal?',
        paragraphs: [
          'The best ecommerce marketing expert in Nepal for your store is the one who can show results on stores like yours and explain how they were measured. Ask for real campaigns with numbers you can check, not screenshots of reach or likes.',
          'Then check four things: whether tracking (Meta Pixel, Conversions API and GA4) is set up before any money is spent; whether results are reported in orders, cost per purchase and return on ad spend, including cash on delivery returns; whether they understand eSewa, Khalti and WhatsApp-first buyers; and whether they refuse to guarantee a fixed return on ad spend.',
          'If you are looking for the best ecommerce marketing expert in Kathmandu specifically, ask to meet in person and to see the reports for a store they work on now. The same checks apply anywhere in Nepal.',
        ],
      },
      {
        heading: 'How do you hire an ecommerce marketing expert in Nepal or Kathmandu?',
        paragraphs: [
          'To hire an ecommerce marketing expert in Nepal, start with a short call about your store, products, margins and current ads. I then audit your tracking and past campaigns and send a written scope with the channels, the monthly fee and what the monthly report will show.',
          'Setup takes one to two weeks for tracking, catalogue feeds and the first campaigns, then the work runs monthly with no long lock-in. If you want to hire an ecommerce marketing expert in Kathmandu, we can meet in person; stores elsewhere in Nepal work with me over WhatsApp and video calls.',
        ],
      },
      // 2026-12-09: a topic only this page covers. The page shared "ecommerce
      // expert in Nepal" with the homepage and ecommerce-growth and had no
      // impressions for any "ecommerce marketing" search; festive campaigns
      // are acquisition work, the half of the funnel this page owns.
      {
        heading: 'How do you plan Dashain, Tihar and New Year campaigns for an online store?',
        paragraphs: [
          'Festive season is the busiest time of year for many online stores in Nepal, and also when Facebook and Instagram ad costs rise because more brands compete for the same buyers. Stores that start planning in the final week pay the highest prices for the least-prepared campaigns.',
          'The plan starts several weeks before the festival: confirm the offers and the stock behind them, build audiences from past buyers and site visitors, prepare the ad creatives and product feeds, and set up WhatsApp broadcast lists for customers who have ordered before. Delivery cut-off dates go on the ads and product pages so buyers know what will arrive in time.',
          'During the festival, budget moves daily toward the products and audiences that are producing delivered orders, not just clicks. Afterwards, past buyers get a follow-up offer by WhatsApp and retargeting ads, because the second order is where festive customers become regular ones.',
        ],
      },
      {
        heading: 'How much does an ecommerce marketing expert in Nepal charge?',
        paragraphs: [
          'Ecommerce marketing starts from NPR 15,000 per month for management of one to two channels, plus the ad budget, which is paid directly to Meta or Google. Setup work such as tracking and catalogue feeds is quoted once at the start. Every engagement has a written scope, a monthly report and no long lock-in.',
        ],
      },
    ],
    capabilities: [
      'Meta & Instagram Ads',
      'Google Shopping Ads',
      'WhatsApp Marketing',
      'TikTok Ads',
      'Influencer Campaigns',
      'Festive Sale Campaigns',
      'Retargeting',
      'Conversion Tracking',
    ],
    deliverables: [
      'Ecommerce marketing audit and channel plan',
      'Meta, Instagram and Google Shopping campaigns',
      'WhatsApp marketing and retargeting for repeat orders',
      'Pixel, Conversions API and GA4 purchase tracking',
      'Monthly report on orders, ROAS and cost per purchase',
    ],
    timeline: 'Setup in 1–2 weeks, then monthly',
    bestFor: 'An online store in Nepal that needs more profitable orders',
    fromNpr: 15000,
    icon: 'chart',
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing Services',
    shortDescription:
      'Digital marketing specialist in Nepal: one strategy across content, SEO, paid media and conversion, instead of four separate suppliers.',
    /**
     * The page's opening paragraph, rewritten as a direct answer (48 words).
     *
     * Third-person, front-loaded, and naming the person, the role, the place
     * and the channels in the first sentence — the shape an answer engine
     * lifts verbatim. `shortDescription` still holds the older card summary
     * because that string also renders on `/services`, which is out of scope
     * for this retarget; the visible side note under this page's H1 is
     * overridden in `services/[slug]/page.tsx` instead.
     */
    description:
      'Dipendra Guragain is a digital marketing expert in Kathmandu, Nepal, who helps businesses get more enquiries and sales from Google search, Google Ads, Meta Ads, content and conversion optimisation. Instead of hiring four separate suppliers, you get one strategy, one tracking setup and one monthly report. Services start with a 2-3 week audit.',
    body: [
      {
        heading: 'Why hire a digital marketing expert in Nepal?',
        paragraphs: [
          'You hire a digital marketing expert in Nepal to make SEO, Google Ads, Meta Ads, content and your website work as one plan aimed at enquiries and sales. That is a different job from running four channels well in isolation. When search, ads and content are optimised separately by different people against different targets, the business can hit every one of those targets and still not grow, because none of them was measuring the thing that mattered.',
          'What makes it work is agreeing in advance what each channel is supposed to return, and on what timeline. Without that, nothing ever gets cut, because every channel can produce an anecdote about the time it worked. A digital marketing expert in Nepal is hired to make that decision on the numbers rather than defend every channel forever.',
        ],
      },
      {
        heading: 'What a digital marketing expert in Kathmandu actually does',
        paragraphs: [
          'A digital marketing expert in Kathmandu owns the plan and the numbers behind it: which channel gets the next rupee, what each one is expected to return, and what gets cut when it does not deliver.',
          'In practice that means SEO and content that earn search traffic, Google and Meta Ads watched against cost per enquiry, landing-page conversion work, and one tracking setup underneath all of it — so the monthly report describes the same numbers everyone is looking at.',
          'I would rather run three things properly than six badly. Most marketing budgets I see are spread thin enough that no single channel has enough data or enough spend to work at all.',
        ],
      },
      {
        heading: 'Digital marketing services in Kathmandu and across Nepal',
        paragraphs: [
          'My digital marketing services in Kathmandu start with search, because for most small businesses in Nepal that is where the cheapest customers are. The demand already exists and someone is already looking, which makes it far cheaper than creating demand from scratch with advertising.',
          'Paid social comes next, once there is something worth sending people to. Advertising a page that does not convert is the most reliable way to conclude, wrongly, that advertising does not work.',
          'So the service covers SEO and content, Google Ads, Meta Ads, conversion work on the pages campaigns land on, and the analytics that decide what happens next — planned for businesses in Kathmandu and delivered across Nepal.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'Audit (2–3 weeks): a review of how you are found on Google today, what your ad accounts are actually spending against, how good the tracking is, and which pages people land on. You get what is working, what is wasting money and what is missing.',
          'Strategy (agreed within the same 2–3 weeks): one plan across search, ads, content and conversion, with what each channel is expected to return and what gets cut if it does not. Nothing moves until you agree to it.',
          'Launch: campaigns, content and tracking go live in the order the plan calls for. Tracking is verified before spend starts — optimising on broken data is how budgets get wasted.',
          'Monthly review (ongoing): one report on one set of numbers — enquiries, sales and cost per result — and a decision on what to keep, what to change and what to stop.',
        ],
      },
      {
        heading: 'Results',
        paragraphs: [
          'Results here are reported as enquiries, sales and cost per result against the timeframe they took — never as impressions or clicks. Recent results:',
          'A camera and drone retailer — a Meta “Get more messages” campaign sending shoppers straight to WhatsApp: 143 messaging conversations started at NPR 5–7 each, in two days.',
          'My own website — SEO work: around 2,000 monthly visits from organic search within four months.',
        ],
      },
      {
        heading: 'Pricing',
        paragraphs: [
          'Digital marketing with me is NPR 15,000 per month: one figure covering the 2–3 week audit and strategy first, then the ongoing monthly work that follows. It is the same price for every part of the engagement.',
          'Ad budget is paid directly to Google and Meta, so media spend sits with the platforms and my fee sits with the work. What changes the scope is how competitive your market is and which channels you actually need — the audit settles that before anything is committed.',
        ],
      },
    ],
    capabilities: digitalMarketingCapabilities,
    deliverables: [
      'One plan across search, ads and content',
      'Channel budget allocation',
      'Conversion work on the pages those channels land on',
      'Analytics you can trust before anything is optimised',
      'A monthly review of what to keep and what to cut',
    ],
    timeline: 'Ongoing, reviewed monthly',
    bestFor: 'A business currently coordinating several suppliers',
    // One price, decided by the site owner: NPR 15,000/month covers the
    // audit, the strategy and the ongoing work. Mirrored in the database row
    // (which wins) and in the `/pricing` tier so the two cannot quote
    // different figures for the same service again.
    fromNpr: 15000,
    icon: 'megaphone',
  },
  {
    slug: 'shopify-woocommerce-wordpress',
    title: 'Shopify, WooCommerce & WordPress Development',
    seoTitle: 'Shopify, WooCommerce & WordPress Development in Nepal: Prices',
    shortDescription:
      'Shopify, WooCommerce and WordPress development in Nepal: online stores and business sites built to rank, load fast and convert.',
    description:
      "I offer Shopify, WooCommerce and WordPress development in Nepal, working from Kathmandu. The platform matters less than the fit: Shopify suits stores that want hosted reliability and quick launches, WooCommerce suits stores that need control over checkout, local payment gateways and custom behaviour, and WordPress suits business and content sites that need to be edited by the people who run them. I build on whichever one the business actually needs, set it up so Google can read it, and keep it fast on the mid-range phones most Nepali customers use. That covers theme work and custom development, product and collection structure, payment and delivery setup, speed, and the SEO foundations a store needs before any marketing starts. I will tell you plainly if a platform is the wrong choice for your plans.",
    body: [
      {
        heading: 'Which is better for a store in Nepal: Shopify, WooCommerce or WordPress?',
        paragraphs: [
          'It depends on how you sell and who will maintain the site. Shopify is the quicker route to a working store and removes most hosting and security work, but local payment and delivery options can need extra setup. WooCommerce, which runs on WordPress, gives more control over checkout and local gateways, in exchange for more upkeep.',
          'A plain WordPress site is usually the right call when you are not selling products online and need a service, company or content website that staff can edit without a developer.',
        ],
      },
      {
        heading: 'What does a Shopify or WooCommerce build include?',
        paragraphs: [
          'Store structure first: collections, product pages, variants and filters organised around how people search, not how the stock list is sorted. Then the theme and storefront, checkout, payment and delivery setup, and the tracking that tells you which orders came from where.',
          'Speed and search basics are part of the build rather than an add-on: image handling, clean URLs, metadata and structured data, so the store is not rebuilt later to fix them.',
        ],
      },
      {
        heading: 'Can you fix or redesign an existing site?',
        paragraphs: [
          'Yes. Many projects are not new builds but a slow theme, a plugin conflict, a broken checkout or a redesign that lost the search traffic the old site had. I audit what is there first and tell you whether it needs repair or replacement.',
        ],
      },
      {
        heading: 'What I will not promise',
        paragraphs: [
          'I will not promise sales or rankings from a build alone. A well-made store removes the obstacles to both, but traffic and conversion also depend on products, price and marketing. Where those need work, I will say so and, if you want, handle them under ecommerce SEO and ecommerce growth.',
        ],
      },
    ],
    capabilities: [
      'Shopify store setup and theme customisation',
      'WooCommerce store development',
      'WordPress business and content websites',
      'Payment, delivery and checkout setup',
      'Product and collection structure built for search',
      'Speed optimisation and mobile performance',
      'Migration and redesign without losing rankings',
      'Plugin, theme and bug fixes on existing sites',
    ],
    icon: 'shopping-bag',
  },
  {
    slug: 'cro-website-optimisation',
    title: 'CRO & Website Optimisation',
    seoTitle: 'CRO Expert in Nepal | Conversion Optimization Kathmandu',
    shortDescription:
      'Conversion rate optimization and website optimisation in Nepal: audits, speed fixes and tested changes that turn more visitors into customers.',
    description:
      "I work as a CRO expert in Nepal and Kathmandu, helping online stores and business websites turn more of their existing visitors into customers. Conversion rate optimization starts with finding where people leave and why: a slow page, a confusing product page, a checkout with too many steps, a form that does not work on a phone. I run a website audit, check page speed and mobile performance, review how visitors move through the site, then fix the problems in order of likely impact and measure what changed. It is usually cheaper to convert more of the traffic you already pay for than to buy more of it, which is why this work pairs well with SEO and advertising. I will not promise a specific lift, because it depends on the site, but I will show you what changed and what it did.",
    body: [
      {
        heading: 'What is conversion rate optimization?',
        paragraphs: [
          'It is the work of increasing the share of visitors who take the action you want: buy, enquire, book or message. It starts from evidence about where visitors stop, not from opinions about colours and buttons.',
        ],
      },
      {
        heading: 'What does a website audit cover?',
        paragraphs: [
          'Speed and Core Web Vitals on mobile, how product and landing pages read, the checkout or enquiry flow, tracking accuracy, and the technical issues that quietly cost traffic. You get a prioritised list: what to fix first, what to leave alone, and why.',
          'Tracking comes early. Conversion figures that count orders twice or miss them entirely make every later decision worse, so I verify them before optimising against them.',
        ],
      },
      {
        heading: 'How does website speed affect conversions?',
        paragraphs: [
          'A page that is slow on a mid-range phone loses visitors before they see the product. Speed optimisation means smaller images, less unused code and fewer blocking scripts, and it helps both conversion and search visibility.',
        ],
      },
      {
        heading: 'What I will not promise',
        paragraphs: [
          'I will not quote a conversion lift in advance. Changes are made one at a time where traffic allows, measured, and kept or reverted on the result. If a site has too little traffic to test properly, I will say so and focus on fixing the clear problems instead.',
        ],
      },
    ],
    capabilities: [
      'Website and conversion audit',
      'Core Web Vitals and speed optimisation',
      'Product page and landing page improvements',
      'Checkout and enquiry flow review',
      'Conversion tracking setup and verification',
      'A/B testing where traffic allows',
      'Mobile experience fixes',
      'Reporting on what changed and what it did',
    ],
    icon: 'chart',
  },
  {
    slug: 'local-seo',
    title: 'Local SEO Services',
    seoTitle: 'Local SEO Expert in Nepal | Google Maps SEO Kathmandu',
    shortDescription:
      'Local SEO in Nepal and Kathmandu: Google Business Profile, Google Maps visibility, local pages and reviews for businesses that serve a place.',
    description:
      "I am a local SEO expert in Nepal, working from Kathmandu. Local SEO is about being found when someone nearby searches for what you do: the map results, your Google Business Profile, and the local searches that decide whether a phone rings or a customer walks in. The work covers setting up and optimising the Google Business Profile, keeping your name, address and phone number consistent wherever they appear, building location and service pages that say what you do and where, and a steady process for collecting and answering reviews. It suits shops, clinics, restaurants, agencies and any business with a physical location or a defined service area. I do not buy fake reviews or fake listings, because those get profiles suspended, and I will not promise a map position, which no one can guarantee.",
    body: [
      {
        heading: 'What is local SEO?',
        paragraphs: [
          'It is search optimisation for businesses that serve a place. When someone searches for a service near them, Google shows a map and a short list of businesses before the ordinary results. Local SEO is the work of earning a place in that list.',
        ],
      },
      {
        heading: 'How do I appear on Google Maps?',
        paragraphs: [
          'Start with a verified, complete Google Business Profile: the right categories, accurate hours, services, photos and a clear description. Then make sure the same name, address and phone number appear consistently on your website and other listings, and that your site has pages that match what people search for locally.',
          'Reviews matter, so I set up a simple, honest way to ask real customers for them and to reply to every one.',
        ],
      },
      {
        heading: 'Is local SEO different from regular SEO?',
        paragraphs: [
          'The foundations overlap: a fast, clear, well-structured site. Local SEO adds proximity, your Business Profile, reviews and local relevance, which regular SEO does not address. A business that serves a place usually needs both.',
        ],
      },
      {
        heading: 'What I will not promise',
        paragraphs: [
          'I will not promise a number one map position or a fixed ranking date. I will not buy reviews or create fake listings, because they put your profile at risk. I will show you what changed in views, calls and direction requests.',
        ],
      },
    ],
    capabilities: [
      'Google Business Profile setup and optimisation',
      'Google Maps visibility',
      'Name, address and phone consistency',
      'Location and service pages',
      'Review collection and response process',
      'Local schema markup',
      'Local keyword research',
      'Monthly reporting on views, calls and directions',
    ],
    icon: 'target',
  },
];

/**
 * Numbers a list by position, so `index` always matches where the entry is
 * actually rendered.
 *
 * Exported because `src/lib/content.ts` reads services from the database and
 * has to apply the same rule — the table's `service_index` column is no longer
 * read, so a row stored as "07" while sorted third can no longer contradict the
 * card it renders as.
 */
export function numberServices(list: UnnumberedService[]): Service[] {
  return list.map((service, position) => ({
    ...service,
    index: String(position + 1).padStart(2, '0'),
  }));
}

export const services: Service[] = numberServices(serviceOrder);

export const engagementOptions: EngagementOption[] = [
  {
    title: 'Website Development',
    summary: 'A site that loads fast and is easy to hand over.',
    href: '/services/web-development',
  },
  {
    title: 'SEO',
    summary: 'Technical fixes and content that earn the right search traffic.',
    href: '/services/seo-services',
  },
  {
    title: 'AI Search',
    summary: 'Being legible to AI Overviews, ChatGPT and Perplexity.',
    href: '/services/ai-search',
  },
  {
    title: 'Meta & Google Ads',
    summary: 'Campaigns measured by conversions, not impressions.',
    href: '/services/meta-ads',
  },
  {
    title: 'Ecommerce Growth',
    summary: 'The whole funnel, from product page to repeat order.',
    href: '/services/ecommerce-growth',
  },
];

/**
 * `getServiceBySlug` used to live here — the static lookup every public page
 * fell back to when the database had nothing. It is gone with the fallback:
 * a slug the database does not hold has no page, and keeping a file-based
 * lookup around is how a second, divergent copy of the registry gets
 * re-wired in by accident. The seed script reads `services` above; that is
 * the file's only remaining job.
 */
