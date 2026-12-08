import type { Project, ProjectCategory, ProjectFilter } from '@/types';

/**
 * Every filterable project category, in chip order.
 *
 * Shared by the public chips and the admin category dropdown — two lists that
 * had drifted (the dropdown knew `Ecommerce` and `Ads`, the chips did not, and
 * the live database tags projects with both).
 */
export const projectCategoryFilters: ProjectCategory[] = [
  'Web Development',
  'SEO',
  'Marketing',
  'Ecommerce',
  'Ads',
];

/** Filter chips on the work grid. Order is the order they render in. */
export const projectFilters: ProjectFilter[] = ['All', ...projectCategoryFilters];

/**
 * Real project case studies, newest first.
 * Do not publish results, metrics or client names that are not real.
 *
 * ## The result line on the work card
 *
 * `ProjectCard` renders `results[0]` as a large figure above the description —
 * "2.4s LCP", "Lighthouse 98", "3× repeat orders" — and the case-study page has
 * rendered `results` under a "Results" heading since it was written.
 *
 * `nano-store-ecommerce-seo` is the only project that defines it, and its two
 * figures (15,000+ monthly organic visits, 1,000+ ranking keywords) were
 * supplied with the case study brief and can be produced on request. The other
 * five deliberately do not: a performance number on a page selling measurement
 * is the first thing a careful buyer checks, and it is the one thing here that
 * would otherwise have to be invented.
 *
 * To fill them in, add to any project:
 *
 *     results: [{ label: 'Largest Contentful Paint', value: '2.4s' }],
 *
 * Only the first entry shows on the card; all of them show on the case study.
 * Use a figure you measured and can produce on request.
 */
export const projects: Project[] = [
  {
    slug: 'nano-store-ecommerce-seo',
    title: 'E-commerce SEO Expert in Nepal: Nano Store Case Study',
    category: 'SEO',
    secondaryCategories: ['Ecommerce'],
    description:
      'E-commerce SEO expert in Nepal: how I grew Nano Store to 15,000+ monthly organic visits and 1,000+ Google keywords.',
    image: '/images/project-nanostore.png',
    technologies: ['Technical SEO', 'On-page SEO', 'Keyword Research'],
    year: '2026',
    overview:
      'Nano Store, an electronics and gadget retailer, now attracts over 15,000 organic visits every month and ranks for more than 1,000 keywords on Google. As an e-commerce SEO expert, e-commerce growth expert, and e-commerce specialist in Nepal, I handled its SEO, covering product-page optimization, category and brand visibility, technical SEO, and search-focused content.\n\nNano Store Pvt. Ltd. sells smartphones, cameras, drones, and photography equipment. Its catalog includes popular brands such as DJI and Insta360, plus digital cameras, action cameras, camera lenses, gimbals, and accessories.\n\nMy goal was to improve how these products and categories appeared in search results, so people searching for gadgets and photography gear could find the store organically.',
    challenge:
      "An electronics store has hundreds of products competing against large marketplaces and established retailers. Ranking only the homepage wasn't enough. Each product, category, and brand page needed its own keyword targeting and a clear match to what shoppers were searching for.",
    approach:
      'The work covered four areas: product pages, category and brand pages, technical SEO, and keyword research.\n\n### 1. Product Page SEO\n\n• Researched product-specific keywords and search intent\n• Wrote SEO-friendly product titles and meta descriptions\n• Structured H1, H2, and H3 headings for clarity and relevance\n• Improved product descriptions with useful details and relevant keywords\n• Optimized product URLs and on-page content\n• Added descriptive image alt text and SEO-friendly image file names\n\n### 2. Category and Brand Page Optimization\n\n• Optimized category pages for cameras, drones, smartphones, and accessories\n• Improved brand-level targeting for DJI, Insta360, and other electronics brands\n• Built category headings and intro content around relevant search terms\n• Strengthened internal linking between categories, brands, and product pages',
    development:
      '### 3. Technical SEO\n\n• Reviewed website indexability and crawlability\n• Checked the XML sitemap and robots.txt configuration\n• Found and fixed duplicate metadata and missing page elements\n• Reviewed canonical URLs and indexing signals\n• Improved image optimization and page performance\n• Identified structured data (Product schema) opportunities',
    marketing:
      '### 4. Keyword Research and Content Optimization\n\n• Identified transactional and commercial-intent keywords\n• Targeted searches for DJI drones, Insta360 cameras, action cameras, and photography equipment\n• Mapped keywords to the right product and category pages\n• Updated page content to match customer search intent\n\nStronger visibility for DJI drones, Insta360 cameras, digital cameras, smartphones, and photography accessories.\n\nThese results come from building a structured SEO foundation around products, categories, brands, and customer search intent.\n\n### Key Takeaway for Your Online Store\n\nEvery product, category, and brand page is a chance to bring in customers. Product optimization, keyword targeting, technical SEO, and strong internal linking build organic traffic that keeps growing without paying for every click.\n\n### Need an E-commerce SEO Expert in Nepal?\n\nI\u2019m an e-commerce growth expert and e-commerce specialist in Nepal, helping online stores grow through product SEO, category page optimization, and technical SEO.',
    results: [
      { value: '15,000+', label: 'Monthly organic visits' },
      { value: '1,000+', label: 'Ranking keywords on Google' },
    ],
    link: 'https://nanostore.com.np/',
    isPlaceholder: false,
  },
  {
    slug: 'digital-store',
    title: 'Digital Store',
    category: 'Ecommerce',
    secondaryCategories: ['Web Development', 'SEO'],
    description:
      'Ecommerce website for a Nepali tech retailer: 168 products across DJI, Insta360, Samsung, Apple and K&F Concept, with variants, deals, EMI pricing, wishlist, cart and checkout by eSewa, Khalti or cash on delivery.',
    image: '/images/project-digitalstore.png',
    technologies: ['React', 'Vite', 'Vercel', 'Product Schema'],
    year: '2026',
    overview:
      'Digital Store is an online shop for genuine tech in Nepal: DJI cameras and drones, Insta360 cameras, Samsung phones, Apple iPhones and K&F Concept accessories. I built the full store, from the homepage and catalogue to the cart, checkout, customer accounts and the admin panel behind it.\n\nThe catalogue holds 168 products, each with prices in rupees, the original price and saving, stock status, specifications, a gallery and selectable options such as colour or bundle.',
    challenge:
      'Shoppers in Nepal buying a phone, camera or drone worth Rs. 1 lakh or more want three things before they pay: proof the product is genuine, a clear price including any discount, and a way to pay that suits them, often in instalments.\n\nThe store had to show a large catalogue across six brands without becoming hard to browse, and make price, savings, EMI and stock visible on every product, on phone as well as desktop.',
    approach:
      '### Key features\n\n• Hero carousel and side banners for flagship launches, each with the price, the saving and the EMI per month.\n• Shop by category, brand pages and a mega menu for DJI Cameras, DJI Drones, Insta360 Cameras, Samsung Phones, Apple iPhones and K&F Concept Accessories.\n• Deals of the day with a countdown, discount badges and the rupee saving on each card.\n• Trending, new arrivals and top picks per category on the homepage.\n• Product variants ("Choose options"), out-of-stock states, wishlist and product compare.\n• Search, cart and checkout with eSewa, Khalti, bank transfer or cash on delivery, plus order tracking.\n• Free delivery over Rs. 50,000, a chat button and a bottom navigation bar on mobile.',
    development:
      'Built as a React application with Vite and deployed on Vercel, with serverless API routes serving the product list and banners. The product list is preloaded in the HTML so it downloads in parallel with the app code, and fonts load without blocking the first paint.\n\n### Pages\n\n• Product, category, brand, sale, search and all-products pages.\n• Cart, checkout and order pages.\n• Login, registration, account and wishlist.\n• Blog, About, FAQ, Contact, returns, privacy and terms.\n• An admin panel for managing products and homepage banners.',
    marketing:
      'Search basics are built in: a keyword-led title ("Buy Authentic Phones, Laptops, Audio & DJI Cameras in Nepal"), a meta description, robots set to index and follow, Open Graph and Twitter cards for shared links, robots.txt and a sitemap. Product pages carry Product, Offer, Brand and BreadcrumbList structured data so Google can show price and stock in search results.',
    link: 'https://digital-store-ashen-seven.vercel.app/',
    isPlaceholder: false,
  },
  {
    slug: 'resthru',
    title: 'Resthru',
    category: 'Web Development',
    description:
      'Complete restaurant management platform with QR ordering, kitchen display, billing and POS, inventory tracking and real-time analytics \u2014 built for the Nepali market with eSewa and Khalti payments, IRD-compliant billing and Bikram Sambat dates.',
    image: '/images/project-resthru.png',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Offline Support'],
    year: '2026',
    overview:
      'Resthru is a complete restaurant management system built to help restaurants manage their daily operations from one centralized platform. The system connects customers, restaurant staff, kitchen teams, and management through an integrated digital workflow.\n\nFrom QR-based customer ordering to kitchen order tracking, billing, inventory management, and real-time business reports, the platform is designed to make restaurant operations faster, more organized, and easier to manage.\n\nThe system is designed specifically for the Nepali restaurant industry, with support for local payment methods, IRD-compliant billing, and Bikram Sambat dates.',
    challenge:
      'Many restaurants still depend on manual order-taking, paper-based records, and disconnected systems to manage their daily operations.\n\nThis creates challenges such as:\n\n\u2022 Managing customer orders across multiple tables.\n\u2022 Communicating orders between waiters and kitchen staff.\n\u2022 Tracking inventory and stock availability.\n\u2022 Managing billing and payment records.\n\u2022 Monitoring daily revenue and business performance.\n\nThe goal was to develop a complete digital solution that brings these operations together in one easy-to-use system.',
    approach:
      'I developed Resthru as an integrated restaurant management platform with a centralized dashboard and connected operational modules. The system focuses on simplifying restaurant workflows, reducing manual work, and giving restaurant owners better visibility into their business.\n\n### Key features\n\n\u2022 QR Code Ordering: Customers can scan a QR code, explore the digital menu, and place orders directly from their phones.\n\u2022 Order Management: Manage customer orders and table activities from a centralized dashboard.\n\u2022 Kitchen Display System: Send orders directly to the kitchen screen and track preparation status.\n\u2022 Billing & POS: Generate bills, manage split payments, and handle restaurant transactions.\n\u2022 Inventory Management: Monitor stock levels and receive low-stock alerts.\n\u2022 Business Analytics: Track daily revenue, orders, popular dishes, and restaurant performance.',
    development:
      'I developed the complete Resthru restaurant management system, focusing on functionality, usability, and responsive design. The platform includes a centralized admin dashboard, customer-facing QR ordering experience, and dedicated workflows for restaurant operations.\n\n### Development focus\n\n\u2022 Responsive and user-friendly dashboard interfaces.\n\u2022 Connected ordering, kitchen, and billing workflows.\n\u2022 Real-time operational visibility.\n\u2022 Offline order handling with automatic synchronization when connectivity returns.\n\u2022 Nepal-focused payment and billing support.\n\u2022 Scalable architecture for restaurant management.\n\n### Built for the Nepali market\n\n\u2022 eSewa & Khalti: Digital payment support.\n\u2022 IRD Billing: Support for IRD-compliant billing.\n\u2022 Bikram Sambat: Nepali calendar date support.\n\u2022 English: Language accessibility.\n\u2022 Offline Support: Continue handling orders during internet interruptions and synchronize when connectivity returns.\n\nResthru brings essential restaurant operations into one connected management platform. It provides restaurant owners and staff with a centralized way to manage orders, kitchen operations, billing, inventory, and business reports while delivering a smoother ordering experience for customers.',
    link: 'https://rest-thru.vercel.app/',
    isPlaceholder: false,
  },
  {
    slug: 'drillthru',
    title: 'DrillThru',
    category: 'Web Development',
    secondaryCategories: ['SEO', 'Marketing'],
    description:
      'Agency website for DrillThru: web design, development, SEO and ads services presented with proof stats, a proven-framework process, a work showcase and enquiry paths.',
    image: '/images/project-drillthru.png',
    technologies: ['Next.js', 'Technical SEO', 'Digital Marketing'],
    overview:
      'The website for DrillThru, a web design and digital marketing agency serving businesses in Kathmandu and across Nepal. It has to sell two things at once: the craft, since the site itself is the portfolio, and the growth story behind it. Services span web design and development, SEO, Google Ads, Meta Ads, brand identity and performance optimization, backed by a trust band (50+ projects delivered, 98% client satisfaction, 3x average ROI, 24/7 support), a proven-framework process section, a work showcase featuring Pent House, Consultancy Hunt, Ticket Nepal and VELURA, testimonials, a blog and a frequently-asked-questions block.',
    challenge:
      'An agency site competes with every other Nepali web shop on the same keywords, so looking capable is not enough. It has to demonstrate outcomes. The page needed to make web development, search and paid-media services legible to a business owner in seconds, prove them with work and testimonials, and turn that trust into an enquiry without adding friction.',
    approach:
      'A black-and-lime identity runs from the hero line ("Web design & development that drills through the competition") into every section. Two CTAs (Start Your Project, View Our Work) split ready-to-buy and still-browsing visitors, while floating Enquire Now and WhatsApp widgets keep a contact path on screen at all times. Proof is layered in order: trust stats under the hero, Our Proven Framework as the process, then work, testimonials and FAQ before the closing contact band.',
    development:
      'Built as a Next.js application, with Organization, WebSite and FAQPage JSON-LD injected through the framework\u2019s script pipeline. Services, work items and testimonials render from shared content so the catalogue stays consistent across sections, and the layout adapts from phone to desktop on the dark theme throughout.',
    marketing:
      'SEO is wired into the page metadata: a title and meta description aimed at "web design Nepal", "website design Kathmandu" and "SEO agency Nepal" queries, a matching keywords meta, robots set to index, follow, a canonical URL on the www domain and an Open Graph title for shared links. Structured data covers the organisation, the website and the FAQ page, while the blog and testimonials give searchers indexable depth beyond the homepage.',
    link: 'https://www.drillthru.tech/',
    isPlaceholder: false,
  },
  {
    slug: 'trip-zone',
    title: 'Trip Zone Travel & Tours',
    category: 'Web Development',
    secondaryCategories: ['SEO'],
    description:
      'Nepal tour-package website covering nine handpicked journeys from Kathmandu, with clear pricing, transport options, destination filters and trip planning by WhatsApp.',
    image: '/images/project-tripzone.png',
    technologies: ['React', 'Vercel', 'Technical SEO'],
    overview:
      'The website for Trip Zone Travel & Tours, a Kathmandu-based operator running curated Nepal tours including Manang, Muktinath, Pathivara, Halesi, Sailung & Kalinchowk, Gosaikunda, Aama Yangri, Char Dham and Dhorpatan. Visitors can browse packages, filter by destination and tour type, see duration and vehicle-inclusive pricing on every card, and start a trip plan or WhatsApp chat from anywhere on the page. A gallery, blog and FAQ carry the destination knowledge behind the packages.',
    challenge:
      'Travelers researching Nepal trips compare routes, durations and prices across scattered posts and PDFs. The site had to present nine very different journeys (mountain drives, pilgrimages, short escapes) as a consistent, scannable catalogue where price, transport and duration are visible without clicking, while keeping a direct enquiry path for visitors who would rather talk than browse.',
    approach:
      'A mega-dropdown Tours menu lists every package with thumbnail, location and trip length so the whole catalogue is one hover away. The hero pairs the mountain imagery with a journey-film card and a destination / tour-type search. Package cards carry a location caption, a short route description and price chips broken down by vehicle and group size. Trust stats (packages, travel styles, direct support), a Plan a trip button and a floating WhatsApp widget keep conversion within reach, on a green-and-navy identity throughout.',
    development:
      'Built as a React application and deployed on Vercel. Tour cards, dropdown entries and filters render from shared package data, so prices and durations stay consistent wherever a trip appears. The layout adapts from phone to desktop, and the gallery, blog and FAQ are separate indexable routes rather than a single long page.',
    marketing:
      'Search work on the site includes a destination-led meta title and description ("Nepal tour packages" plus the individual tour names), a canonical URL pointing at the production domain, and Schema.org structured data covering a WebSite entity, PostalAddress and Country markup, plus an FAQPage built from the real questions travellers ask. Open Graph title and image are set for shared links, while the blog and FAQ give the site indexable depth beyond the package pages.',
    link: 'https://trip-zone-travel-tours.vercel.app/',
    isPlaceholder: false,
  },
  {
    slug: 'starglobalvision',
    title: 'Star Global Vision',
    category: 'Web Development',
    description:
      'Website for a study-abroad consultancy in Kathmandu, with fourteen destination guides, test-prep courses, success stories and a free-counselling booking flow.',
    image: '/images/project-starglobalvision.png',
    technologies: ['React', 'Vite', 'Structured Data'],
    overview:
      'The website for Star Global Vision, an education consultancy in Bagbazar, Kathmandu that handles university applications, test preparation and visa filing. The homepage walks prospective students from \u201cwhere can I go\u201d to \u201cbook a free counselling session\u201d: four flagship destinations (Australia, Canada, USA, UK) with intake windows, a full country guide covering fourteen destinations, test-prep courses for IELTS, PTE, Duolingo and Japanese, a six-step process from first question to departure, success stories, a blog and an FAQ.',
    challenge:
      'Students comparing consultancies need country-specific facts fast (intakes, destinations, visa pathways) while the business needs enquiries to turn into counselling appointments. The site had to organise fourteen destinations and multiple services into a scannable flow, establish credibility (ministry approval, contact details and hours are pinned in the top bar), and keep a booking path visible from every scroll position.',
    approach:
      'A sticky top bar carries the ministry approval, opening hours, email and phone; the nav keeps Home, Destinations, Test Prep, Success Stories, Blog, About and Contact with a persistent Free counselling button. Destination cards lead with imagery and intake dates, the process is broken into six numbered steps, and a floating WhatsApp button plus a free-consultation modal (name, email, phone, preferred country, message) give two always-available conversion paths. A navy-and-orange identity, dark mode and social-proof badges carry the brand through the page.',
    development:
      'Built as a React application bundled with Vite. Destinations, steps and services render from shared data so the fourteen country entries stay consistent, and the site is responsive from phone to desktop with a dark mode toggle. Two JSON-LD blocks describe the business (address, contact points and an offer catalog of services) so search engines see the consultancy as an organisation, not just a page.',
    marketing:
      'Page-level SEO is wired in: a title and meta description targeting \u201cstudy abroad consultancy in Kathmandu\u201d plus destination and test-prep keywords, a canonical URL on the apex domain, and Schema.org structured data built from PostalAddress, ContactPoint, OfferCatalog, Service and City/Country entities. The blog and FAQ sections give the site indexable depth beyond the homepage.',
    link: 'https://www.starglobalvision.com/',
    isPlaceholder: false,
  },
  {
    slug: 'poms-penthouse',
    title: "POM's Penthouse",
    category: 'Web Development',
    description:
      'Booking website for a luxury serviced-apartment residence in Lakeside, Pokhara, with featured apartment listings, amenities and a gallery paired with nightly rates and direct WhatsApp reservations.',
    image: '/images/project-poms-penthouse.png',
    technologies: [
      'Responsive Web Design',
      'WhatsApp Booking',
      'Image Gallery',
      'Dark Mode',
    ],
    link: 'https://www.pomspenthouse.com/',
    overview:
      "POM's Penthouse is a luxury serviced-apartment residence in Lakeside, Pokhara, renting 1 BHK studios, 2 BHK and 3 BHK apartments to short-stay guests. The site introduces the residence, its rooms and its amenities, then turns that interest into a direct booking enquiry rather than passing the guest to a third-party marketplace.",
    challenge:
      'Short-stay guests decide quickly and mostly from a phone, so the site had to do the comparison work for them. Three very different apartment types, a long amenity list and nightly rates all had to be readable at a glance. The property also wanted guests to reach it directly instead of through an OTA that takes a commission and hides the brand.',
    approach:
      'I shaped the page around the booking decision rather than a property brochure. Featured apartments lead, each with its own photograph, a plain-language summary, amenity tags and a "from" nightly rate, so a visitor can compare 1, 2 and 3 BHK side by side without opening a single detail page. Every card carries its own booking action, and the primary reservation route is WhatsApp, which guests in the region already use, so an enquiry costs one tap with no form, no account and no drop-off.',
    development:
      'A mobile-first, responsive build with an image-led layout, viewport-sized apartment photographs, an amenities section, a photo gallery and a sticky booking call to action. A dark mode toggle lets guests browse comfortably for evening planning, and the whole interface was kept light so pages load quickly on mobile connections.',
    isPlaceholder: false,
  },
];

/** Primary + secondary categories — used for filter matching and badges. */
export function projectCategories(project: Project): ProjectCategory[] {
  return [project.category, ...(project.secondaryCategories ?? [])];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
