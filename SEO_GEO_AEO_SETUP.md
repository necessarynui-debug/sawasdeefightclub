# SEO / GEO / AEO Setup

Updated: 2026-07-08

## What Is Already Implemented

- GA4 installed with measurement ID `G-TQGYHBHHT3`
- Basic metadata on main pages
- Open Graph image metadata for social sharing
- JSON-LD structured data on the homepage
- FAQ schema on guide pages
- `robots.txt`
- `sitemap.xml`
- `llms.txt`
- Internal homepage links to Muay Thai guide pages
- GA4 event hooks:
  - `register_camp_click`
  - `camp_registration_submit`
  - `booking_request_prepared`

## Google Search Console

After deployment:

1. Add property: `https://sawasdeefightclub.com/`
2. Verify domain or URL prefix ownership.
3. Submit sitemap:
   - `https://sawasdeefightclub.com/sitemap.xml`
4. Inspect and request indexing for:
   - homepage
   - guide pages
   - camp registration page

## Google Ads

Google Ads conversion tracking is not installed yet because the project needs a real Google Ads conversion ID and conversion label.

When ready, prepare conversions for:

- Register your camp click
- Camp registration submit
- Booking request prepared
- Contact / special request submit

Recommended event mapping:

| Site event | Google Ads conversion |
|---|---|
| `register_camp_click` | Lead: camp partner interest |
| `camp_registration_submit` | Lead: camp registration |
| `booking_request_prepared` | Lead: booking request |

## Google Tag Manager

Optional but recommended before paid ads:

1. Create a GTM web container.
2. Replace direct GA/Ads snippets with GTM.
3. Keep GA4, Google Ads, Meta Pixel, and future partner tracking inside GTM.

## Meta Pixel

Add when Facebook/Instagram ads are ready.

Suggested events:

- `ViewContent` for guide pages and camp detail pages
- `Lead` for camp registration submit
- `InitiateCheckout` for booking request start
- `SubmitApplication` for Register your camp

## GEO / AEO Content Plan

Priority guide articles:

- What is Muay Thai?
- Muay Thai training in Thailand
- Muay Thai training in Thailand for beginners
- How much does a Muay Thai camp cost in Thailand?
- Best places to train Muay Thai in Thailand
- Phuket Muay Thai camps
- Bangkok Muay Thai camps
- Chiang Mai Muay Thai camps
- Muay Thai visa and long-stay guide
- What to bring to a Muay Thai camp
- Accommodation near Muay Thai camps
- Airport transfer to Muay Thai camps

## Camp Page Schema To Add Later

When the backend is ready, each real camp page should include:

- `SportsActivityLocation`
- `LocalBusiness`
- `Product` / `Offer` for training packages
- `FAQPage`
- `Review` / `AggregateRating` only when verified

## Important Notes

- Do not publish unverified camp data as official.
- Do not add fake reviews or fake ratings.
- Use real camp images where possible.
- Keep answers direct and factual so AI answer engines can quote or summarize the site correctly.
