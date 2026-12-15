import Link from 'next/link';
import type { ReactNode } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { MONTHLY_SERVICES, PACKAGES_BY_PLATFORM, formatPrice } from '@/data/platform-pricing';

/**
 * Sections only /services/website-developer-nepal renders (added 2026-12-15),
 * in the order a Nepali web development service page usually runs: what is
 * built, the technology, the process, then why hire. They target "website
 * developer in Nepal" and "web developer in Nepal" together.
 *
 * Server-rendered with no `Reveal`, so every heading and paragraph is in the
 * raw HTML for crawlers that do not run scripts. Prices come from the
 * published packages, so they cannot drift from the cost section or the
 * Offer schema.
 */

const web = PACKAGES_BY_PLATFORM.nextjs; // Basic, Professional, Custom, Advanced
const wordpressFrom = PACKAGES_BY_PLATFORM.wordpress[0].npr;
const storeFrom = PACKAGES_BY_PLATFORM.shopify[0].npr;
const maintenanceFrom = MONTHLY_SERVICES.find((item) => item.name === 'Basic maintenance')?.npr ?? 8000;

const linkClass = 'underline decoration-line underline-offset-2 transition-colors hover:text-ink';

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-14 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <SectionLabel label={label} />
      </div>
      <div className="min-w-0 lg:col-span-8 lg:col-start-5">{children}</div>
    </div>
  );
}

const SERVICES: Array<{ title: string; text: string; from?: number; link?: { href: string; label: string } }> = [
  {
    title: 'Business websites',
    text: 'Websites for service companies, consultancies and local businesses that need calls, WhatsApp messages and form enquiries: up to five pages, a contact form, basic SEO and launch.',
    from: web[0].npr,
  },
  {
    title: 'WordPress websites',
    text: 'For teams that want to edit pages, update prices and publish posts themselves, on a theme customised to your brand, with forms, WhatsApp and tracking.',
    from: wordpressFrom,
    link: { href: '/technologies/wordpress', label: 'WordPress in detail' },
  },
  {
    title: 'React and Next.js websites',
    text: 'Custom-designed sites of 10–15 pages that load fast on mobile data, with a blog or CMS, analytics and speed work, for when design, speed or integrations matter most.',
    from: web[1].npr,
    link: { href: '/technologies/nextjs', label: 'Next.js in detail' },
  },
  {
    title: 'Custom web applications',
    text: 'Booking systems, dashboards and portals with user accounts, a database, integrations and payments, built with Next.js, Node.js or Laravel.',
    from: web[2].npr,
    link: { href: '/work/resthru', label: 'See the Resthru restaurant system' },
  },
  {
    title: 'Travel, hotel and booking websites',
    text: 'Package and room pages, enquiry forms and WhatsApp booking for tour companies, hotels and serviced apartments.',
    link: { href: '/work/trip-zone', label: 'See Trip Zone Travel & Tours' },
  },
  {
    title: 'Landing pages',
    text: 'Single pages for Google Ads, Meta Ads and launches, with one clear call to action, a WhatsApp button and conversion tracking set up before the ads go live.',
  },
];

const TECH: Array<{ group: string; items: Array<{ name: string; href?: string }> }> = [
  {
    group: 'Frontend',
    items: [
      { name: 'React', href: '/technologies/react' },
      { name: 'Next.js', href: '/technologies/nextjs' },
      { name: 'TypeScript' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Node.js', href: '/technologies/nodejs' },
      { name: 'Laravel and PHP', href: '/technologies/laravel' },
      { name: 'PostgreSQL and MySQL' },
      { name: 'REST APIs' },
    ],
  },
  {
    group: 'CMS',
    items: [{ name: 'WordPress', href: '/technologies/wordpress' }, { name: 'A custom admin panel' }],
  },
  {
    group: 'Payments and messages',
    items: [{ name: 'eSewa' }, { name: 'Khalti' }, { name: 'Fonepay' }, { name: 'WhatsApp' }],
  },
  {
    group: 'Tracking and SEO',
    items: [{ name: 'GA4' }, { name: 'Google Search Console' }, { name: 'Meta Pixel' }, { name: 'Schema markup' }],
  },
  {
    group: 'Hosting',
    items: [{ name: 'Vercel' }, { name: 'Shared hosting in your name' }],
  },
];

const STEPS: Array<{ title: string; text: string }> = [
  {
    title: 'Call and written scope',
    text: 'A short call about what the site has to do and who it is for, then a written scope with the pages, features, timeline and a fixed price.',
  },
  {
    title: 'Structure and wireframes',
    text: 'The page list and a wireframe of each key page, built around what visitors need to find and the enquiry you want them to send.',
  },
  {
    title: 'Design you approve',
    text: 'A design in your brand for mobile and desktop. You review and approve it before any code is written.',
  },
  {
    title: 'Development',
    text: 'The site is built on WordPress, React or Next.js with clean page addresses, titles, headings, schema and fast-loading images from the start.',
  },
  {
    title: 'Testing on real devices',
    text: 'Checks on real phones and browsers, with every form, WhatsApp button and tracking event tested before launch.',
  },
  {
    title: 'Launch and handover',
    text: 'The site goes live with a sitemap, Google Search Console and GA4 in place, then you get every login and a support window for fixes.',
  },
];

/** Service types and technology. Rendered after the proof block. */
export function WebsiteDeveloperServices() {
  return (
    <>
      <Row label="Services">
        <section>
          <h2 className="max-w-2xl font-display text-h3">Web development services in Nepal: what I build</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            As a web developer in Nepal, I plan, design and build each of these myself, so you deal with one
            person from the first call to launch.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {SERVICES.map((item) => (
              <li key={item.title} className="flex flex-col rounded-card border border-line bg-surface p-5">
                <h3 className="font-display text-base font-semibold leading-tight text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                {item.from || item.link ? (
                  <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-4 text-xs">
                    {item.from ? (
                      <span className="text-muted">
                        From <strong className="font-semibold text-ink">{formatPrice(item.from)}</strong>
                      </span>
                    ) : null}
                    {item.link ? (
                      <Link href={item.link.href} className={`text-muted ${linkClass}`}>
                        {item.link.label}
                      </Link>
                    ) : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted">
            Selling products online? Online stores start from {formatPrice(storeFrom)} and are a separate
            service: see{' '}
            <Link href="/services/web-development" className={linkClass}>
              ecommerce website developer in Nepal
            </Link>
            .
          </p>
        </section>
      </Row>

      <Row label="Technology">
        <section>
          <h2 className="max-w-2xl font-display text-h3">Technology I use</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            The platform follows how you will run the site: WordPress when your team edits it, React and Next.js
            when it has to be fast, custom or connected to other systems.
          </p>
          <dl className="mt-6 grid max-w-2xl gap-x-6 gap-y-4 sm:grid-cols-2">
            {TECH.map((row) => (
              <div key={row.group} className="border-t border-line pt-3">
                <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">{row.group}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink">
                  {row.items.map((tech, index) => (
                    <span key={tech.name}>
                      {index > 0 ? ', ' : null}
                      {tech.href ? (
                        <Link href={tech.href} className={linkClass}>
                          {tech.name}
                        </Link>
                      ) : (
                        tech.name
                      )}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </Row>
    </>
  );
}

/** The build process and reasons to hire. Rendered before the long-form body. */
export function WebsiteDeveloperProcess({ timeline }: { timeline?: string }) {
  const reasons: ReactNode[] = [
    'You work directly with the developer: no account manager, and nothing lost between a designer and a coder.',
    `A fixed price in writing before work starts, from ${formatPrice(web[0].npr)}.`,
    'Your domain, hosting and accounts in your name, with full admin access at launch.',
    'SEO-ready from day one: titles, headings, schema and a sitemap built in, not added later.',
    'Pages tested on a real phone on mobile data, not only on a fast office connection.',
    'Enquiries sent to WhatsApp and the right inbox, and tracked in GA4.',
    <>
      Live sites you can open before you pay anything:{' '}
      <Link href="/work" className={linkClass}>
        see the case studies
      </Link>
      .
    </>,
    `Support after launch, with maintenance plans from ${formatPrice(maintenanceFrom)} a month.`,
  ];

  return (
    <>
      <Row label="Process">
        <section>
          <h2 className="max-w-2xl font-display text-h3">My website development process, step by step</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-card border border-line bg-surface p-5">
                <span
                  aria-hidden
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-semibold text-accent"
                >
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-semibold leading-tight text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          {timeline ? (
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">
              Most business websites take {timeline} from the first call to launch, depending on the number of
              pages and how quickly content and feedback arrive.
            </p>
          ) : null}
        </section>
      </Row>

      <Row label="Why Hire Me">
        <section>
          <h2 className="max-w-2xl font-display text-h3">Why hire me as your web developer in Nepal?</h2>
          <ul className="mt-6 flex max-w-2xl flex-col gap-3">
            {reasons.map((reason, index) => (
              <li key={index} className="flex items-start gap-3 leading-relaxed text-muted">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl leading-relaxed text-ink">
            Tell me what your website has to do and I will reply with a written scope and a fixed quote.{' '}
            <Link href="/contact" className={linkClass}>
              Get a free quote
            </Link>
            .
          </p>
        </section>
      </Row>
    </>
  );
}
