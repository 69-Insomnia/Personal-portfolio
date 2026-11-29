# SEO Audit — dipendraguragain.tech

**Date:** 2026-11-29 (previous audit: 2026-11-26, score 69)
**Business type:** Personal brand / freelance ecommerce, SEO & marketing consultant (Kathmandu, Nepal) — service-area business
**Pages crawled:** 52 (full sitemap) + new `/services/ecommerce-marketing`
**Overall SEO Health Score: 78/100** (+9)

| Category | Weight | Score |
|---|---|---|
| Technical SEO | 22% | 88 |
| Content Quality (E-E-A-T) | 23% | 70 |
| On-Page SEO | 20% | 72 |
| Schema / Structured Data | 10% | 88 |
| Performance (CWV) | 10% | 85* |
| AI Search Readiness (GEO) | 10% | 60 |
| Images | 5% | 85 |

\*Lab measurement only (desktop, in-browser). PageSpeed Insights API quota was exhausted; no mobile or CrUX field data this run.

## Top 5 issues

1. **Keyword cannibalisation — "Ecommerce Marketing Expert in Nepal" (Critical).** Three URLs target it: `/services/digital-marketing` (H1 *and* title lead), the new `/services/ecommerce-marketing` (H1 + title), and the homepage keyword list. Google will pick one or rotate them, and neither ranks well. One page must own the term.
2. **Weak off-site entity / brand signals (High, GEO).** A web search for "Dipendra Guragain" + ecommerce returns unrelated people with the same name (a Texas store manager, TikTok accounts) and the DrillThru team page — not this site. AI engines need third-party corroboration to cite a person as "the expert".
3. **SERP page-type mismatch (High, SXO).** "ecommerce expert in Nepal" results are ~all agency service pages (NepTechPal, Babal Ecommerce, Kathmandu Infotech, Web Creation Nepal) and a freelancer, Kokil Thapa. Pages that win show named clients, platform + gateway specifics and pricing. The service pages do this; the homepage still reads as a bio.
4. **22 of 52 titles exceed ~60 characters (Medium).** They will truncate in Google. Worst: digital-marketing (72), woocommerce (71), nextjs (71), laravel (70), whatsapp-booking-site (70).
5. **`www.dipendraguragain.tech` does not resolve (Medium).** Anyone typing www gets a DNS error instead of a redirect.

## Quick wins
- Resolve the cannibalisation (see Action Plan #1) — code-only, < 1 hour.
- Add `www` CNAME on Vercel → 308 to apex.
- Shorten the 22 long titles (drop the second keyword after the pipe on technology pages).
- Give the 260px author photo on blog posts `alt="Dipendra Guragain"` (currently `alt=""`; it's an E-E-A-T signal, not decoration).
- Link `/technologies/{react,nextjs,nodejs,laravel}` from somewhere other than the footer/hub — only 4 internal inlinks each.

## Technical SEO — 88
**Works:** robots.txt allows Google, Bing and all major AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…), blocks `/admin`. Sitemap: 52 URLs + the new page, fresh `lastmod`s. All pages 200, self-canonical, `index, follow`. HTTP→HTTPS 308, trailing-slash 308, real 404s. HSTS (2y, includeSubDomains), nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy. Server-rendered on Vercel (prerendered/ISR).
**Findings:** www not resolving (Medium). Homepage HTML is 436 KB (large RSC payload; Medium — trim inline data). IndexNow script exists; confirm it runs after deploys (Low).

## Content Quality — 70
**Works:** Testimonials now on the homepage (previous audit's #3 issue fixed). Strong first-hand detail on case studies (resthru, nano-store, drillthru). Service pages 850–3,500 words with question-shaped H2s. Blog posts 650–4,200 words with FAQs.
**Findings:**
- Thin-ish: `/work` index (380 words), `/blog/ecommerce-one-system` (653), `/work/resthru` (629), `/blog/geo-vs-seo…` (726). Medium.
- Heavy repetition of "ecommerce expert/specialist in Nepal/Kathmandu" across home, about, services, llms.txt. Reads as keyword-led; Medium.
- `/technologies/{react,nextjs,nodejs,laravel}` are near-template pages (134 KB each, ~1,050 words, same structure). Low-Medium thin/duplicate risk.

## On-Page SEO — 72
**Works:** Exactly one H1 on every page, no duplicate titles, all meta descriptions 141–169 chars, OG images everywhere.
**Findings:** Cannibalisation (Critical, above). 22 long titles (Medium). Low internal inlinks for 4 technology pages and two blog posts (`restaurant-qr-ordering-system-nepal`, `how-to-grow-ecommerce-business`, `best-ecommerce-marketing-for-small-businesses-2026` — 2 inlinks each). Medium.

## Schema — 88
**Works:** Site-wide Person + ProfessionalService + WebSite with `sameAs` (Facebook, GitHub, Instagram, LinkedIn). Service + Offer + PriceSpecification + OfferCatalog on service pages; BlogPosting + FAQPage on posts; CreativeWork on case studies; BreadcrumbList everywhere; zero JSON-LD parse errors. The duplicate/conflicting Service issue from 26 Nov is fixed (extra `Service` nodes are now OfferCatalog items).
**Findings:** No `Review`/`AggregateRating` for the visible testimonials (Low — only add if they're genuine and attributable). Case studies could use `Article` with `author` instead of bare `CreativeWork` (Low).

## Performance — 85 (lab)
Live homepage, desktop: **LCP 0.73 s** (hero paragraph), **CLS 0.035**, TTFB 367 ms, 0 long tasks, 259 KB JS over 15 scripts, third parties: GTM + GA only. The 8 s LCP from the last audit is fixed.
**To do:** re-run PSI mobile when quota resets; trim the 436 KB homepage HTML.

## Images — 85
All content images have alt text. `alt=""` is used on decorative logos and avatars (correct), except the author photo on blog posts, which should be named.

## AI Search Readiness (GEO) — 60
**Works:** All AI crawlers allowed; `/llms.txt` and `/llms-full.txt` generated from live data; answer-first 134–167-word service intros; FAQPage everywhere.
**Findings:**
- No third-party corroboration (High): no Google Business Profile reference, no directory/listicle mentions (e.g. kokil.com.np-style "developers in Nepal" lists), no YouTube/Reddit/Medium presence, and the name collides with other people.
- `sameAs` lacks a Google Business Profile, Clutch/Upwork/Fiverr or a Wikidata entry (Medium).
- llms.txt intro is the same keyword sentence as the homepage (Low).

## Sources (SERP / brand checks)
- [NepTechPal](https://neptechpal.com.np/services/ecommerce-development-nepal), [Babal Ecommerce](https://www.babalecommerce.com/), [Kathmandu Infotech](https://kathmanduinfotech.com/services/e-commerce-development-service-in-nepal), [Web Creation Nepal](https://www.webcreationnepal.com/ecommerce-solution.html), [Kokil Thapa](https://kokil.com.np/blog/ecommerce-developers-in-nepal)
- Brand search: [DrillThru](https://www.drillthru.tech/), [KXII news (unrelated namesake)](https://www.kxii.com/content/news/Surveillance-video-shows-man-robbing-store-manager-at-knifepoint-493197971.html)
