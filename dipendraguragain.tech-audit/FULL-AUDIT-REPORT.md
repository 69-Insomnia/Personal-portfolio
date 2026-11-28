# SEO Audit — dipendraguragain.tech

**Date:** 2026-11-26
**Business type:** Personal brand / freelance ecommerce & SEO consultant (Kathmandu, Nepal)
**Overall SEO Health Score: 69/100**

| Category | Weight | Score |
|---|---|---|
| Technical SEO | 22% | 86/100 |
| Content Quality (E-E-A-T) | 23% | 61/100 |
| Schema / Structured Data | 10% | 75/100 |
| Performance (CWV) | 10% | 42/100 |
| AI Search Readiness (GEO) | 10% | 72/100 |
| **Search Experience (SXO, overlay)** | — | **47/100** |

## Top 5 Critical / High Issues

1. **LCP is 8.0s (Critical, Performance).** The hero headline/paragraph is the LCP element, but it's gated behind a framer-motion fade-in that blocks paint until JS hydrates. Fixing this is the single highest-leverage change on the site — projected to cut LCP to 1–2s.
2. **Page-type mismatch vs. search intent (Critical, SXO).** The SERP for "ecommerce expert/specialist in Nepal/Kathmandu" is ~80% dominated by agency pages with named clients, platform/gateway specifics (Shopify, WooCommerce, eSewa, Khalti) and a directory listing. The current homepage is a personal bio/portfolio page, which under-serves buyer-intent searchers.
3. **No third-party authority signals (High, Content).** Zero testimonials, client quotes, press mentions, or certifications across all 8 pages reviewed. This is the weakest E-E-A-T pillar (Authoritativeness: 35/100).
4. **Duplicate/conflicting Service schema on `/services/seo-services` (High, Schema).** Two conflicting `Service` blocks with different names and prices (15,000 vs 45,000) on the same page — confuses parsers and AI crawlers.
5. **No off-site brand footprint for AI citation (Critical, GEO).** No discoverable YouTube/Reddit/LinkedIn/Wikipedia presence feeding third-party corroboration — on-page schema alone can't substitute for this.

## Category Detail

### Technical SEO (86/100) — see `findings/technical.md`
No critical/high issues. robots.txt, sitemap, canonicals, security headers, SSR rendering, URL structure, and mobile-friendliness all pass. Medium: title cannibalization between `/` and `/about`; IndexNow protocol not implemented.

### Content Quality / E-E-A-T (61/100) — see `findings/content.md`
Genuine first-hand experience signals (named projects, specific metrics) are a strength. Weakest areas: no testimonials/external validation, repetitive "ecommerce specialist in Nepal/Kathmandu" phrasing across home/about, thin `/work` and `/blog` index pages, stats lack dates/sources.

### Schema / Structured Data (75/100) — see `findings/schema.md`
Strong baseline (`Person`, `WebSite`, `ProfessionalService`, `Service`, `OfferCatalog`, `BreadcrumbList` present sitewide). Issues: duplicate conflicting Service block, invalid `dateCreated` format, inconsistent `jobTitle` across pages, missing `CollectionPage`/`ItemList` on `/work` and `/blog` indexes.

### Performance / Core Web Vitals (42/100 — Poor) — see `findings/performance.md`
Lab Lighthouse (mobile, throttled): LCP 8.0s (Poor), TBT 600ms, CLS 0 (Good), page weight 849KiB (Good), TTFB 121–373ms (Good). The entire LCP delay is attributable to animation-gated paint, not network/resource weight.

### AI Search Readiness / GEO (72/100) — see `findings/geo.md`
All major AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, etc.) explicitly allowed. llms.txt present and well-formed. Pages are server-rendered with clean extractable text. Gaps: marketing-style H2 headings instead of question-based ones, stats lack dated/sourced framing, no off-site authority footprint.

### Search Experience / SXO (47/100, overlay) — see `findings/sxo.md`
Critical page-type mismatch: target queries expect agency-style proof (client portfolio, platform/gateway specifics, "get a quote" CTA); current page is a personal bio. Persona scoring: potential client 40/100, casual browser/recruiter 63/100.
