# Ecommerce keyword set: 12 December 2026

Goal: rank dipendraguragain.tech on Google and AI search for the ecommerce keyword set below, in Nepal and Kathmandu, in both spellings ("ecommerce" and "e-commerce").

**About the 24-hour target:** nobody can make Google or an AI tool rank a page within a set time. What can happen within 24 hours is that every page is the clearest match for its search and is re-crawled. Google usually shows the effect of a re-crawled change in 3–14 days, and competitive positions take weeks. ChatGPT search and Copilot can only cite the site once Bing has indexed it, which needs the Bing steps at the end.

## Published: 12 Dec 2026, about 19:30 NPT

- Database changes applied (backup: `docs/backups/2026-12-12-ecommerce-keyword-set.json`). `seo-services` and `ecommerce-growth` also got today's date (`updated_at`), so the sitemap shows 2026-12-12 for them.
- Code deployed in commit `bfc84b6`. Every change below was checked on the live site: titles, H1s, headings, FAQs and Service schema; all JSON-LD parses.
- IndexNow: 200 OK for all 59 sitemap URLs. Every page changed, because the site-wide Person schema now lists ecommerce website development and ecommerce marketing.
- Google Search Console: indexing requested for all 7 URLs in section 3 (each one passed the live test and is in the priority crawl queue).
- Bing Webmaster Tools: site imported from Search Console (verified), sitemap.xml imported and processing, and 8 URLs submitted (the 7 above plus the homepage) at 20:31 NPT.
- Still to do (only you can do these): section 4, items 2–4.

## 1. One page per search

| Search (Nepal and Kathmandu, both spellings) | Page | Latest Google position (to 8 Dec) |
|---|---|---|
| ecommerce expert in Nepal | / | 1.3 |
| ecommerce growth expert in Nepal | /services/ecommerce-growth | 1.3 |
| ecommerce website developer in Nepal | /services/web-development | 6.0 ("ecommerce website developer") |
| ecommerce website development in Nepal | /services/web-development (service), /blog/ecommerce-website-development-nepal (how-to guide) | 73–81 |
| ecommerce SEO expert in Nepal | /services/seo-services | 8.2 on the page, 15.4 site-wide |
| ecommerce marketing expert in Nepal | /services/ecommerce-marketing | no data yet (refocused 9 Dec) |

Each service page's Kathmandu version is in its title or H1 and in a dedicated section.

## 2. What changed

### Code (needs a deploy)

| Where | Before | After |
|---|---|---|
| /services/web-development title | Ecommerce Website Developer in Nepal \| Kathmandu Web Developer | Ecommerce Website Developer in Nepal \| **Development in Kathmandu** |
| /services/web-development side note | online stores, business websites and custom web apps | ecommerce website development only (business sites belong to /services/website-developer-nepal) |
| /services/ecommerce-growth H1 | Ecommerce Growth Expert in Nepal | Ecommerce Growth Expert in Nepal **(Kathmandu)** |
| Service schema, seo-services | name "SEO Services" | "Ecommerce SEO Services in Nepal" + alternate names (ecommerce / e-commerce SEO expert, Nepal / Kathmandu) |
| Service schema, ecommerce-growth | name "Ecommerce Growth Services" | "Ecommerce Growth Services in Nepal" + alternate names |
| Service schema, web-development and ecommerce-marketing | — | e-commerce spellings and "development in Kathmandu" added to alternate names |
| /llms.txt and /llms-full.txt | "SEO Services", "Ecommerce Growth Services" | "Ecommerce SEO Expert in Nepal", "Ecommerce Growth Expert in Nepal" |
| Blog → service links | 12 posts linked to their service page | 22 posts; the development posts use "Ecommerce website development in Nepal" as link text |

Files: `src/app/services/[slug]/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/llms.txt/route.ts`, `src/app/llms-full.txt/route.ts`, `src/data/service-anchors.ts`.

### Database (`scripts/target-ecommerce-keyword-set.ts`)

**Service pages**
- **web-development**: the meta description now leads with "Ecommerce website development in Nepal and Kathmandu". Two headings renamed: "What do ecommerce website development services in Nepal include?" and "How does e-commerce website development work, from brief to launch?". The AI answer is now ecommerce-only, with the four store prices. The FAQ "How much does a website cost in Nepal?" (the business-website page's question) is replaced by "Do you offer ecommerce website development outside Kathmandu?". Keywords now include development and e-commerce variants.
- **seo-services**: the title becomes "Ecommerce SEO Expert in Nepal | E-commerce SEO in Kathmandu". New FAQ: "What is the difference between an e-commerce SEO expert and a general SEO expert?". Keywords now include e-commerce variants.
- **ecommerce-growth**: the meta description now says "Ecommerce growth expert in Nepal and Kathmandu" (it used to open with the homepage's phrases). Keywords now include e-commerce variants.
- **ecommerce-marketing**: the heading becomes "How is e-commerce marketing different from general digital marketing?". Keywords now include e-commerce variants.

**Pages that were competing with the service pages**
- **/work/nano-store-ecommerce-seo** targeted "e-commerce SEO expert / growth expert / specialist in Nepal". It now targets "ecommerce SEO case study".
- **/blog/ecommerce-website-cost-nepal** title: "…\| Ecommerce Website Developer" becomes "How Much Does an Ecommerce Website Cost in Nepal? (2026)".
- **/blog/hire-ecommerce-website-developer-nepal** title: "Hire an Ecommerce Website Developer in Nepal…" becomes "How to Hire an Ecommerce Developer in Nepal: 10 Questions".
- Four more posts no longer list the service pages' phrases as their own keywords.

**Site-wide**
- The Person schema's `knowsAbout` gains "Ecommerce Website Development" and "Ecommerce Marketing".

Backup of every changed row: `docs/backups/2026-12-12-ecommerce-keyword-set.json` (written when the script runs with `--apply`).

## 3. Fast indexing (same day as publishing)

1. **IndexNow** (Bing, Yandex, Seznam, Naver): `npx tsx scripts/indexnow-ping.ts` after the deploy.
2. **Google Search Console → URL Inspection → Request indexing**, in this order (about 10 requests a day are allowed):
   1. https://dipendraguragain.tech/services/web-development
   2. https://dipendraguragain.tech/services/seo-services
   3. https://dipendraguragain.tech/work/nano-store-ecommerce-seo
   4. https://dipendraguragain.tech/services/ecommerce-growth
   5. https://dipendraguragain.tech/services/ecommerce-marketing
   6. https://dipendraguragain.tech/blog/ecommerce-website-cost-nepal
   7. https://dipendraguragain.tech/blog/hire-ecommerce-website-developer-nepal

## 4. Only you can do these (they matter most for AI search)

1. **Bing Webmaster Tools** (bing.com/webmasters): add the site with "Import from Google Search Console", submit `https://dipendraguragain.tech/sitemap.xml`, then use URL Submission for the 7 URLs above. The site still doesn't appear in Bing-style search results, 7 days after the IndexNow pings, and ChatGPT search and Copilot answer from Bing. The `bing_site_verification` setting in /admin stays empty if you use the import.
2. **Profiles that already rank for these searches:** Sortlist and Truelancer show up for "ecommerce expert in Kathmandu", and Upwork for "ecommerce expert in Nepal". A profile on each with the headline "Ecommerce Expert in Nepal (Kathmandu)", linking to the site, gives Google and AI tools the same name and role from other sites.
3. **LinkedIn headline and GitHub:** "Ecommerce Expert in Nepal | Ecommerce Website Developer & SEO, Kathmandu". Add the website to the 69-Insomnia GitHub profile and the Personal-portfolio repo's "Website" field.
4. **Nano Store footer link:** "Built by Dipendra Guragain", linking to /services/seo-services.

## 5. How to check it worked

- **Days 3–7:** in Search Console → Performance → Queries, "ecommerce website development in nepal" should move from 73–81 toward the top 30, with /services/web-development as the page. If the guide still gets the query instead, it is working as the informational result and the service page needs links from the homepage.
- **Days 3–7:** "ecommerce seo expert in nepal" should show only /services/seo-services, so the site-wide average moves from 15.4 toward the page's 8.2 or better.
- **Days 7–14:** the e-commerce spellings and the Kathmandu versions start to show impressions on the same pages.
- **Bing:** a search for `site:dipendraguragain.tech` on bing.com returns pages 1–3 days after the Bing Webmaster Tools step.
