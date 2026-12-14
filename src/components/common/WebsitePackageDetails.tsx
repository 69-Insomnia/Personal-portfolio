import Link from 'next/link';
import { PACKAGES_BY_PLATFORM, STORE_TYPES, formatPrice } from '@/data/platform-pricing';
import { oneOffTiers } from '@/data/pricing';

/**
 * One box per website package on /services/web-development: what it
 * includes, who it suits, the kinds of businesses or stores that need it, and
 * what to know before choosing it.
 *
 * Prices and inclusions are read from `platform-pricing.ts` and `pricing.ts`
 * (the same data as the technology pages and /pricing), so a price change
 * there updates these boxes too. The "best for" and "examples" lines are
 * guidance on which package fits whom, not extra deliverables.
 */

interface PackageBox {
  title: string;
  label: string;
  price: string;
  bestFor: string;
  includes: string[];
  examples: string[];
  examplesHeading: string;
  note: React.ReactNode;
  highlight?: boolean;
}

const linkClass =
  'font-semibold text-ink underline decoration-line underline-offset-2 transition-colors hover:text-accent';

/** "Theme setup, 5 pages, 20 products" → items; store-only items dropped for business sites. */
const split = (included: string, dropStoreItems = false) =>
  included
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .filter((item) => !dropStoreItems || !/products|collections/i.test(item))
    .map((item) => item.charAt(0).toUpperCase() + item.slice(1));

/**
 * `platform`: WordPress, Shopify and WooCommerce packages (the hub page).
 * `store`: the four online store packages (/services/web-development).
 * `web`: React and Next.js packages (not rendered at the moment).
 */
export function WebsitePackageDetails({ variant }: { variant: 'platform' | 'web' | 'store' }) {
  const [basic, professional, customPack, advanced] = PACKAGES_BY_PLATFORM.wordpress;
  const stores = PACKAGES_BY_PLATFORM.shopify;
  const custom = oneOffTiers.find((tier) => tier.id === 'web-development');
  const store = oneOffTiers.find((tier) => tier.id === 'ecommerce-build');

  const boxes: PackageBox[] = [
    {
      title: 'Small business website',
      label: `${basic.name} · WordPress`,
      price: formatPrice(basic.npr),
      bestFor:
        'A new or small business that needs a professional website to be found on Google and receive enquiries, without paying for pages it does not need yet.',
      includes: [
        ...split(basic.included, true),
        'Contact form and WhatsApp button',
        'A site your team can edit after launch',
      ],
      examplesHeading: 'Businesses that usually need this',
      examples: ['Clinics and consultancies', 'Restaurants and cafés', 'Local service businesses', 'Freelancers and new brands'],
      note: 'A typical 5-page site is Home, About, Services, Gallery or Portfolio, and Contact. Need more pages or a blog? Choose Professional.',
    },
    {
      title: 'Growing business website',
      label: `${professional.name} · WordPress`,
      price: formatPrice(professional.npr),
      bestFor:
        'A business with several services, branches or audiences that needs a page for each, plus the analytics to see which pages bring enquiries.',
      includes: [
        ...split(professional.included, true),
        'Service and location pages planned around real searches',
        'Blog set up with categories',
      ],
      examplesHeading: 'Businesses that usually need this',
      examples: ['Schools and colleges', 'Hotels and travel companies', 'Agencies and firms with many services', 'Clinics with several departments'],
      note: 'A good fit for businesses that want to grow through Google, because every service gets its own page that can rank.',
    },
    {
      title: 'Custom-designed website',
      label: `${customPack.name} · WordPress`,
      price: formatPrice(customPack.npr),
      bestFor:
        'An established brand that needs a design of its own rather than an adjusted theme, with layouts built around its content.',
      includes: split(customPack.included),
      examplesHeading: 'Businesses that usually need this',
      examples: ['Established companies and brands', 'Publishers and media sites', 'Businesses redesigning an old site', 'Brands with strict design guidelines'],
      note: 'Redesigns keep your existing URLs and redirects, so the Google rankings your old site has are not lost.',
    },
    {
      title: 'Advanced website or integrations',
      label: `${advanced.name} · WordPress`,
      price: formatPrice(advanced.npr, advanced.open),
      bestFor:
        'A site that has to do more than present information: connect to other systems, automate work, or move a large old site to a new platform.',
      includes: split(advanced.included),
      examplesHeading: 'Businesses that usually need this',
      examples: ['Multi-branch businesses', 'Booking and membership sites', 'Sites connected to a CRM or other systems', 'Large sites moving platforms'],
      note: 'The price depends on what has to be connected or built, so it is quoted after a short call and fixed before work starts.',
    },
    {
      title: 'Online store',
      label: 'Shopify or WooCommerce',
      price: `From ${formatPrice(stores[0].npr)}`,
      bestFor:
        'A brand that wants to sell online from its own store, with checkout planned around how people in Nepal pay and delivery rates set by area.',
      includes: [
        ...split(stores[0].included),
        'Cash on delivery, bank transfer, and eSewa or Khalti',
        'Delivery zones and shipping rates',
        'GA4 and Meta Pixel tracking tested with a real order',
      ],
      examplesHeading: 'Kinds of stores that need this',
      examples: [
        'Fashion, clothing and shoes',
        'Beauty and cosmetics',
        'Electronics and accessories',
        'Handicrafts, gifts and home goods',
        'Instagram and Facebook sellers moving to their own store',
      ],
      note: (
        <>
          Bigger catalogues follow the same steps: {formatPrice(stores[1].npr)} for about 50
          products with collections, then {formatPrice(stores[2].npr)} and{' '}
          {formatPrice(stores[3].npr, stores[3].open)}. Shopify suits low-maintenance stores;
          WooCommerce suits stores that need eSewa, Khalti and Fonepay connected directly. Compare{' '}
          <Link href="/technologies/shopify" className={linkClass}>Shopify</Link> and{' '}
          <Link href="/technologies/woocommerce" className={linkClass}>WooCommerce</Link>.
          {store?.timeline ? ` ${store.timeline}.` : ''}
        </>
      ),
    },
  ];

  const [webBasic, webPro, webCustom, webAdvanced] = PACKAGES_BY_PLATFORM.nextjs;
  const webNote =
    'React suits dashboards and web apps; Next.js suits sites that need to rank on Google, because pages are rendered on the server.';
  const webBoxes: PackageBox[] = [
    {
      title: 'Business website',
      label: `${webBasic.name} · React or Next.js`,
      price: formatPrice(webBasic.npr),
      bestFor:
        'A small business or startup that wants a very fast, modern website with a few clear pages and a way to get enquiries.',
      includes: split(webBasic.included),
      examplesHeading: 'Businesses that usually need this',
      examples: ['Startups and new brands', 'Consultants and freelancers', 'Portfolios', 'Product landing pages'],
      note: 'Built in code, so it loads fast on phones, and you get a walkthrough of how to edit your own content.',
    },
    {
      title: 'Growing business website',
      label: `${webPro.name} · React or Next.js`,
      price: formatPrice(webPro.npr),
      bestFor:
        'A business that needs more pages, its own design and a blog or CMS the team can update, with analytics from day one.',
      includes: split(webPro.included),
      examplesHeading: 'Businesses that usually need this',
      examples: ['Agencies and firms', 'Schools and colleges', 'Clinics and hospitals', 'Software and SaaS marketing sites'],
      note: webNote,
    },
    {
      title: 'Website with custom features',
      label: `${webCustom.name} · React or Next.js`,
      price: formatPrice(webCustom.npr),
      bestFor:
        'A business whose website has to do things: user logins, saved data, payments, or connections to other tools.',
      includes: split(webCustom.included),
      examplesHeading: 'Businesses that usually need this',
      examples: ['Booking and appointment systems', 'Member and customer portals', 'Restaurants with online ordering', 'Sites taking online payments'],
      note: 'Payments can include local options such as eSewa and Khalti. Features are agreed in writing before work starts.',
    },
    {
      title: 'Full web application',
      label: `${webAdvanced.name} · React, Next.js and a custom backend`,
      price: formatPrice(webAdvanced.npr, webAdvanced.open),
      bestFor:
        'A product or internal system rather than a website: its own backend, automation, and data moved over from an old system.',
      includes: split(webAdvanced.included),
      examplesHeading: 'Businesses that usually need this',
      examples: ['Startups building a product', 'Dashboards and internal tools', 'Multi-branch businesses', 'Replacing an old system'],
      note: 'The price depends on what has to be built and connected, so it is quoted after a short call and fixed before work starts.',
    },
  ];
  // Shopify and WooCommerce share prices; the WooCommerce wording is the
  // platform-neutral one.
  const [storeBasic, storePro, storeCustom, storeAdvanced] = PACKAGES_BY_PLATFORM.woocommerce;
  const storeLabel = (name: string) => `${name} · Shopify or WooCommerce`;
  const storePayments = 'Cash on delivery, bank transfer, and eSewa or Khalti';
  const storeBoxes: PackageBox[] = [
    {
      title: STORE_TYPES[0],
      label: storeLabel(storeBasic.name),
      price: formatPrice(storeBasic.npr),
      bestFor:
        'A brand starting to sell online, or moving from Instagram and Facebook orders to its own store, with a small range of products.',
      includes: [
        ...split(storeBasic.included),
        storePayments,
        'Delivery zones and shipping rates',
        'GA4 and Meta Pixel tracking tested with a real order',
      ],
      examplesHeading: 'Kinds of stores that need this',
      examples: [
        'Instagram and Facebook sellers moving to their own store',
        'New fashion and beauty brands',
        'Handicrafts, gifts and home goods',
        'Single-product brands',
      ],
      note: 'A typical starter store has Home, Shop, About, Contact and the policy pages. More than 20 products or several collections? Choose Growing.',
    },
    {
      title: STORE_TYPES[1],
      label: storeLabel(storePro.name),
      price: formatPrice(storePro.npr),
      bestFor:
        'A store with a wider range that needs collections, so shoppers can browse by category, and the analytics to see which products sell.',
      includes: [...split(storePro.included), storePayments, 'Delivery zones and shipping rates'],
      examplesHeading: 'Kinds of stores that need this',
      examples: ['Fashion, clothing and shoes', 'Beauty and cosmetics', 'Electronics and accessories', 'Stores with several categories'],
      note: 'Collections are planned around what people search for, so each category page can rank on Google on its own.',
    },
    {
      title: STORE_TYPES[2],
      label: storeLabel(storeCustom.name),
      price: formatPrice(storeCustom.npr),
      bestFor:
        'An established brand that wants a store designed around its products rather than an adjusted theme, with richer product pages.',
      includes: [...split(storeCustom.included), storePayments],
      examplesHeading: 'Kinds of stores that need this',
      examples: ['Established retail brands', 'Stores redesigning an old site', 'Brands with strict design guidelines', 'Large catalogues with many variants'],
      note: 'Redesigns keep your existing product and category URLs, with redirects where they change, so the Google rankings your old store has are not lost.',
    },
    {
      title: STORE_TYPES[3],
      label: `${storeAdvanced.name} · Shopify, WooCommerce or custom build`,
      price: formatPrice(storeAdvanced.npr, storeAdvanced.open),
      bestFor:
        'A store that has to connect to other systems, automate work, or move a large catalogue over from another platform.',
      includes: [...split(storeAdvanced.included), storePayments],
      examplesHeading: 'Kinds of stores that need this',
      examples: ['Multi-branch retailers', 'Stores linked to stock or accounting software', 'Large stores moving platforms', 'Wholesale and B2B ordering'],
      note: (
        <>
          The price depends on what has to be connected or built, so it is quoted after a short call
          and fixed before work starts.{store?.timeline ? ` ${store.timeline}.` : ''}
        </>
      ),
    },
  ];

  const shown = variant === 'store' ? storeBoxes : variant === 'web' ? webBoxes : boxes;
  const isStore = variant === 'store';
  const sellsProducts = variant !== 'web';

  return (
    <div className="mt-10">
      <h3 className="font-display text-base font-semibold text-ink">
        {isStore ? 'What each online store package includes' : 'What each website package includes'}
      </h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        {isStore ? (
          <>
            Each box shows what you get, who it is for, and the kinds of stores that usually choose
            it. Shopify suits low-maintenance stores; WooCommerce suits stores that need eSewa, Khalti
            and Fonepay connected directly. Compare{' '}
            <Link href="/technologies/shopify" className={linkClass}>Shopify</Link> and{' '}
            <Link href="/technologies/woocommerce" className={linkClass}>WooCommerce</Link>.
          </>
        ) : variant === 'web' ? (
          'Each box shows what you get, who it is for, and the kinds of businesses that usually choose it.'
        ) : (
          'Each box shows what you get, who it is for, and the kinds of businesses and stores that usually choose it.'
        )}
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {shown.map((box) => (
          <article
            key={box.title}
            className={`flex flex-col rounded-card border p-5 ${
              box.highlight ? 'border-accent bg-accent-soft' : 'border-line bg-surface'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h4 className="font-display text-lg font-semibold leading-snug text-ink">{box.title}</h4>
                <p className="mt-0.5 text-xs text-muted">{box.label}</p>
              </div>
              <p className="whitespace-nowrap font-display text-lg font-semibold text-ink">{box.price}</p>
            </div>

            <p className="mt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">Best for</p>
            <p className="mt-1 text-sm leading-relaxed text-ink">{box.bestFor}</p>

            <p className="mt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">What&apos;s included</p>
            <ul className="mt-2 flex flex-col gap-1.5">
              {box.includes.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-snug text-muted">
                  <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
              {box.examplesHeading}
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {box.examples.map((example) => (
                <li key={example} className="rounded-full border border-line bg-subtle px-2.5 py-1 text-xs text-ink">
                  {example}
                </li>
              ))}
            </ul>

            <div aria-hidden className="min-h-5 flex-1" />
            <p className="border-t border-line pt-4 text-[0.8125rem] leading-relaxed text-muted">
              <span className="font-semibold text-ink">Good to know: </span>
              {box.note}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-card border border-line bg-surface p-5">
          <h4 className="font-display text-base font-semibold text-ink">Included in every build</h4>
          <ul className="mt-3 flex flex-col gap-1.5">
            {[
              'Scope and price fixed in writing before work starts',
              'Built on a private staging site you review before launch',
              ...(custom?.includes.slice(1) ?? []),
            ].map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-snug text-muted">
                <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-card border border-line bg-surface p-5">
          <h4 className="font-display text-base font-semibold text-ink">What you need to provide</h4>
          <ul className="mt-3 flex flex-col gap-1.5">
            {[
              'Logo, brand colours and any design preferences',
              'Page text and photos for each page',
              ...(sellsProducts
                ? [
                    `${isStore ? 'A' : 'For stores: a'} product list with names, prices, photos and descriptions (a spreadsheet is fine)`,
                  ]
                : []),
              'Business details for policies: delivery areas, returns and contact information',
              sellsProducts
                ? 'Domain, hosting or a Shopify plan on your own account, so you own the site'
                : 'Domain and hosting on your own account, so you own the site',
              'One person who can approve designs and answer questions quickly',
            ].map((item) => (
              <li key={item} className="flex gap-2 text-sm leading-snug text-muted">
                <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-marigold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
