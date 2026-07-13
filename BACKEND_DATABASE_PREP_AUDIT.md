# Sawasdee Fight Club - Backend & Database Preparation Audit

Updated: 2026-07-09

## Current Website Structure

The current website is still a static frontend. It is suitable for demo, SEO preparation, and collecting partner camp information, but it is not yet connected to a live production database.

Main public pages:

- `index.html` - homepage, camp search, region filters, travel widgets, special group request form, Register your camp popup
- `camp-detail.html` - camp profile page, package preview, accommodation preview
- `checkout.html` - booking request preview with package, accommodation, transfer, and customer details
- `muaythai-camp-registration-form-emailjs.html` - camp registration form for Muay Thai gyms
- multilingual SEO folders - `en`, `de`, `fr`, `es`, `it`, `ru`, `ja`, `ko`, `zh`

Current local data:

- `assets/camps-data.js` - 126 sample camp records
- `assets/accommodations-data.js` - generated/sample accommodation rules
- `assets/supabase-loader.js` - currently loads local camp data, not Supabase

Current sample camp visibility:

- Total sample camps: 126
- Visible on public finder: 35
- Hidden/sample-only: 91
- Regions: Central, North, Northeast, East, South

## Current Submit Channels

### 1. Register Your Camp

File: `muaythai-camp-registration-form-emailjs.html`

Current behavior:

- Sends a plain-text message through EmailJS.
- Recipient email is controlled in the EmailJS dashboard/template.
- It does not yet insert structured data into a database.

Backend target:

- Save each submission into `camp_registration_requests`.
- Keep status as `new`, `reviewing`, `approved`, `rejected`, or `published`.
- Admin reviews and converts approved data into public records.

Important:

- Do not publish a camp directly from the public form.
- Keep the original full submission in `request_payload` for audit/history.

### 2. Standard Booking Request

File: `checkout.html`

Current behavior:

- Builds `window.SFC_LAST_BOOKING_PAYLOAD`.
- Shows a prepared booking request reference.
- Does not yet send to backend, email, or payment gateway.

Backend target:

- Send payload to an API route or Supabase Edge Function.
- Recalculate prices server-side.
- Save into `booking_requests`.
- Create payment link later through Stripe, Omise/Opn, or another gateway.

### 3. Special Group Request

File: `index.html`

Current behavior:

- Builds `window.SFC_LAST_SPECIAL_REQUEST_PAYLOAD`.
- Does not yet send to backend.

Backend target:

- Save into `special_group_requests`.
- Admin follows up manually first.

### 4. Hotels / Flights / Insurance

Current behavior:

- These buttons open third-party sites.
- No Sawasdee Fight Club backend data is saved.

Future option:

- Add affiliate tracking, click logs, and UTM reporting.

## Existing Database Draft

Recommended file to use first:

- `supabase-full-setup.sql`

Tables already drafted:

- `camps`
- `training_packages`
- `accommodation_options`
- `transfer_options`
- `camp_registration_requests`
- `booking_requests`
- `special_group_requests`

This is a good first database foundation, but before using real production data, the schema should be upgraded slightly.

## Recommended Database Improvements Before Real Data

### Camps

Add or confirm support for:

- `slug` - clean URL name for each camp
- `status` - draft, pending_review, published, hidden
- `verified_at` - when the camp data was last confirmed
- `owner_user_id` - for future camp-owner login
- `commission_model` - fixed 10%, net price, split commission, special agreement
- `commission_rate` - percentage stored as number
- `contract_notes` - private admin notes

### Training Packages

Required real data:

- 1 week price
- 2 week price
- 3 week price
- 1 month price
- 2 month price
- 3 month price
- what is included
- what is not included
- cancellation rule
- deposit rule
- active/inactive status

Important:

- Store package prices as real package rows, not only calculated multipliers.
- Keep calculated multipliers only as fallback for demo data.

### Accommodation

Required real data:

- room name
- room type: shared, private, hotel, guesthouse, dorm, apartment
- billing unit: bed, room, night, week, month
- night price
- week price
- month price
- capacity
- distance to camp
- bathroom type
- air-con/fan
- Wi-Fi
- photos
- availability notes
- booking conditions

Important:

- A camp can have many accommodation records.
- Each room should support multiple photos.

### Transfers

Required real data:

- main international airport
- nearest domestic/local airport
- pickup area
- car price
- van price
- round-trip price
- maximum passengers
- advance notice required
- notes

### Bookings

Required real data:

- booking reference
- customer name/email/phone/WhatsApp/Line
- camp
- package
- accommodation
- start date / end date
- number of trainees
- transfer request
- total price
- payment status
- payment gateway reference
- admin status
- private notes

Important:

- Never store raw card numbers.
- Store only payment gateway IDs, payment status, and receipts.

### Camp Registration Requests

Required real data:

- full public form payload
- consent to publish/use marketing data
- review status
- admin reviewer
- approved/published timestamp
- rejection reason if rejected

## Data Collection Checklist For Real Camps

When you collect real information, prepare it in these groups:

1. Basic camp identity
2. Location and Google Maps
3. Contact person and owner contact
4. Public phone/email/social media
5. Training levels and training focus
6. Trainer details and schedule
7. Package prices: 1 week, 2 week, 3 week, 1 month, 2 month, 3 month
8. Package inclusions and conditions
9. Accommodation types and prices
10. Room photos and camp gallery photos
11. Airport transfer information
12. Payment/deposit/cancellation rules
13. Commission agreement
14. Permission to publish on SawasdeeFightClub.com
15. Private admin notes

## Recommended Backend Build Order

Build the backend in this order:

1. Create clean production Supabase database.
2. Upgrade schema for real camp, package, accommodation, booking, and commission data.
3. Build admin login.
4. Build admin camp list: add, edit, hide, publish.
5. Build package editor per camp.
6. Build accommodation editor per camp.
7. Build image upload/storage for camp and room photos.
8. Connect public website to database reads.
9. Connect Register your camp form to backend.
10. Connect checkout booking request to backend.
11. Add email notifications.
12. Add payment gateway.
13. Add reports for commission, net price, payment fees, and payouts.

## Important Cleanup Before Production

- Replace all sample/demo camp information with verified real data.
- Fix any corrupted currency text such as `à¸¿` and use `฿`.
- Do not rely on generated accommodation prices for real rooms.
- Do not rely on generated package multipliers for real camp pricing.
- Keep public pages SEO-ready, but make the database the source of truth.
- Keep EmailJS only as a temporary notification tool; use backend storage for permanent records.

## Best Practical Direction

Use Supabase as the first real backend.

Use this model:

- Public website reads only published camp/package/accommodation data.
- Public forms send data to a protected backend endpoint.
- Admin dashboard controls what becomes public.
- Payment gateway handles card/payment details.
- Database stores references, status, totals, commissions, and payout records.

