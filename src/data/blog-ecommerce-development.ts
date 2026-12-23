import type { BlogPost } from '@/types';

/**
 * "Ecommerce website development in Nepal" (2026-12-09).
 *
 * Owns the process search ("ecommerce website development in nepal", "how to
 * build / make an online store in Nepal"), so /services/web-development keeps
 * "ecommerce website developer in Nepal" (who to hire) without the two
 * competing. It links there with that anchor.
 *
 * The first-hand material is the Digital Store build (src/data/projects.ts).
 * Prices and timelines are the figures the service page and the cost guide
 * already publish. The live copy is in the database:
 * scripts/publish-ecommerce-development-post.ts writes this entry there.
 */
export const ecommerceDevelopmentPosts: BlogPost[] = [
  {
    slug: 'ecommerce-website-development-nepal',
    title: 'Ecommerce Website Development in Nepal: The Step-by-Step Process',
    excerpt:
      'How ecommerce website development works in Nepal, step by step: planning, platform, design, products, eSewa, Khalti and COD checkout, SEO, testing and launch, with a real store build as the example.',
    category: 'Ecommerce',
    date: '9 December 2026',
    readingTime: '9 min read',
    image: '/images/project-digitalstore.png',
    tags: ['Ecommerce', 'Web Development', 'Online Store', 'eSewa', 'Khalti', 'Nepal'],
    content: [
      '**Short answer:** ecommerce website development in Nepal runs in seven steps: plan the store, choose the platform (Shopify, WooCommerce or a custom build), design for mobile buyers, build the product catalogue, set up payments and delivery (cash on delivery, eSewa, Khalti, Fonepay), add SEO and tracking, then test with real orders and launch. A basic store takes about two to four weeks once products and photos are ready; custom stores take four to eight weeks or more. Builds start from NPR 60,000.',
      'I am an [ecommerce website developer in Nepal](/services/web-development), based in Kathmandu, and this is the process I follow for online stores in Nepal. Each step below says what happens, what you need to prepare, and the mistakes that cost Nepali stores the most. At the end is a real example: how the Digital Store website was built.',
      '## What Ecommerce Website Development Includes',
      'An ecommerce website is more than a website with a cart. Development covers the store platform, the product and category structure, the design of every page a buyer sees, checkout and payments, delivery rules, the admin side your team uses every day, search engine structure, and the tracking that tells you which pages and ads produce orders.',
      'In Nepal, three things shape every build: most buyers shop on a phone, many still choose cash on delivery, and buyers want proof that a shop is real before they pay. A store that gets those right sells; a store that looks good but ignores them does not.',
      '## Step 1: Plan the Store Before Any Design',
      'Planning decides the price, the platform and the timeline, so it comes first. Before the build starts, write down:',
      '- **Products:** how many, how they group into categories, and which have options such as size, colour or storage.',
      '- **Payments:** cash on delivery only, or also eSewa, Khalti, Fonepay, bank transfer or cards.',
      '- **Delivery:** inside the Kathmandu Valley only, or across Nepal, and how the charge changes by area or order value.',
      '- **Who runs the store:** who will add products, change prices and process orders after launch.',
      '- **Examples:** two or three stores you like, and what you like about them.',
      'With that list, a developer can give you a fixed price and a realistic timeline instead of a range. The [ecommerce website checklist for Nepal](/blog/ecommerce-website-features-checklist-nepal) covers the 20 features to decide on at this stage.',
      '## Step 2: Choose the Platform',
      'There are three realistic choices for an online store in Nepal:',
      '- **Shopify:** the quickest to launch and the least maintenance, with a monthly plan in US dollars. Good for a small team that wants to sell, not manage software.',
      '- **WooCommerce:** runs on WordPress with no platform fee. It suits stores that want eSewa, Khalti and Fonepay connected directly and full control over the site.',
      '- **A custom build (React or Next.js):** for stores with unusual requirements, large catalogues or features no theme offers. Every feature is built, so it costs more.',
      'The right choice depends on your products, budget and team, not on which platform is popular. I compare all three in detail in [Shopify vs WooCommerce vs a custom store](/blog/shopify-vs-woocommerce-vs-custom-ecommerce-store-nepal).',
      '## Step 3: Design for Mobile Buyers',
      'Design starts on a phone screen, because that is where most Nepali buyers will see the store. A good ecommerce design in Nepal answers the buyer\'s questions before they have to ask:',
      '- **Is it genuine?** Brand names, warranty information, real product photos and a visible address or phone number.',
      '- **What does it cost?** The price, any discount and the saving in rupees, shown on the product card, not only on the product page.',
      '- **Can I pay the way I want?** Cash on delivery and wallet logos near the "Add to cart" button.',
      '- **When will it arrive?** Delivery areas, charges and times on the product page.',
      '- **Can I ask someone?** A WhatsApp or chat button, because many buyers message before they order.',
      '## Step 4: Build the Product Catalogue',
      'The catalogue is the core of the store. Each product needs a clear name, price, stock status, specifications, photos and any options the buyer chooses. Categories and brand pages are planned so buyers can browse, and so Google can understand the store.',
      'A store with a few dozen products can be entered by hand. Hundreds of products are usually imported from a spreadsheet, which needs clean data: one row per product or option, consistent names and prices, and photos named to match. Preparing this early is the single biggest thing a store owner can do to keep the timeline short.',
      '## Step 5: Set Up Payments and Delivery',
      'Checkout is where a store in Nepal loses the most sales, so payments are planned early, not added at the end:',
      '- **Cash on delivery** is set up on every store, because many buyers still prefer it.',
      '- **eSewa, Khalti and Fonepay** connect directly on WooCommerce and custom builds, and through the payment apps available on Shopify. The payment must be confirmed on the server with the provider, not just by the page the customer returns to, or unpaid orders can be marked as paid.',
      '- **Delivery rules** set the charge by area or order value, for example free delivery above a certain amount.',
      'The [eSewa and Khalti payment integration guide](/blog/esewa-khalti-payment-integration-guide) explains how the payment check works and what to ask your developer.',
      '## Step 6: Add SEO and Tracking Before Launch',
      'A store that Google cannot read will struggle to get orders from search, however good it looks. The structure is built in during development, not bolted on later:',
      '- Clean web addresses for categories and products, such as `/category/phones` and `/product/phone-name`.',
      '- A unique title and description for each important page.',
      '- Product structured data (price, stock, brand) so Google can show them in results.',
      '- A sitemap and robots.txt, and fast pages on a mobile connection.',
      '- GA4 and the Meta Pixel installed and **tested with a real order**, so you know which pages and ads produce sales from day one.',
      'The [ecommerce SEO checklist for Nepal](/blog/ecommerce-seo-checklist-nepal) covers what to check after launch.',
      '## Step 7: Test With Real Orders, Then Launch',
      'Before launch, every payment method is tested with a real order on a real phone: cash on delivery, each wallet, and a cancelled payment, to see what the customer and the admin each see. Forms, order emails, delivery charges and the stock count are checked too.',
      'If the store replaces an old site, every old product and category address is redirected to its new page, so existing Google rankings and shared links keep working. Then the domain goes live, the sitemap is submitted to Google Search Console and Bing Webmaster Tools, and the first orders are watched closely.',
      '## A Real Example: How the Digital Store Website Was Built',
      '[Digital Store](/work/digital-store) is an online shop for genuine tech in Nepal: DJI cameras and drones, Insta360 cameras, Samsung phones, Apple iPhones and K&F Concept accessories. Here is how the steps above applied to it.',
      '- **The problem:** buyers spending Rs. 1 lakh or more on a phone or camera want proof the product is genuine, a clear price including any discount, and a way to pay that suits them, often in instalments.',
      '- **The catalogue:** 168 products across six brands, each with the rupee price, the original price and saving, stock status, specifications, a gallery and options such as colour or bundle.',
      '- **The design:** shop by category and brand, a mega menu, deals of the day with a countdown, and the saving and monthly EMI shown on product cards and banners.',
      '- **Checkout:** eSewa, Khalti, bank transfer or cash on delivery, with order tracking, free delivery over Rs. 50,000, a chat button and a bottom navigation bar on mobile.',
      '- **The build:** a React application with Vite, deployed on Vercel, with serverless API routes for products and banners and an admin panel for managing them. The product list is preloaded in the page so it downloads alongside the app code.',
      '- **Search:** a keyword-led title and description, a sitemap and robots.txt, and Product, Offer, Brand and BreadcrumbList structured data on product pages.',
      'The full write-up is in the [Digital Store case study](/work/digital-store).',
      '## How Long Ecommerce Website Development Takes in Nepal',
      '- **Basic store (about 20 products, theme setup):** two to four weeks once products, photos and content are ready.',
      '- **Custom or advanced store (custom design, migration, integrations):** four to eight weeks or more.',
      'The most common delay is not the build. It is waiting for product data, photos and payment merchant accounts, so start those on day one.',
      '## How Much It Costs',
      'My published ecommerce packages are NPR 60,000 (Basic), NPR 75,000 (Professional), NPR 150,000 (Custom) and NPR 250,000+ (Advanced), with the price fixed in writing before work starts. A domain and hosting add roughly NPR 4,000–10,500 a year, or a Shopify plan instead of hosting. The [ecommerce website cost guide](/blog/ecommerce-website-cost-nepal) breaks the numbers down.',
      '## Mistakes That Cost Nepali Stores the Most',
      '- **Skipping the plan:** starting design before products, payments and delivery are decided, then paying for changes.',
      '- **Trusting the payment redirect:** not confirming eSewa or Khalti payments on the server.',
      '- **The developer owns the accounts:** the domain, hosting or store account is not in the business owner\'s name.',
      '- **No SEO structure:** duplicate product pages, missing titles and no product data, fixed later by rebuilding pages.',
      '- **No tracking:** launching without GA4 and the Meta Pixel tested, so nobody knows which ads sell.',
      '## Start Your Store',
      'If you want this process run for your store, see how I work as an [ecommerce website developer in Nepal](/services/web-development), or [send me your product list](/contact) with your payment and delivery needs, and I will reply with the platform, timeline and a fixed price.',
    ],
    faqs: [
      {
        question: 'What are the steps of ecommerce website development in Nepal?',
        answer:
          'Plan the store (products, payments, delivery and who runs it), choose the platform, design for mobile buyers, build the product catalogue, set up cash on delivery, eSewa, Khalti or Fonepay and delivery rules, add SEO and tracking, then test every payment method with a real order and launch.',
      },
      {
        question: 'How long does ecommerce website development take in Nepal?',
        answer:
          'A basic store usually takes two to four weeks once products, photos and content are ready. Custom and advanced stores with migrations or integrations take four to eight weeks or more. Waiting for product data and payment merchant accounts is the most common delay.',
      },
      {
        question: 'Which platform is best for ecommerce website development in Nepal?',
        answer:
          'Shopify is the quickest to launch with the least maintenance. WooCommerce suits stores that want eSewa, Khalti and Fonepay connected directly and full control. A custom React or Next.js build suits unusual requirements or large catalogues. The best choice depends on your products, budget and team.',
      },
      {
        question: 'How much does ecommerce website development cost in Nepal?',
        answer:
          'Ecommerce packages start at NPR 60,000 (Basic), then NPR 75,000, NPR 150,000 and NPR 250,000+ for advanced stores, with the price fixed in writing. A domain and hosting add about NPR 4,000–10,500 a year, or a Shopify plan instead of hosting.',
      },
      {
        question: 'What do I need to prepare before ecommerce website development starts?',
        answer:
          'A product list with prices, options and photos, the payment methods you want, your delivery areas and charges, who will run the store, and two or three stores you like. Applying for eSewa, Khalti or Fonepay merchant accounts early also avoids delays.',
      },
    ],
  },
];
