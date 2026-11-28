# SEO Re-Audit — dipendraguragain.tech (2026-11-26, v2)

**Overall SEO Health Score: ~64/100** (down from 69/100 — see Critical Finding below; the drop is almost entirely explained by it, not by new damage)

## Critical Finding: Today's engineering fixes are not deployed

Verified by diffing live HTML against the working tree: `git status` shows `src/sections/Hero/index.tsx`, `src/components/ui/RevealText.tsx`, `src/app/globals.css`, and every retargeted service page's logic as **modified but uncommitted** (last commit `5091897`, 2026-11-22). The production site at dipendraguragain.tech is still running the pre-fix code.

Concretely, right now, in production:
- The homepage hero and every page's `<h1>` (via `RevealText`) still ship `style="transform:translateY(115%)"` / `opacity:0` in the raw HTML — the exact JS-hydration-gated LCP bug, unfixed.
- `/services/web-development`'s `WebPage` schema still says "Web Development" (not even the old H1) — the `pageNode.name = pageTitle` fix never shipped.
- Performance re-test: LCP improved 8.0s → ~5.8-6.0s (~27%, real but partial — still "Poor," a ~4s gap is unaccounted for, possibly web-font blocking) — but note this number came from testing the live site, which doesn't even have the full CSS fix deployed, so the real number once deployed should be better still.

**What IS live** (because Postgres is shared between dev and prod, independent of Vercel deploys): all `seo_meta` content — titles, meta descriptions, FAQs, keywords, AI-answers — for `/services/digital-marketing`, `/services/ecommerce-growth`, `/services/web-development`; the three 308 redirects (verified working); `services.ts` title/description sync.

**This means**: the keyword targeting work is live. The performance, schema-consistency, and animation fixes are not, and won't help rankings or AI-crawlers at all until deployed.

## New regressions introduced this session (content audit, schema audit)

1. **Keyword-stuffed, near-duplicate FAQs** on `/services/digital-marketing` and `/services/ecommerce-growth` — e.g. four FAQs that are really one question with "expert/specialist" and "Nepal/Kathmandu" swapped. Reads as generated, not genuine.
2. **The exact same question asked twice** on `/services/ecommerce-growth` — once as an H2, once as an FAQ.
3. **My own intro paragraph on `/services/ecommerce-growth`** repeats "ecommerce growth expert... ecommerce specialist..." back-to-back — denser than the phrasing the original audit flagged as a problem.
4. **A pre-existing duplicate/conflicting `Service` schema block**, already known on `/services/seo-services` (NPR 15,000 vs 45,000), now also confirmed present on `/services/ecommerce-growth` (NPR 60,000 vs 45,000) — this was likely already there, just not checked before.
5. **`serviceType` override never wired up for ecommerce-growth** — I set it via direct SQL in `custom_json_ld`, but never added the `isEcommerceGrowth ? {serviceType: ...} : {}` spread into `serviceNode(service)` the way `digital-marketing` has it, so the primary `Service` node doesn't carry it.

## Unresolved from the original (2026-11-26) audit — still true

- No testimonials, reviews, or third-party validation anywhere (Authoritativeness 35/100, unchanged)
- No off-site authority (zero presence in Common Crawl's web graph — confirmed by this round's backlink check; no YouTube/Reddit/LinkedIn)
- Title cannibalization between `/` and `/about` (both lead with "Ecommerce Expert in Nepal")
- `nano-store-ecommerce-seo` invalid `dateCreated` ("2026" not ISO 8601)
- `/work` and `/blog` missing `CollectionPage`/`ItemList` schema
- Digital-marketing page's page-scoped `Person` node has a `jobTitle` inconsistent with the site-wide one
- IndexNow not implemented

## Genuine wins confirmed

- Blog rewrite of `/blog/how-to-grow-ecommerce-in-nepal-2026` is a real, non-cosmetic improvement — scannable structure, acronyms explained, dated sources, honest hiring-checklist content
- FAQ content on the three retargeted service pages (despite point 1-2 above) does successfully hit the question-based, direct-answer format AI engines extract — GEO audit confirms this
- `llms.txt` correctly reflects the new positioning, no drift
- Sitemap structurally valid, retired URLs correctly excluded
- SXO: the mismatch is not uniform — `/services/digital-marketing` is actually well-aligned with its SERP (dominated by solo consultants); `/services/web-development` is the one with a real HIGH-severity type mismatch (SERP is ~90%+ agency/company pages, zero solo freelancers)
- Visual/mobile: no regressions from the animation change, renders correctly on all viewports — but a **pre-existing** bug found: the floating WhatsApp button overlaps the specs table on all three service pages on mobile

## Immediate action plan

### Phase 0 — Before anything else
1. **Review, commit, and deploy** the uncommitted working tree (Hero/RevealText/globals.css performance fix, the three service-page H1/schema fixes, blog rewrite). Nothing else in this report matters for real users or crawlers until this ships.

### Phase 1 — Critical/High (this week)
2. Fix the duplicate/conflicting `Service` schema block on `/services/seo-services` and `/services/ecommerce-growth`.
3. Wire up the missing `serviceType` override for `/services/ecommerce-growth`.
4. Rewrite the keyword-permutation FAQs on digital-marketing/ecommerce-growth into genuinely distinct questions; remove the duplicate H2+FAQ question on ecommerce-growth.
5. Fix the WhatsApp button / specs-table overlap on mobile.
6. Profile the ~4s unattributed LCP gap (likely font loading) once deployed.

### Phase 2 — Medium (this month)
7. Differentiate `/` vs `/about` titles to end the cannibalization.
8. Fix `nano-store` `dateCreated`, the DM page's `Person.jobTitle` mismatch.
9. Add `CollectionPage`/`ItemList` to `/work` and `/blog`.
10. Close the internal-linking gap the cluster audit found: zero blog posts link to `/services/ecommerce-growth` or `/services/web-development` — add links from the existing ecommerce guide now, before writing anything new.
11. Decide on `/services/web-development`'s real page-type mismatch — either add portfolio/case-study proof (multiple built stores, not one bio) or accept the freelancer positioning and double down on the "work directly with the builder, not an agency" angle the FAQ already states.

### Phase 3 — Ongoing
12. The single highest-leverage lever across every audit round: **build off-site authority** (testimonials, YouTube, Reddit, LinkedIn, directory listings). On-page work is close to maxed out; nothing else moves rankings as much as this would.
