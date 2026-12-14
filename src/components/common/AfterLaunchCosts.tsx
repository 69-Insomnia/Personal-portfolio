import { MONTHLY_SERVICES, formatPrice } from '@/data/platform-pricing';

/**
 * "What you need after launch" for /services/web-development.
 *
 * Third-party figures are market ranges from Nepali hosting and domain
 * providers, checked December 2026 (PokharaHost, WebHostNepal, WebsNP,
 * NepalCloud, BabalCloud). They are paid to the provider, not to me, so they
 * are shown as ranges. My own monthly services come from `MONTHLY_SERVICES`.
 */

interface CostItem {
  title: string;
  cost: string;
  text: string;
}

const monthly = (name: string) =>
  formatPrice(MONTHLY_SERVICES.find((item) => item.name === name)?.npr ?? 0);

const REQUIRED: CostItem[] = [
  {
    title: 'Domain name',
    cost: 'NPR 1,800–2,400 / year',
    text: 'A .com address, including 13% VAT. A .com.np domain is free for businesses registered in Nepal. Renewal is yearly, so check the renewal price, not just the first-year offer.',
  },
  {
    title: 'Hosting',
    cost: 'NPR 2,000–8,000 / year',
    text: 'Shared hosting is enough for most business websites. Busy sites and web apps need business or cloud hosting, which runs about NPR 15,000–60,000 a year.',
  },
  {
    title: 'SSL certificate (https)',
    cost: 'Free',
    text: 'The padlock in the browser. A free certificate is set up at launch and renews itself, so you never pay for a basic one.',
  },
];

const SHOPIFY_PLAN: CostItem = {
  title: 'Shopify plan (Shopify stores)',
  cost: 'US$29–39 / month',
  text: 'Shopify stores pay Shopify instead of buying hosting. The Basic plan is US$39 a month, or US$29 a month paid yearly. It includes hosting and SSL.',
};

const PAID_EXTRAS: CostItem = {
  title: 'Paid themes and apps',
  cost: 'Depends on the tool',
  text: 'Many stores run on free themes and plugins. A premium theme, a Shopify app or a paid WooCommerce plugin is only added when it earns its place.',
};

const OPTIONAL: CostItem[] = [
  {
    title: 'Website maintenance',
    cost: `${monthly('Basic maintenance')}–${monthly('Advanced maintenance')} / month`,
    text: 'Updates, backups, security checks, small text and image changes, and fixes when something breaks.',
  },
  {
    title: 'SEO',
    cost: `${monthly('Basic SEO')}–${monthly('Advanced SEO')} / month`,
    text: 'Ongoing work to bring more visitors from Google and AI search, with a monthly report.',
  },
  {
    title: 'Online payments',
    cost: 'Fee per payment',
    text: 'An eSewa, Khalti or Fonepay merchant account is free to open; the provider takes a small fee on each payment.',
  },
];

function CostCard({ item }: { item: CostItem }) {
  return (
    <article className="flex flex-col rounded-card border border-line bg-surface p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h4 className="font-display text-base font-semibold text-ink">{item.title}</h4>
        <p className="text-sm font-semibold text-accent">{item.cost}</p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
    </article>
  );
}

export function AfterLaunchCosts({ variant = 'web' }: { variant?: 'web' | 'platform' | 'store' }) {
  const isStore = variant === 'store';
  // Both the hub and the store page include Shopify stores, so both list the
  // Shopify plan and paid apps.
  const isPlatform = variant === 'platform' || isStore;
  const hostingTitle = isStore ? 'Hosting (WooCommerce and custom stores)' : 'Hosting (WordPress and WooCommerce)';
  const required = isPlatform
    ? REQUIRED.map((item) =>
        item.title === 'Hosting' ? { ...item, title: hostingTitle } : item,
      ).toSpliced(2, 0, SHOPIFY_PLAN)
    : REQUIRED;
  const optional = isPlatform ? [...OPTIONAL, PAID_EXTRAS] : OPTIONAL;

  return (
    <div className="mt-10">
      <h3 className="font-display text-h3 text-ink">
        {isStore ? 'What does an online store need after launch?' : 'What does a website need after launch?'}
      </h3>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        After launch, every {isStore ? 'online store' : 'website'} needs a domain name, hosting and an
        SSL certificate to stay online. In Nepal that costs about NPR 4,000–10,500 a year for a{' '}
        {isStore ? 'small WooCommerce store on shared hosting' : 'typical business website'}, paid to
        the provider on your own account.
        {isPlatform
          ? ' A Shopify store pays a monthly Shopify plan instead of hosting.'
          : ''}{' '}
        Maintenance and SEO are optional monthly services.
      </p>

      <p className="mt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
        Required to stay online
      </p>
      <div className={`mt-3 grid gap-4 ${isPlatform ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
        {required.map((item) => (
          <CostCard key={item.title} item={item} />
        ))}
      </div>

      <p className="mt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
        Optional, when you need them
      </p>
      <div className={`mt-3 grid gap-4 ${isPlatform ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
        {optional.map((item) => (
          <CostCard key={item.title} item={item} />
        ))}
      </div>

      <div className="mt-4 rounded-card border border-accent/30 bg-accent-soft p-5">
        <p className="text-sm leading-relaxed text-ink">
          <strong className="font-semibold">Yearly running cost, at minimum:</strong> domain
          (NPR 1,800–2,400) + shared hosting (NPR 2,000–8,000) = about{' '}
          <strong className="font-semibold">NPR 4,000–10,500 a year</strong>. The domain and
          hosting are registered in your name, so you own the website.
          {isPlatform
            ? ' For a Shopify store, add the Shopify plan (US$348 a year on yearly billing) in place of hosting.'
            : ''}
        </p>
        <p className="mt-2 text-xs text-muted">
          Domain and hosting prices are typical ranges from Nepali providers, checked December
          2026{isPlatform ? '; Shopify prices are from its public plans' : ''}. Each provider sets its
          own price.
        </p>
      </div>
    </div>
  );
}
