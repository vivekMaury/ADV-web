# Sewa Legal Solutions — SEO, GEO & AEO Action Plan

**Domain:** `https://sewalegalsolutions.com`  
**Primary Location:** Chamber No. 15, Old Building, High Court of Judicature at Allahabad (Prayagraj), Uttar Pradesh  
**Secondary Address:** HIG 13, Devprayag Colony, Jhakawa, Prayagraj – 211012  
**Compliance Standard:** Strictly aligned with **Bar Council of India (BCI) Rule 36** (informational only; no solicitation, no superlatives, no review/star-rating schema).

---

## 1. What Is Already Built Into the Website

| Layer | Implementation in Code | Files |
| :--- | :--- | :--- |
| **Technical SEO** | Automatic `sitemap.xml` & `robots.txt` for static export | `src/app/sitemap.ts`, `src/app/robots.ts` |
| **Per-Page Metadata & Canonicals** | Unique `<title>`, `<meta name="description">`, `canonical`, OpenGraph & Twitter tags per route | `src/app/layout.tsx`, `src/app/*/layout.tsx` |
| **GEO (Local & Entity Schema)** | `LegalService` JSON-LD with both Prayagraj addresses, phone numbers, email, working hours, `areaServed`, and all 4 `attorney` entities | `src/app/layout.tsx` |
| **AEO (Answer Engine Schema)** | `FAQPage` JSON-LD with factual Q&A on chamber location, advocates, and Allahabad HC utilities | `src/app/layout.tsx` |
| **Crawlable SSR HTML** | BCI Rule 36 Disclaimer renders as an accessible overlay over full HTML so search/AI crawlers index all page text | `src/components/DisclaimerGate.tsx` |
| **Bilingual Support** | English + Hindi (`EN \| हिं`) toggle covering Prayagraj/Allahabad High Court terms | `src/data/content.ts` |

---

## 2. Step-by-Step SEO Checklist (Google & Bing)

1. **Verify Domain in Google Search Console**
   - Go to [Google Search Console](https://search.google.com/search-console) → **Add Property** → **Domain** (`sewalegalsolutions.com`).
   - Add the TXT verification record in your domain DNS settings.
2. **Submit Sitemap**
   - In Search Console → **Sitemaps** → submit: `https://sewalegalsolutions.com/sitemap.xml`.
   - Verify `https://sewalegalsolutions.com/robots.txt` loads cleanly.
3. **Request Indexing for All 6 Pages**
   - Use **URL Inspection** in Search Console and click **Request Indexing** for:
     - `/`
     - `/advocates`
     - `/practice`
     - `/court-links`
     - `/contact`
     - `/legal`
4. **Verify Rich Results (Schema Check)**
   - Test `https://sewalegalsolutions.com` in [Google Rich Results Test](https://search.google.com/test/rich-results) to confirm `LegalService` and `FAQPage` parse with zero errors.
5. **Submit to Bing Webmaster Tools**
   - Import directly from Google Search Console in [Bing Webmaster Tools](https://www.bing.com/webmasters) (important because **ChatGPT Search** and **Copilot** rely heavily on Bing's index).

---

## 3. Step-by-Step GEO Checklist (Generative Engine Optimization)

GEO ensures AI platforms (**Google AI Overviews, ChatGPT, Perplexity, Gemini**) accurately recognize and cite **Sewa Legal Solutions** as a verified High Court chambers entity:

1. **Exact NAP Consistency (Name, Address, Phone)**
   - Use the **exact same spelling** everywhere online:
     - **Name:** `Sewa Legal Solutions`
     - **Primary Address:** `Chamber No. 15, Old Building, High Court, Allahabad (Prayagraj), Uttar Pradesh`
     - **Secondary Address:** `HIG 13, Devprayag Colony, Jhakawa, Prayagraj – 211012`
     - **Phone:** `7355167548`, `9794898705`
     - **Email:** `ashutoshshuklabhu2017@gmail.com`
2. **Google Business Profile (Factual Listing Only)**
   - Create/verify a factual Google Business Profile (category: *Law firm* / *Legal services*) linking to `https://sewalegalsolutions.com`.
   - Do **not** run paid Google Ads or ask clients to post promotional reviews if restricted under BCI Rule 36 guidance.
3. **Bar Directory & Official Profiles**
   - Ensure Bar Council of Uttar Pradesh / Allahabad High Court Bar Association directory entries (once enrolment numbers are confirmed) match the exact advocate names and chamber address on `/advocates`.
4. **Update Confirmed Enrolment Numbers**
   - As soon as enrolment numbers and High Court Roll Numbers are confirmed for Ashutosh Kumar Shukla, Kshama Tripathi, Vicky Yadav, and Kritika Sinha, update `src/data/content.ts` so AI engines can cite verified credentials.

---

## 4. Step-by-Step AEO Checklist (Answer Engine Optimization)

AEO helps your site appear as direct factual answers for voice & AI queries (e.g., *"Chamber No 15 Old Building High Court Allahabad"* or *"Allahabad High Court cause list link"*):

1. **Keep Copy Factual & Direct**
   - Answer *Who, Where, When, Which Court* in the first 2 lines of each page (already implemented on Home, Advocates, Practice, Court Links, and Contact).
2. **Keep Official Court Utilities Updated**
   - Verify the 4 Allahabad High Court links on `/court-links` periodically so litigants searching for Cause List / CCMS / Display Board find working links.
3. **Replace Dummy Advocate Photos**
   - Replace the placeholder SVGs in `public/advocates/` with real, dignified chamber portraits (`.jpg` or `.webp`, compressed under 100 KB) and descriptive `alt` text (already wired to `adv.name[lang]`).

---

## 5. BCI Rule 36 Compliance Guardrails (Must Follow)

- **DO:** Publish factual advocate names, enrolment numbers, degrees, languages, chamber addresses, working hours, neutral practice areas, and official court links.
- **DO NOT:** Add star-rating / `AggregateRating` schema, client testimonials, "best lawyer in Allahabad" keywords, case win rates, or paid search ads pointing to the site.
