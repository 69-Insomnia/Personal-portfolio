import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_ANCHORS, type ServiceAnchor } from '@/data/service-anchors';
import { techBlocks } from '@/data/platform-services';

/**
 * A card of internal links to service pages (and, via `techIds`, technology
 * pages), each using the page's target phrase as its anchor text. Server-rendered and not wrapped in Reveal, so the
 * links are in the raw HTML for crawlers.
 */
export function KeywordLinks({
  slugs,
  techIds = [],
  title = 'Related services',
  className = '',
  overrides = {},
}: {
  slugs: string[];
  techIds?: string[];
  /** Per-page anchor and note for a slug, where the default anchor fits the linked page but not this one. */
  overrides?: Record<string, ServiceAnchor>;
  title?: string;
  className?: string;
}) {
  const items = [
    ...slugs.flatMap((slug) => {
      const anchor = overrides[slug] ?? SERVICE_ANCHORS[slug];
      return anchor ? [{ href: `/services/${slug}`, ...anchor }] : [];
    }),
    ...techIds.flatMap((id) => {
      const block = techBlocks.find((item) => item.id === id);
      return block ? [{ href: `/technologies/${id}`, anchor: block.eyebrow, note: block.summary }] : [];
    }),
  ];
  if (items.length === 0) return null;

  return (
    <nav
      aria-label={title}
      className={`rounded-card border border-line bg-surface px-4 py-5 sm:p-6 ${className}`}
    >
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">
        {title}
      </p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group inline-flex items-start gap-1 font-semibold text-ink underline decoration-line underline-offset-2 transition-colors hover:text-accent"
            >
              {item.anchor}
              <ArrowUpRight size={14} aria-hidden className="mt-1 shrink-0" />
            </Link>
            <p className="mt-0.5 text-sm leading-snug text-muted">{item.note}</p>
          </li>
        ))}
      </ul>
    </nav>
  );
}
