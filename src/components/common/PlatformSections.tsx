import { PlatformLogo } from '@/components/common/PlatformLogo';
import { PACKAGES_BY_PLATFORM, formatPrice } from '@/data/platform-pricing';
import { techBlocks } from '@/data/platform-services';

/**
 * Compact summary cards, then one detailed section per platform.
 *
 * Server-rendered with no animation wrapper, so the full text is in the raw
 * HTML for crawlers that do not run scripts. The cards link to the sections
 * by anchor.
 */
export function PlatformCards({ group }: { group?: 'web' }) {
  const blocks = techBlocks.filter((block) => block.group === group);
  /*
   * On /services/web-development the "React / Next.js / Node.js / Laravel
   * developer in Nepal" phrases are the head terms of the technology pages, so
   * as H2s they made the ecommerce page compete with them. There they are a
   * plain label; the link to each technology page carries the phrase instead.
   */
  const Eyebrow = group === 'web' ? 'p' : 'h2';
  return (
    <div
      className={`mt-12 grid gap-3 border-t border-line pt-12 sm:grid-cols-2 ${blocks.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
    >
      {blocks.map((block) => (
        <a
          key={block.id}
          href={`/technologies/${block.id}`}
          className="group flex flex-col rounded-card border border-line bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-md"
        >
          <div className="flex items-center gap-3">
            <PlatformLogo id={block.id} className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              {/* The keyword phrase is the heading; the visual order is unchanged. */}
              <Eyebrow className="font-mono text-[0.5625rem] font-medium uppercase leading-tight tracking-[0.1em] text-accent">
                {block.eyebrow}
              </Eyebrow>
              <p className="mt-0.5 font-display text-base font-semibold leading-tight text-ink">
                {block.title}
              </p>
            </div>
          </div>
          <p className="mt-3 text-[0.8125rem] leading-snug text-muted">{block.summary}</p>
          <ul className="mt-3 flex flex-col gap-1">
            {block.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2 text-xs leading-snug text-muted">
                <span aria-hidden className="text-accent">✓</span>
                {point}
              </li>
            ))}
          </ul>
          <span className="mt-3 text-xs text-muted">
            From <strong className="font-semibold text-ink">{formatPrice(PACKAGES_BY_PLATFORM[block.id]?.[0]?.npr ?? 40000)}</strong>
          </span>
          <span className="mt-1 text-xs font-semibold text-ink transition-colors group-hover:text-accent">
            Read the full page →
          </span>
        </a>
      ))}
    </div>
  );
}
