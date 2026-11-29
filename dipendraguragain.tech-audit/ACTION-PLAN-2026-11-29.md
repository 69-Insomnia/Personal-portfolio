# Action Plan — 2026-11-29 (score 78/100)

## Critical (this week)
1. **Fix "Ecommerce Marketing Expert in Nepal" cannibalisation.** Recommended: let `/services/ecommerce-marketing` own it and retarget `/services/digital-marketing` back to "Digital Marketing Expert in Nepal | Kathmandu" (`DM_TITLE`, `DM_H1`, `DM_SIDE_NOTE`, `DM_BREADCRUMB`, `DM_ABOUT_LINE`, `DM_IMAGE_ALT` in `src/data/digital-marketing.ts`; remove the term from `serviceKeywords['digital-marketing']` and the homepage keyword list in `src/data/seo.ts`). Cross-link the two pages. Alternative: unpublish the new page and 301 it to digital-marketing.

## High (1–2 weeks)
2. Off-site entity: create/verify a Google Business Profile (service-area, Kathmandu), add it to `sameAs`; get listed on 3–5 Nepali "web developer / ecommerce expert" lists and on Clutch or similar; publish 2–3 posts on LinkedIn/Medium linking back.
3. Disambiguate the name: use "Dipendra Guragain, ecommerce marketing expert in Kathmandu" consistently on LinkedIn, GitHub and Facebook bios, all linking to the site.
4. Homepage SXO: add a "Clients & results" strip with named clients, platforms (Shopify, WooCommerce) and gateways (eSewa, Khalti) above the fold.

## Medium (this month)
5. Shorten 22 titles to ≤ 60 chars (list in the full report).
6. Add `www` domain in Vercel → redirect to apex.
7. Internal links to `/technologies/{react,nextjs,nodejs,laravel}` and the 2-inlink blog posts from related service pages/posts.
8. Expand `/work` index and `/blog/ecommerce-one-system` with outcomes and figures.
9. Trim homepage HTML payload (436 KB).
10. Name the author photo on blog posts (`alt="Dipendra Guragain"`).

## Low / monitoring
11. Re-run PageSpeed Insights (mobile) + CrUX when quota resets.
12. Run `scripts/indexnow-ping.ts` after each content deploy; request indexing in Search Console for new pages.
13. Consider `Review` schema only for genuine, attributable testimonials.
