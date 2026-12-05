import Link from 'next/link';
import type { ProofItem } from '@/data/service-proof';

/**
 * Results from real projects, shown on service pages that have them.
 * Server-rendered without Reveal so crawlers see the figures.
 */
export function ServiceProof({ items, currentPath }: { items: ProofItem[]; currentPath: string }) {
  if (items.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <article
          key={item.value + item.href}
          className="flex flex-col rounded-card border border-line bg-surface p-5"
        >
          <p className="font-display text-2xl font-semibold text-accent">{item.value}</p>
          <p className="mt-1.5 text-sm leading-snug text-ink">{item.label}</p>
          {item.href === currentPath ? (
            <p className="mt-auto pt-3 text-xs text-muted">{item.source}</p>
          ) : (
            <Link
              href={item.href}
              className="mt-auto pt-3 text-xs text-muted underline decoration-line underline-offset-2 transition-colors hover:text-ink"
            >
              {item.source}
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
