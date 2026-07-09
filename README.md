# Sawasdee Fight Club

Sawasdee Fight Club is a static website for helping international visitors find, compare, and book Muay Thai training camps in Thailand.

The site currently supports:

- Muay Thai camp discovery by region and training focus
- Camp detail pages
- Booking checkout preview
- Nearby accommodation options
- Airport transfer pricing logic
- Camp registration form for gym owners
- EmailJS submission for new camp registrations
- Supabase-ready SQL schema for a future admin backend

## Main Pages

- `index.html` - homepage, camp finder, travel widgets, and Register your camp popup
- `camp-detail.html` - camp profile/detail page
- `checkout.html` - booking request preview with training package, accommodation, and transfer calculation
- `muaythai-camp-registration-form-emailjs.html` - camp registration form for Muay Thai gyms
- `registration-success.html` - registration success page
- `thank-you.html` - general thank-you page
- `muay-thai-training-thailand.html` - SEO/AEO guide for training in Thailand
- `muay-thai-training-for-beginners.html` - beginner training guide
- `muay-thai-camp-costs.html` - camp pricing guide
- `best-places-to-train-muay-thai-thailand.html` - regional training guide

## Multilingual SEO Pages

- `build-multilingual-seo-pages.mjs` generates the multilingual SEO/GEO/AEO page structure.
- Generated language folders: `en`, `de`, `fr`, `es`, `it`, `ru`, `ja`, `ko`, and `zh`.
- Each language folder contains Home, Muay Thai Camps, Camp Detail, Hotels, Flights, Airport Transfer, Travel Insurance, Tours & Activities, Blog / Guide, FAQ, Contact, and Register Your Muay Thai Camp pages.
- `sitemap-multilingual.xml` lists all multilingual URLs for search engines.
- Each generated page includes canonical tags, hreflang alternates, Open Graph metadata, Google Analytics, and FAQ schema.

## Data Files

- `assets/camps-data.js` - current sample camp data
- `assets/accommodations-data.js` - accommodation options used by checkout
- `assets/i18n.js` - language labels
- `assets/supabase-loader.js` - local/static camp data loader

The current camp data is sample/demo data and should be replaced with verified real camp information before public production use.

## Camp Registration

The Register your camp flow is designed to collect structured information from Muay Thai gyms, including:

- Camp profile and descriptions
- Location and Google Maps URL
- Contact and social links
- Training levels, class types, trainers, and schedule
- Package pricing
- Accommodation and room details
- Airport transfer information
- Visa/long-stay information
- Media links, logo, gallery, and room photos
- Booking/payment settings

At the moment, submissions are sent through EmailJS using the configured service/template in the HTML file. The final email recipient is controlled in the EmailJS dashboard/template settings.

## Partner Terms Draft

For early Muay Thai camp partners:

- No annual membership fee
- No account opening fee
- Camps joining during the first 2 years receive lifetime free membership
- Base service fee is 15% from confirmed booking revenue
- Long-stay customers can receive a reduced commission rate, not exceeding 10%, based on agreed terms

Thai wording used on the registration page:

```text
การลงข้อมูลค่ายบนเว็บไซต์ไม่มีค่าสมาชิกรายปี และไม่มีค่าเปิดบัญชี ผู้ที่เข้าร่วมกับเราในช่วงต้น 2 ปีแรก จะไม่มีค่าสมาชิกตลอดชีพ เราตั้งค่าบริการพื้นฐานจากยอดจองจริงที่ 15% เพื่อใช้ดูแลระบบ การตลาด การสื่อสารกับลูกค้า และการพัฒนาเว็บไซต์
```

## Booking Packages

Checkout supports:

- 1 week
- 2 weeks
- 3 weeks
- 1 month
- 2 months
- 3 months

Accommodation pricing uses long-stay multipliers so monthly stays are discounted from raw weekly multiplication.

## Backend Preparation

Supabase files are included for the future backend:

- `supabase-schema.sql`
- `supabase-seed.sql`
- `supabase-full-setup.sql`
- `DATABASE_SETUP.md`
- `SYSTEM_DATA_FLOW_AUDIT.md`
- `SEO_GEO_AEO_SETUP.md`

Planned backend flow:

1. Store new camp submissions in `camp_registration_requests`.
2. Admin reviews and approves each submission.
3. Approved camps are published into `camps`, `training_packages`, and `accommodation_options`.
4. Booking requests are stored in `booking_requests`.
5. Special group/custom quote requests are stored in `special_group_requests`.

## Deployment Notes

This project is a static website and can be hosted on:

- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages

For GitHub Pages, set the repository to serve from the root directory if using the current file structure.

## Important Before Going Live

- Replace demo camp data with verified real camp data.
- Confirm EmailJS recipient and template settings.
- Replace travel/affiliate links with approved partner links.
- Confirm commission terms with each camp before accepting paid bookings.
- Add spam protection before public database inserts.
- Use a backend endpoint or Supabase Edge Function for real booking/payment workflows.
