---
name: seo
description: "Copilot skill for auditing and improving technical, on-page, local, and answer-engine SEO for JJ Haircare. Use when asked to audit SEO, improve search visibility, prepare Google Search Console, or make site content easier for answer engines to understand."
---

# JJ Haircare SEO and AEO

Use this workflow for SEO audits and changes. Inspect the current code and live site before making edits; do not assume the previous audit is still current.

## Project map

- Next.js App Router pages: `src/app/`
- Shared metadata helpers, canonical site URL and Open Graph defaults: `src/lib/seo.ts`
- Root metadata and Organization / OnlineStore JSON-LD: `src/app/layout.tsx`
- Sitemap and robots: `src/app/sitemap.ts` and `src/app/robots.ts`
- Product facts and Product JSON-LD source data: `src/data/products.ts` and `src/app/products/[slug]/page.tsx`
- FAQs and FAQPage JSON-LD source data: `src/data/faqs.ts` and `src/app/faq/page.tsx`
- Journal content: `src/app/journal/page.tsx` and `src/components/JournalFull.tsx`

The configured canonical domain is `https://www.jjhaircare.com`. Confirm it in source and on the deployed site before relying on it.

## Audit workflow

1. **Establish scope and facts**
   - Identify the requested pages, audience, geographic market, and desired outcome.
   - Inspect the relevant page, shared layout, data source, metadata, and existing tests.
   - Treat product ingredients, sizes, prices, ratings, shipping times, policies, and business details as facts. Never invent or embellish them. Ask the owner when required facts are missing or inconsistent.

2. **Check crawlability and canonicalization**
   - Verify deployed pages return expected status codes and are not blocked by robots or `noindex`.
   - Check canonical links, Open Graph URLs, JSON-LD URLs, sitemap URLs, and redirects all use the canonical host.
   - The apex and Vercel domains should redirect to `https://www.jjhaircare.com`; recheck after domain or deployment changes.
   - `robots.txt` should permit intended crawling and reference `https://www.jjhaircare.com/sitemap.xml`.
   - The sitemap must be XML containing canonical, indexable URLs—not the homepage URL itself. In Search Console's URL-prefix sitemap form, submit `sitemap.xml`.
   - Use meaningful `lastModified` values. Do not claim every page changed on each request if actual update dates are available.

3. **Review page-level SEO**
   - Give each indexable page a unique, descriptive title and useful meta description.
   - Confirm canonical metadata, one clear page-level H1, logical heading order, descriptive internal links, and useful image alt text.
   - Prefer visible, helpful content over keyword repetition. Keep product names, availability, pricing, and claims consistent between page text and structured data.
   - Preserve existing Next.js metadata helpers and App Router conventions; avoid duplicate metadata sources.

4. **Review structured data**
   - Reuse the existing Organization, OnlineStore, Product, BreadcrumbList, FAQPage, and Article markup where it accurately describes visible page content.
   - Keep JSON-LD valid and consistent with the page. Only include real ratings, reviews, offers, availability, shipping, and business facts.
   - Structured data may help search engines interpret a page but does not guarantee rich results or rankings. Do not add schema solely to chase a feature.

5. **Improve content and answerability**
   - Make important answers direct, specific, and easy to find in visible HTML. Use question-led headings where they naturally match customer questions.
   - Give a concise answer first, then useful context, limitations, and links to relevant products or policies.
   - Expand FAQs and journal guides using real customer questions and verified product details. Do not make medical, efficacy, ingredient, or delivery claims without support.
   - AEO (answer-engine optimization) is part of useful, accessible SEO: clear facts, strong topical coverage, credible sources, and crawlable content. There is no special AI schema or guaranteed AI-search placement.

6. **Consider local SEO**
   - Keep the business name, contact details, service area, and social profiles consistent.
   - Recommend a Google Business Profile only if the business meets Google's current eligibility rules. Never suggest a virtual or ineligible address.
   - Encourage genuine customer reviews and relevant local mentions; never fabricate reviews or structured review data.

7. **Validate and report**
   - Run the smallest relevant checks; for this project use `npm run lint` and `npm run build` for code changes.
   - Inspect the deployed canonical, robots file, sitemap status/content, redirects, and any verification URL after deployment.
   - Search Console ownership verification, sitemap submission, indexing requests, and performance monitoring require the owner's Google account. Do not claim those steps are complete without confirmation.
   - Request indexing selectively for important pages after meaningful changes; do not repeatedly resubmit URLs or promise indexing/ranking timelines.
   - Summarize what changed, validation results, remaining owner actions, and any assumptions.

## Current operational notes

- The Google Search Console HTML verification file, if that method is in use, belongs unchanged in `public/` under Google's exact filename. Keep it deployed while relying on file verification.
- A Search Console sitemap entry must be `sitemap.xml` (or its full sitemap URL), not `/` or the homepage URL.
- Check Search Console's reported error details before changing valid sitemap or robots code; an incorrect submitted sitemap path is not a site XML defect.
