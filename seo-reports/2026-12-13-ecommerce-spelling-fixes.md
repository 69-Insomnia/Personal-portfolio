# Ecommerce keyword set, follow-up fixes: 13 December 2026

Same keyword set as 12 Dec (ecommerce / e-commerce × expert, website developer, growth expert, marketing expert, SEO expert × Nepal), same one-page-per-search map. This round fixed errors that were left over and the hyphenated spelling.

**About the 24-hour target:** no one can make Google or an AI assistant rank a page within a set time. These changes make each page the clearest match and get it re-crawled. Google usually reflects a re-crawled change in 3–14 days. ChatGPT search and Copilot can't cite the site until Bing indexes it (see "Still blocking AI search").

## Errors fixed

| Where | Problem | Fix |
|---|---|---|
| /services/web-development, "Starting from" | NPR 40,000, the business-website price. The page's own copy and AI answer say stores start at NPR 60,000 | NPR 60,000 |
| /services/web-development, "Who it's for", deliverables, "Covers…" | Generic website wording ("Custom Websites, Business Website Development…"), the same as /services/website-developer-nepal | Ecommerce-only: online store, Shopify/WooCommerce/Next.js, eSewa/Khalti/Fonepay/COD, product schema, tested GA4 + Meta Pixel |
| /services/web-development, card text and overview | "online stores, business websites and custom web apps" | Online stores only |
| /llms.txt comparison table | Copied the wrong price, deliverables and "best for" from the row above, so AI tools read "NPR 40,000, custom website" | Fixed at the source (same database row) |
| Homepage H1, raw HTML | Read as "…Nepal & Kathmandu**Stores** that rank,**convert**…" to crawlers that don't apply CSS | Invisible spaces added; now "…Kathmandu Stores that rank, convert, and grow." No visual change |
| /llms.txt and /llms-full.txt tagline | "Ecommerce Growth Expert", which named one service and not the homepage's search | "Ecommerce (e-commerce) expert in Nepal, based in Kathmandu: ecommerce website developer, ecommerce growth expert, ecommerce marketing expert and ecommerce SEO expert for online stores." |

## Hyphenated spelling

Before, the exact "e-commerce … in Nepal" phrase appeared 0 times on its target page (the SEO one appeared only once, from a site-wide link). Now each page has it once, in a heading or the hero, and the unhyphenated phrase stays in the title, H1 and other headings:

| Page | New text |
|---|---|
| / | Hero: "I'm Dipendra Guragain, an e-commerce expert in Nepal, based in Kathmandu." |
| /services/web-development | H2: "What should you look for when hiring an e-commerce website developer in Nepal?" |
| /services/ecommerce-growth | H2: "What does an e-commerce growth expert in Nepal actually work on?" |
| /services/ecommerce-marketing | H2: "How do you choose the best e-commerce marketing expert in Nepal?" |
| /services/seo-services | H2: "How do you choose the best e-commerce SEO expert in Nepal?" |

## How it was applied

- **Database** (live as soon as applied, through the 5-minute cache): `scripts/ecommerce-spelling-web-dev-facts.ts --apply`. 4 `services` rows, 10 fields. Backup: `docs/backups/2026-12-13-ecommerce-spelling-web-dev-facts.json`.
- **Code** (live after deploy): `src/sections/Hero/index.tsx`, `src/data/seo.ts`, `src/app/llms.txt/route.ts`, `src/app/llms-full.txt/route.ts`.
- Checks: `tsc --noEmit` passes, `next build` passes, all JSON-LD parses, and the local preview shows every phrase in both spellings.

## Checks on the live site (13 Dec)

- Bingbot, GPTBot, OAI-SearchBot, PerplexityBot and ClaudeBot all get 200 OK with no X-Robots-Tag. robots.txt allows them all. The IndexNow key file is live.
- **Bing still has no results for "dipendraguragain.tech"**, about 17 hours after the Bing Webmaster Tools import on 12 Dec. Nothing on the site blocks Bing, so this is waiting time, not an error.
- Search Console: not checked, because the browser pane is signed out of Google.

## After the code deploy

1. `npx tsx scripts/indexnow-ping.ts` (Bing, Yandex and other IndexNow engines).
2. Google Search Console → URL Inspection → Request indexing: `/`, `/services/web-development`, `/services/ecommerce-growth`, `/services/ecommerce-marketing`, `/services/seo-services`.
3. Bing Webmaster Tools → URL Submission: the same 5 URLs.

## Still blocking AI search (only you can do these)

The on-page work for these five searches is done. What's missing now is outside the site:
- **Bing index:** check Bing Webmaster Tools → Sitemaps (status "Success"?) and URL Inspection for the homepage. If it's still not indexed 3 days after the import, use "Request indexing" there.
- **Links and mentions from other sites** with the same name and role ("Ecommerce Expert in Nepal"): LinkedIn headline, GitHub profile website field, a DrillThru team-page link, a Nano Store footer credit, and profiles on Upwork, Sortlist and Truelancer, which already rank for "ecommerce expert in Nepal/Kathmandu".
