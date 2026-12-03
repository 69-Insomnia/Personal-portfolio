# GEO Analysis: /technologies/shopify (2026-12-03)

Targets: Shopify developer in Nepal · Shopify website developer in Nepal · Shopify developer in Kathmandu · Shopify website developer in Kathmandu

Per Google's AI optimization guide, optimizing for AI search is still SEO. These findings are SEO fundamentals applied to AI Overviews, AI Mode, ChatGPT and Perplexity.

## 1. GEO readiness score: 78/100 (was about 68)

| Area | Weight | Before | After | Notes |
|---|---|---|---|---|
| Citability | 25% | 16 | 21 | Added a 151-word self-contained answer at 12% of the page |
| Structure | 20% | 15 | 18 | Added a question H2 and a 5-row comparison table |
| Multi-modal | 15% | 6 | 7 | One image and one table; no video |
| Authority and brand | 20% | 12 | 12 | Byline and dates are there; little off-site presence |
| Technical | 20% | 19 | 20 | Server-rendered, AI crawlers allowed, dateModified is 2026-12-03 |

## 2. Platform breakdown

- **Google AI Overviews: 70/100.** These mostly cite pages that already rank in Google's top 10, so this depends on the page ranking first.
- **Google AI Mode: 75/100.** Recent updates and quotable passages help here.
- **ChatGPT: 55/100.** No Wikipedia, Reddit or YouTube presence for the brand.
- **Perplexity: 50/100.** It leans heavily on Reddit and community content.

## 3. AI crawler access

GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended and Bingbot are all allowed in robots.txt. Only /admin is blocked.

## 4. llms.txt

The file exists, and it lists the Shopify page with a one-line summary and its starting price. It does not affect Google Search; it may help other AI crawlers.

## 5. Brand mentions

There is no Wikipedia, Reddit or YouTube presence yet. LinkedIn exists. This is the biggest gap for ChatGPT and Perplexity.

## 6. Passage citability

- The new "What does a Shopify developer in Nepal do?" answer is 151 words, inside the 134–167 range. It sits 12% of the way down the page.
- The intro answer block and the FAQ answers are also self-contained.

## 7. Server-side rendering

All content, including the FAQs, the table and the answer, is in the server HTML. None of it depends on JavaScript.

## 8. Top 5 highest-impact changes

1. **Done.** The title, H1 and description now lead with "Shopify Developer in Nepal" and "Shopify Website Developer in Kathmandu".
2. **Done.** Added the 151-word answer and the comparison table.
3. **To do after deploy.** Request indexing in Search Console, then run `npx tsx scripts/indexnow-ping.ts`.
4. **To do, off-site.** Publish one Shopify build walkthrough on YouTube, and answer Shopify-in-Nepal questions on Reddit, linking to the page.
5. **To do, off-site.** Get the page linked from client sites built on Shopify, for example a "Built by" footer credit.

## 9. Schema

The page already has a Service node (provider, alternateName, audience, offers), a WebPage node (mainEntity, dateModified), FAQPage and BreadcrumbList. No changes are needed.

## 10. Content reformatting

Keep every new section as a question heading followed by a direct first sentence. Refresh `updatedAt` whenever the copy changes; content under 3 months old is cited about 3x more often.

**Ranking caveat:** no change guarantees a Google or AI ranking within 24 hours. Indexing can happen that fast once you request it. Rankings usually take weeks.
