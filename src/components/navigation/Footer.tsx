import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SocialIcon } from '@/components/common/SocialIcon';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { footerNavigation } from '@/data/navigation';
import { identity } from '@/data/seo';
import { profile } from '@/data/profile';
import { mailtoUrl, socialLabels, telUrl, whatsappUrl } from '@/utils/links';
import type { Service, SocialLinks as SocialLinksType } from '@/types';

interface FooterProps {
  /**
   * The published services, in list order — the same `getServices()` read
   * `/services` renders its cards from, narrowed to the fields this
   * column shows. Passed down from the root layout because nothing below
   * `ConditionalChrome` can await a database read.
   *
   * This column used to hardcode five slugs, and the list had drifted from
   * the page it was supposed to mirror: it linked services `/services` no
   * longer listed, under titles the site's own rule keeps out of visible UI.
   * One source means the two cannot disagree again.
   */
  services: Pick<Service, 'slug' | 'title' | 'shortName'>[];
}

/**
 * Short display name for a service in this column.
 *
 * The full titles carry the page's keyword shape — "SEO Services in
 * Kathmandu", "Web Development Services" — and they keep it everywhere it
 * counts: the card, the H1 and the meta title. A footer column is navigation,
 * not a heading, and repeating "Services" and the location on every row reads
 * like ad copy rather than a menu.
 *
 * Only those two suffixes are stripped, location first (a title ending in
 * "…Kathmandu" never ends in "Services", so the order is what makes
 * "SEO Services in Kathmandu" land on "SEO"). Anything else passes through:
 * "AI Search Optimization" and "Meta Ads Management" are untouched, and a
 * future title with a different location suffix keeps it rather than being
 * guessed at.
 *
 * This derivation is the fallback: when the admin has set `short_name` on the
 * row, that wins — the label becomes editable in /admin without the title,
 * the H1 or the meta ever changing.
 */
function listServiceName(title: string): string {
  return title.replace(/ in (Kathmandu|Nepal)$/, '').replace(/ Services$/, '');
}

/** Technology pages listed under the services, by the role people search for. */
const PLATFORM_LINKS = [
  { href: '/technologies/shopify', label: 'Shopify Expert' },
  { href: '/technologies/woocommerce', label: 'WooCommerce Expert' },
  { href: '/technologies/wordpress', label: 'WordPress Expert' },
  { href: '/technologies/react', label: 'React Developer' },
  { href: '/technologies/nextjs', label: 'Next.js Developer' },
  { href: '/technologies/nodejs', label: 'Node.js Developer' },
  { href: '/technologies/laravel', label: 'Laravel Developer' },
];

export function Footer({ services }: FooterProps) {
  // Server component, so this is resolved at render time on the server — no
  // hydration mismatch, and it stops going stale the way a literal did.
  const year = new Date().getFullYear();

  const socials = Object.entries(profile.socialLinks).filter(
    ([, href]) => typeof href === 'string' && href.trim().length > 0,
  ) as Array<[keyof SocialLinksType, string]>;

  const telHref = telUrl(profile.whatsapp);
  const waHref = whatsappUrl(profile.whatsapp);

  return (
    <footer>
      {/*
        The CTA band.

        `.section-inverse` re-points every semantic token for its subtree, so
        the band is written with ordinary utilities — `text-muted` resolves to
        the band's own muted, `bg-accent` to coral. That is why the buttons
        below need no special-casing: inside the band `primary` is coral on
        deep navy (6.4:1) and `whatsapp` keeps its fixed brand colours.

        The redesign: the band gains a large watermark diamond (decorative,
        aria-hidden) anchored to its right edge and a hairline top rule, so the
        closing call to action has a shape of its own instead of being a plain
        colour block.

        It sits inside <footer> rather than above it so the page has one
        closing landmark, not two.
      */}
      <section className="relative overflow-hidden section-inverse">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-1/2 hidden h-72 w-72 -translate-y-1/2 rotate-45 rounded-[3rem] border border-inverse-line lg:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-6 top-1/2 hidden h-32 w-32 -translate-y-1/2 rotate-45 lg:block"
          style={{ backgroundColor: 'rgba(255, 122, 92, 0.1)' }}
        />
        <Container className="relative py-24 md:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="max-w-2xl text-h2">
                Let&apos;s find out what&apos;s holding your store back.
              </h2>
              <p className="measure mt-5 text-lead text-muted">
                Send over the store and the problem, and you&apos;ll get an honest read on
                which fix is worth making first — usually before anything is paid for.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              {waHref ? (
                <Button
                  href={waHref}
                  variant="whatsapp"
                  size="lg"
                  ariaLabel={`Message me on WhatsApp at ${profile.whatsapp}`}
                >
                  <WhatsAppIcon size={17} className="mr-2" aria-hidden />
                  WhatsApp
                </Button>
              ) : null}
              <Button href="/contact" variant="primary" size="lg" showArrow>
                Start a project
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <div className="border-t border-line">
        <Container className="pt-14 pb-10 md:pt-20 md:pb-12">
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.05fr]">
            <div className="md:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3.5">
                <Image
                  src={profile.avatar}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-control border border-line object-cover"
                />
                <div>
                  <Link
                    href="/"
                    className="inline-block py-1 font-display text-xl font-semibold transition-colors hover:text-accent"
                  >
                    {profile.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted">{identity.role}</p>
                  {/* The second line of the byline, navbar and footer only —
                      see `roleSecondary` in `src/data/seo.ts`. */}
                  <p className="text-sm text-muted">{identity.roleSecondary}</p>
                </div>
              </div>

              <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.7] text-muted">
                {profile.description}
              </p>

              {socials.length > 0 ? (
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {socials.map(([key, href]) => (
                    <li key={key}>
                      {/* The brand mark is the label. These used to render the
                          same external-link arrow for every network, so a row of
                          them was a row of identical circles — the aria-label
                          named them for screen readers and left everyone else
                          guessing. */}
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={socialLabels[key]}
                        className="flex h-11 w-11 items-center justify-center rounded-control border border-line-strong text-muted transition-all duration-200 hover:border-accent hover:bg-accent-soft hover:text-accent"
                      >
                        <SocialIcon network={key} />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <nav aria-label="Site">
              <p className="text-micro font-semibold uppercase tracking-[0.14em] text-faint">Site</p>
              <ul className="mt-4 flex flex-col">
                {footerNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      title={item.title}
                      className="-mx-2 block rounded-control px-2 py-2.5 md:py-1.5 text-[15px] text-muted transition-colors duration-200 hover:bg-subtle hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Services">
              <p className="text-micro font-semibold uppercase tracking-[0.14em] text-faint">Services</p>
              {services.length > 0 ? (
                <ul className="mt-4 flex flex-col">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        title={`${service.title} in ${profile.location}`}
                        className="-mx-2 block rounded-control px-2 py-2.5 md:py-1.5 text-[15px] text-muted transition-colors duration-200 hover:bg-subtle hover:text-accent"
                      >
                        {service.shortName ?? listServiceName(service.title)}
                      </Link>
                    </li>
                  ))}
                  {/* The ecommerce technology pages, linked site-wide: their
                      hiring queries ("Shopify expert in Nepal") are the most
                      commercial of the seven technology pages. */}
                  {PLATFORM_LINKS.map((platform) => (
                    <li key={platform.href}>
                      <Link
                        href={platform.href}
                        title={`${platform.label} in ${profile.location}`}
                        className="-mx-2 block rounded-control px-2 py-2.5 md:py-1.5 text-[15px] text-muted transition-colors duration-200 hover:bg-subtle hover:text-accent"
                      >
                        {platform.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </nav>

            <div>
              <p className="text-micro font-semibold uppercase tracking-[0.14em] text-faint">Get in touch</p>
              <div className="mt-4 flex flex-col gap-1">
                {telHref ? (
                  <a
                    href={telHref}
                    className="-mx-2 block rounded-control px-2 py-2.5 md:py-1.5 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-subtle hover:text-accent"
                  >
                    {profile.whatsapp}
                  </a>
                ) : null}
                {waHref ? (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Message ${profile.name} on WhatsApp`}
                    className="-mx-2 block rounded-control px-2 py-2.5 md:py-1.5 text-[15px] text-muted transition-colors duration-200 hover:bg-subtle hover:text-accent"
                  >
                    WhatsApp
                  </a>
                ) : null}
                {profile.email ? (
                  <a
                    href={mailtoUrl(profile.email) ?? undefined}
                    className="-mx-2 block rounded-control px-2 py-2.5 md:py-1.5 break-words text-[15px] text-muted transition-colors duration-200 hover:bg-subtle hover:text-accent"
                  >
                    {profile.email}
                  </a>
                ) : null}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Kathmandu%2C%20Nepal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-mx-2 block rounded-control px-2 py-2.5 md:py-1.5 text-[15px] text-muted transition-colors duration-200 hover:bg-subtle hover:text-accent"
                  aria-label={`View ${profile.location} service area on Google Maps`}
                >
                  {profile.location}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted">
              © {year} {profile.name}. All rights reserved.
            </p>
            {/* The target keyword as a literal, sentence case — not
                `identity.role` (title case) and not paired with the location.
                Kathmandu still appears in the contact column above, so the
                local signal is not lost by dropping it from this line. */}
            <p className="flex items-center gap-2.5 text-sm text-muted">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rotate-45 bg-marigold" />
              Ecommerce growth expert in Nepal
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
