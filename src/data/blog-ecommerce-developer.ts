import type { BlogPost } from '@/types';

/**
 * Three articles for "ecommerce website developer in Nepal" (2026-12-05).
 * Each one answers a different search around that keyword (cost, features,
 * hiring) and links to /services/web-development with that anchor text.
 *
 * Every price comes from platform-pricing.ts and pricing.ts, the same figures
 * the service and technology pages publish. Domain and hosting ranges are the
 * Nepali market figures used on the service pages (checked December 2026).
 * The live copy is in the database: scripts/publish-ecommerce-developer-posts.ts
 * writes these entries there.
 */
export const ecommerceDeveloperPosts: BlogPost[] = [
  {
    slug: 'ecommerce-website-cost-nepal',
    title: 'How Much Does an Ecommerce Website Cost in Nepal? (Price Guide)',
    excerpt:
      'What an ecommerce website costs in Nepal: build prices for Shopify, WooCommerce and custom stores, yearly running costs, what changes the price, and how to avoid paying twice.',
    category: 'Ecommerce',
    date: '5 December 2026',
    readingTime: '5 min read',
    image: '/images/blog-shopify-woocommerce-custom-nepal.webp',
    tags: ['Ecommerce', 'Web Development', 'Pricing', 'Shopify', 'WooCommerce', 'Nepal'],
    content: [
      '**Short answer:** an ecommerce website in Nepal costs from NPR 60,000 for a basic Shopify or WooCommerce store with about 20 products, NPR 75,000 for around 50 products with collections, NPR 150,000 for a custom design, and NPR 250,000 or more for advanced stores with custom features, migration and integrations. On top of the build, plan for about NPR 4,000–10,500 a year for a domain and hosting, or a monthly Shopify plan instead of hosting.',
      'I am an [ecommerce website developer in Nepal](/services/web-development), based in Kathmandu, and price is the first thing almost every store owner asks about. This guide breaks the number down so you can see what you are paying for, compare quotes fairly and plan the costs that come after launch.',
      '## Ecommerce Website Prices in Nepal at a Glance',
      'These are my published packages. They apply to both Shopify and WooCommerce stores, and the final price is fixed in writing before work starts.',
      '- **Basic, NPR 60,000:** theme setup, 5 pages, about 20 products, mobile-friendly design, basic SEO, cash on delivery plus eSewa or Khalti, and delivery rates.',
      '- **Professional, NPR 75,000:** a customised theme, 10–15 pages, about 50 products, collections and analytics.',
      '- **Custom, NPR 150,000:** custom theme sections, advanced product pages, integrations and a design made for your brand.',
      '- **Advanced, NPR 250,000+:** custom development, automation, migration from another platform and integrations with other systems.',
      'A fully custom store built with Next.js sits in the same range as the custom and advanced packages, because every feature is built rather than configured.',
      '## What Changes the Price',
      'Four things decide most ecommerce quotes in Nepal:',
      '1. **Number of products and how they are organised.** Twenty products in one category is a small job. Five hundred products with sizes, colours and filters needs more setup, more testing and often a bulk import.',
      '2. **Payments.** Cash on delivery is simple. Connecting eSewa, Khalti and Fonepay directly, with the payment checked on the server, takes more work, and the work differs by platform. I explain how this works in the [eSewa and Khalti integration guide](/blog/esewa-khalti-payment-integration-guide).',
      '3. **Design.** An adjusted theme costs a fraction of a design made from scratch. A custom design is worth it for an established brand, rarely for a first store.',
      '4. **Moving from another platform.** Moving products, customers and old web addresses from Daraz listings, an old WooCommerce site or Instagram selling needs careful redirects so you do not lose the Google rankings you already have.',
      '## Running Costs After Launch',
      'The build is a one-off cost. These are the costs that keep the store online every year, paid to the provider in your own name:',
      '- **Domain name:** about NPR 1,800–2,400 a year for a .com, including VAT. A .com.np domain is free for businesses registered in Nepal.',
      '- **Hosting (WooCommerce):** about NPR 2,000–8,000 a year for shared hosting. A busy store with many products may need business or cloud hosting, about NPR 15,000–60,000 a year.',
      '- **Shopify plan (Shopify stores):** Shopify includes hosting, so instead you pay for a plan. Basic is US$39 a month, or US$29 a month paid yearly.',
      '- **SSL certificate:** free, and set up at launch.',
      '- **Payment fees:** eSewa, Khalti and Fonepay take a small fee on each payment, agreed in your merchant contract.',
      'Optional monthly services, if you want someone to look after the store: maintenance from NPR 8,000 a month and SEO from NPR 20,000 a month.',
      '## Shopify vs WooCommerce: Which Costs Less Over Time?',
      'Shopify has a lower build effort but a monthly plan in US dollars, plus paid apps for some features. WooCommerce has no platform fee, but you pay for hosting and someone has to keep plugins and WordPress updated. For a small store with a small team, Shopify is often simpler. For a store that needs eSewa, Khalti and Fonepay connected directly, or custom delivery rules, WooCommerce is usually cheaper over three years. I compare them in detail in [Shopify vs WooCommerce vs a custom store](/blog/shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal).',
      '## Why Cheap Ecommerce Websites Often Cost More',
      'You will find offers of an online store for NPR 15,000–25,000. They can work for a test, but check what is missing before you compare them with a proper build:',
      '- **No real payment check.** A store that trusts the page a customer returns to, instead of confirming with eSewa or Khalti, can mark unpaid orders as paid.',
      '- **The developer owns the domain or hosting.** If the account is not in your name, you do not fully own your store.',
      '- **No SEO structure.** Duplicate product pages, missing titles and no product schema make the store hard to find on Google, and fixing that later means rebuilding pages.',
      '- **No tracking.** Without GA4 and Meta Pixel tested with a real order, you cannot tell which ads or pages bring sales.',
      'Paying once for a store built properly is usually cheaper than paying for a cheap store and then paying again to fix it.',
      '## How to Get an Accurate Quote',
      'Send your developer four things: roughly how many products you have, which payment methods you want, where you deliver, and two or three stores you like. With that, a good ecommerce website developer can give you a fixed price instead of a range.',
      'If you want a fixed quote for your store, see my [ecommerce website developer in Nepal](/services/web-development) page or the full [pricing page](/pricing), or [send me your product list](/contact) and I will tell you which package fits.',
    ],
    faqs: [
      {
        question: 'How much does an ecommerce website cost in Nepal?',
        answer:
          'An ecommerce website in Nepal costs from NPR 60,000 for a basic Shopify or WooCommerce store, NPR 75,000 for about 50 products, NPR 150,000 for a custom design and NPR 250,000+ for advanced stores. A domain and hosting add about NPR 4,000–10,500 a year.',
      },
      {
        question: 'What are the yearly costs of an online store in Nepal?',
        answer:
          'A .com domain costs about NPR 1,800–2,400 a year and shared hosting about NPR 2,000–8,000 a year. Shopify stores pay a Shopify plan instead of hosting, from US$29 a month on yearly billing. SSL is free, and payment providers take a small fee per payment.',
      },
      {
        question: 'Is Shopify or WooCommerce cheaper in Nepal?',
        answer:
          'Shopify is simpler to run but has a monthly plan in US dollars and paid apps. WooCommerce has no platform fee but needs hosting and updates. For stores that need eSewa, Khalti and Fonepay connected directly, WooCommerce is often cheaper over time.',
      },
      {
        question: 'Why are some ecommerce websites in Nepal so cheap?',
        answer:
          'Very cheap stores often skip server-side payment checks, SEO structure and tracking, or keep the domain and hosting in the developer’s name. Check what is included before comparing prices.',
      },
    ],
  },
  {
    slug: 'ecommerce-website-features-checklist-nepal',
    title: 'Ecommerce Website Checklist for Nepal: 20 Features Your Online Store Needs',
    excerpt:
      'A practical checklist of the features an ecommerce website in Nepal needs before launch: payments, delivery, product pages, trust, speed, SEO and tracking. Use it to brief a developer or check your store.',
    category: 'Ecommerce',
    date: '5 December 2026',
    readingTime: '4 min read',
    image: '/images/blog-ecommerce-seo-checklist-nepal.webp',
    tags: ['Ecommerce', 'Web Development', 'Checklist', 'Nepal'],
    content: [
      '**Short answer:** an ecommerce website in Nepal needs cash on delivery plus eSewa, Khalti or Fonepay at checkout, delivery rates by area, fast product pages on a mobile phone, clear prices and return rules, a WhatsApp button, SEO-ready product and category pages, and GA4 and Meta Pixel tracking tested with a real order. The checklist below covers 20 features in six groups.',
      'I build online stores as an ecommerce website developer in Kathmandu, and I use this list before every launch. You can use it to brief a developer, compare quotes, or check a store you already have.',
      '## Payments',
      '1. **Cash on delivery.** Still the payment many Nepali buyers trust most, especially for a first order.',
      '2. **eSewa, Khalti or Fonepay.** At least one digital wallet, with the payment confirmed on the server before the order is marked as paid.',
      '3. **Payment logos on product pages.** Show eSewa, Khalti, Fonepay and COD before checkout, not only at the last step.',
      '4. **Pending payment handling.** If a customer pays but closes the tab, the order should still update automatically.',
      '## Delivery',
      '5. **Delivery rates by area.** Inside Kathmandu Valley and outside it usually cost differently. Show the rate before checkout.',
      '6. **Delivery time on the product page.** A short line such as "Delivered in 1–2 days inside the valley" answers the most common question.',
      '7. **Order updates.** A confirmation by SMS, email or WhatsApp after every order reduces calls asking "did my order go through?".',
      '## Product and Category Pages',
      '8. **Clear photos on a plain background,** with zoom on mobile.',
      '9. **Price, stock and variants visible at once.** Size and colour should not hide the price.',
      '10. **Unique product descriptions.** Copying the manufacturer text makes your page the same as every other shop, which hurts on Google.',
      '11. **Categories and filters that match how people search,** for example by brand, price or use.',
      '## Trust',
      '12. **Return and exchange policy** linked from every product page.',
      '13. **Real contact details:** phone number, address and a WhatsApp button that opens a chat with a pre-filled message.',
      '14. **Reviews or customer photos,** once you have them. Never fake ones.',
      '15. **Business details:** registered name and PAN in the footer help buyers trust a new store.',
      '## Speed and Mobile',
      '16. **Fast on a mid-range Android phone.** Most visitors shop on their phone, often on mobile data. Compressed images and a light theme matter more than animations.',
      '17. **A short checkout.** Ask only for what delivery needs: name, phone, address and area. Do not force account creation.',
      '## SEO and Tracking',
      '18. **SEO basics on every page:** a unique title and description, clean product URLs, product schema with price and availability, and a sitemap submitted to Google Search Console. My [ecommerce SEO checklist](/blog/ecommerce-seo-checklist-nepal) goes deeper.',
      '19. **GA4 and Meta Pixel,** with purchase events tested by placing a real order before launch, so ads and reports count sales correctly.',
      '20. **Google Business Profile** linked to the store, so people searching your brand or your area can find you.',
      '## How to Use This Checklist',
      'Send this list to every developer you are comparing and ask which items their price includes. A quote that skips payment checks, tracking or SEO is not cheaper; it just moves the cost to later. You can also see how the features map to platforms on the [Shopify](/technologies/shopify) and [WooCommerce](/technologies/woocommerce) pages.',
      'Every store I build is checked against this list before launch. If you want an ecommerce website developer in Nepal to build your store or check an existing one against this list, see [ecommerce website development](/services/web-development) or [get in touch](/contact).',
    ],
    faqs: [
      {
        question: 'What features does an ecommerce website in Nepal need?',
        answer:
          'Cash on delivery plus eSewa, Khalti or Fonepay, delivery rates by area, fast mobile product pages, clear prices and return rules, a WhatsApp button, SEO-ready product pages, and GA4 and Meta Pixel tracking tested with a real order.',
      },
      {
        question: 'Do online stores in Nepal need cash on delivery?',
        answer:
          'Yes, for most stores. Many buyers in Nepal still prefer cash on delivery, especially for a first order, so it is usually offered alongside eSewa, Khalti or Fonepay.',
      },
      {
        question: 'How do I check whether my online store is ready to launch?',
        answer:
          'Place a real test order on a phone with each payment method, check that the order and payment update correctly, confirm the purchase shows in GA4 and Meta, and make sure delivery rates, return policy and contact details are visible.',
      },
    ],
  },
  {
    slug: 'hire-ecommerce-website-developer-nepal',
    title: 'How to Hire an Ecommerce Website Developer in Nepal: 10 Questions to Ask',
    excerpt:
      'Ten questions to ask before you hire an ecommerce website developer in Nepal, what good answers sound like, the red flags to avoid, and what a fair written quote should include.',
    category: 'Web Development',
    date: '5 December 2026',
    readingTime: '4 min read',
    image: '/images/blog-ecommerce-developer-vs-agency-nepal.webp',
    tags: ['Web Development', 'Ecommerce', 'Hiring', 'Nepal'],
    content: [
      '**Short answer:** to hire a good ecommerce website developer in Nepal, ask to see live stores they built, how they connect and verify eSewa and Khalti payments, who will own the domain and hosting, what the fixed price includes, how SEO and tracking are set up, and what support you get after launch. Clear, specific answers to those questions matter more than a low price or a long feature list.',
      'I work as an ecommerce website developer in Kathmandu, so I am on the other side of these conversations every week. These are the questions I would ask if I were hiring someone to build my own store.',
      '## 10 Questions to Ask Before You Hire',
      '1. **Can I see three live stores you built, and what exactly did you do on each?** A portfolio screenshot is not enough. Open the stores on your phone, add something to the cart and see how fast it is.',
      '2. **How do you connect eSewa and Khalti, and how do you confirm a payment?** A good answer mentions checking the payment with the provider from the server, not just trusting the page the customer returns to.',
      '3. **Whose name will the domain, hosting and Shopify account be in?** The answer should be yours. If the developer owns them, you do not fully own your store.',
      '4. **What is the fixed price, and what is not included?** Ask for a written scope: pages, number of products, payment methods, delivery rules, and what counts as extra work.',
      '5. **Which platform do you recommend for me, and why?** A good developer explains the trade-off between Shopify, WooCommerce and a custom build for your situation instead of using the same platform for everyone.',
      '6. **How is SEO handled in the build?** Look for clean product URLs, unique titles and descriptions, product schema and a sitemap submitted to Google Search Console.',
      '7. **Will GA4 and Meta Pixel be set up and tested?** Ask whether they place a real test order to check that purchases are counted.',
      '8. **How long will it take, and what do you need from me?** A basic store usually takes two to four weeks once products, photos and content are ready. Delays usually come from missing content, so agree who prepares what.',
      '9. **What happens after launch?** Ask about the support window, how bugs are fixed, and whether monthly maintenance is available and at what price.',
      '10. **Who will I talk to during the project?** With a freelancer it should be the person building the store. With an agency, ask whether the developer joins calls.',
      '## Red Flags',
      '- A price given before they know how many products you have or which payments you need.',
      '- No live stores you can open and test.',
      '- The domain or hosting registered in the developer’s name.',
      '- "SEO included" with no explanation of what that means.',
      '- No written scope, or a scope that only says "ecommerce website".',
      '- Payment integration described as "just a plugin" with no mention of testing on a phone.',
      '## Freelancer, Agency or In-House?',
      'A freelancer usually costs less and you work directly with the builder. An agency gives you a team, which helps for large projects, at a higher price. An in-house developer suits a business that changes its store every week. I compare the three in [ecommerce website developer vs agency vs freelancer](/blog/ecommerce-website-developer-vs-agency-vs-freelancer-nepal), and [the cost guide](/blog/ecommerce-website-cost-nepal) shows what each type of store costs.',
      '## What a Fair Quote Includes',
      'A fair written quote for an online store in Nepal lists the platform, the number of pages and products, the payment methods and how they are verified, delivery rules, SEO and tracking setup, the timeline, the payment schedule, the support window after launch, and confirms that the accounts are in your name.',
      'If you want to put these questions to me, see how I work as an [ecommerce website developer in Nepal](/services/web-development), look at the [case studies](/work), or [send me your project](/contact) and I will answer each one in writing.',
    ],
    faqs: [
      {
        question: 'How do I hire an ecommerce website developer in Nepal?',
        answer:
          'Ask to see live stores they built, how they connect and verify eSewa and Khalti payments, whose name the domain and hosting will be in, what the fixed price includes, how SEO and tracking are set up, and what support follows launch. Choose the developer with clear, specific answers.',
      },
      {
        question: 'What should an ecommerce website quote in Nepal include?',
        answer:
          'The platform, pages and number of products, payment methods and how they are verified, delivery rules, SEO and tracking setup, timeline, payment schedule, support after launch, and confirmation that the domain, hosting and store accounts are in your name.',
      },
      {
        question: 'How long does it take to build an ecommerce website in Nepal?',
        answer:
          'A basic store usually takes two to four weeks once products, photos and content are ready. Custom and advanced stores with migrations or integrations take four to eight weeks or more.',
      },
    ],
  },
];
