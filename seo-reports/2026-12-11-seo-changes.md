# SEO changes: 11 December 2026

Everything below is live on dipendraguragain.tech. Old database rows are backed up in `docs/backups/`.

## 1. SEO services page (most important)

Target keywords: **ecommerce SEO expert in Nepal**, **ecommerce SEO expert in Kathmandu**.

| What | Before | After |
|---|---|---|
| Keyword list | 26 broad terms (SEO consultant, SEO freelancer, website SEO services…) | 6 focused terms: Ecommerce SEO Expert in Nepal / Kathmandu, plus a "Best" and a "Hire" version of each |
| New section | none | "How do you choose the best ecommerce SEO expert in Nepal?" (Nano Store proof, how hiring works) |
| Google description | Ecommerce SEO expert in Nepal: technical SEO, product and category pages… | **Hire an ecommerce SEO expert in Kathmandu:** technical SEO, product pages and content that grew Nano Store to 15,000+ monthly visits. From NPR 15,000. |
| Share title (WhatsApp, LinkedIn, Facebook) | SEO Specialist in Kathmandu \| Dipendra Guragain, Nepal | Ecommerce SEO Expert in Kathmandu, Nepal \| Dipendra Guragain |
| Share description | General SEO text | Ecommerce SEO + Nano Store result |
| Google Business Profile paragraph | "ranking in the map pack … needs a Google Business Profile" | Removed |

Commits: `a6ce225`, `89363d1`.

## 2. Share titles fixed on other pages

These showed old titles when the link was shared.

| Page | Before | After |
|---|---|---|
| /services/google-ads | Google Ads Management in Kathmandu | Google Ads Expert in Kathmandu, Nepal \| Dipendra Guragain |
| /services/meta-ads | Meta Ads Management Specialist | Meta Ads Expert in Kathmandu, Nepal \| Dipendra Guragain |
| /blog/best-ecommerce-marketing-for-small-businesses-2026 | 10 Best E-commerce Marketing Strategies for Small Businesses | Ecommerce Marketing in Nepal: 10 Small Business Strategies |

## 3. Descriptions shortened (were cut off in Google)

| Page | Before | After |
|---|---|---|
| /about | 161 characters | 154 |
| /technologies/woocommerce | 165 | 146 |
| /work/resthru | 243 (cut off with "…") | 157 |
| /work/digital-store | 213 (cut off with "…") | 159 |
| /blog/esewa-khalti-payment-integration-guide | 166 | 154 |
| /blog/ecommerce-seo-checklist-nepal | 162 | 151 |

## 4. Titles shortened

| Page | Before | After |
|---|---|---|
| /work/nano-store-ecommerce-seo | Nano Store Case Study: 15,000+ Monthly Visits from Ecommerce SEO (64) | Nano Store Case Study: 15,000+ Visits from Ecommerce SEO (56) |

## 5. Code bug fixed

When a short description had "Based in Kathmandu, Nepal." added to it, the full stop before it was dropped, and it was added even when Kathmandu and Nepal were already named.

- Before (/technologies/shopify): "…SEO and fast pages, from NPR 60,000 Based in Kathmandu, Nepal."
- After: "…SEO and fast pages, from NPR 60,000."

Files: `src/utils/metadata.ts`, `src/data/seo.ts`.

## Full-site scan result (59 pages)

- No broken links, redirect chains, duplicate or missing titles or descriptions, noindex mistakes, orphan pages or invalid schema.
- robots.txt allows Google, Bing and AI crawlers. The sitemap lists all 59 pages.
- Left as is on purpose: image-size and lazy-load warnings (false alarms), 61–62 character keyword titles, short contact page.

## Search engines

- IndexNow (Bing, Yandex → Copilot, ChatGPT search) pinged for every changed page: 200 OK.
- Google: /services/seo-services is in the priority recrawl queue. Expect movement 2–6 weeks after the recrawl.

## What only you can do (biggest ranking gains now)

1. A "Built by Dipendra Guragain" footer link on Nano Store's website, linking to /services/seo-services.
2. Upwork and LinkedIn headlines: "Ecommerce SEO Expert in Nepal".
3. Bing Webmaster Tools: add and verify the site.

## Files

- Scripts: `scripts/refocus-seo-services.ts`, `scripts/fix-seo-services-meta.ts`, `scripts/fix-audit-meta-2026-12-11.ts`
- Backups: `docs/backups/2026-12-11-*.json`
- Scan data: `seo-reports/dipendraguragain.tech-audit/`
