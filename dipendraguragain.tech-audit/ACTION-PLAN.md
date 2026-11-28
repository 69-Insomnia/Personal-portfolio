# Action Plan — dipendraguragain.tech

## Phase 1: Critical Fixes (Week 1)

1. **Fix LCP animation gate.** Remove/alter the framer-motion opacity fade-in on the hero heading/paragraph so it paints immediately (CSS-only animation with `animation-fill-mode` defaulting to visible, or drop entrance animation on the LCP candidate entirely). Expected: LCP 8.0s → 1–2s.
2. **Fix duplicate Service schema on `/services/seo-services`.** Remove the sparse conflicting block; keep one canonical `Service` with consistent name/price. Likely source: `src/data/services.ts`.
3. **Decide on page-type strategy for buyer-intent queries.** Either (a) restructure the homepage to foreground case studies, platforms/gateways (Shopify, WooCommerce, eSewa, Khalti), and a clear "Get a Quote" CTA, or (b) build a dedicated `/services` landing page that matches agency-style intent while keeping the personal bio for recruiter/branding traffic.

## Phase 2: High-Impact Improvements (Weeks 2–3)

1. Add 3–5 named client testimonials/quotes (even a permissioned WhatsApp screenshot) to home, services, and the case study page.
2. Reduce main-thread JS work: drop legacy polyfills (`Array.prototype.at/flat`), target modern browsers in build config. Defer GA/GTM loading via `next/script` `afterInteractive`/`lazyOnload`.
3. Differentiate `/` and `/about` titles/meta descriptions to remove cannibalization.
4. Add `CollectionPage`/`ItemList` schema to `/work` and `/blog` index pages; add intro copy (100–150 words) to both — currently thin (69 and 54 words).
5. Publish 2–3 short YouTube walkthroughs of case studies and engage authentically in relevant Reddit communities (r/ecommerce, r/SEO) to build off-site citation signals.
6. Fix invalid `dateCreated` format (use full ISO 8601) and align `Person.jobTitle` consistently across pages.

## Phase 3: Content & Authority (Month 2)

1. Add dated, sourced framing to all case-study stats (e.g., "grew from X to 15,000+ monthly organic visits between [date range], per Google Search Console").
2. Reframe key H2s as direct-answer, question-based headings for AI citability (e.g., "Who is Dipendra Guragain?", "What does an ecommerce growth expert do?").
3. Add Google/Meta Ads certifications if held; cross-link LinkedIn and any press/guest-post mentions.
4. Add standard trust markers: Privacy Policy link, business registration reference if formal, footer trust signals.
5. Diversify repeated "ecommerce specialist/expert in Nepal/Kathmandu" phrasing across home/about to reduce density.

## Phase 4: Monitoring & Iteration (Ongoing)

1. Re-run Lighthouse/CrUX after the LCP fix ships to confirm field data improvement.
2. Implement IndexNow protocol for faster Bing/Yandex indexing of new blog posts.
3. Track SERP movement for target queries after Phase 1 page-type decision; re-run SXO analysis in 4–6 weeks.
4. Add `Review`/`AggregateRating` schema once testimonials are collected.
