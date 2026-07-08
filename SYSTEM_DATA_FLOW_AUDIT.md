# Sawasdee Fight Club - System Data Flow Audit

Updated: 2026-07-07

## Production Pages

- `index.html`: homepage, camp finder, travel-service outbound links, special group request form.
- `camp-detail.html`: camp detail page; reads camp and accommodation data, links to checkout.
- `checkout.html`: booking checkout; builds the primary booking request payload.
- `assets/camps-data.js`: current local camp database.
- `assets/accommodations-data.js`: current local accommodation option database.
- `supabase-schema.sql`: backend schema draft for camps, packages, accommodation, transfers, bookings, and special group requests.

## Submit And Data Channels

### 1. Standard Booking Checkout

Entry path:

`index.html` -> `camp-detail.html?id={camp_id}` -> `checkout.html?id={camp_id}`

Submit control:

- File: `checkout.html`
- Button: `#payButton`
- Current behavior: creates a frontend JSON object and stores it at `window.SFC_LAST_BOOKING_PAYLOAD`.
- Current backend transmission: not yet connected.
- Recommended backend target: API route or Supabase Edge Function that writes to `booking_requests`.

Output shape:

```json
{
  "type": "booking_request",
  "reference": "SFC-BOOK-123456",
  "status": "new",
  "source": "checkout.html",
  "created_at_client": "ISO timestamp",
  "camp": {
    "id": 1,
    "name": "Camp name",
    "city": "City",
    "province": "Province",
    "region": "Region"
  },
  "customer": {
    "name": "Passport name",
    "email": "name@example.com",
    "flight_number": "Optional",
    "notes": "Training level, injuries, arrival time, room preference"
  },
  "training_package": {
    "index": 0,
    "label": "1 Week Training",
    "weeks": 1,
    "price_per_trainee_thb": 8000,
    "trainees": 1,
    "subtotal_thb": 8000
  },
  "accommodation": {
    "index": 0,
    "label": "No accommodation",
    "billing_unit": "none",
    "unit_price_per_week_thb": 0,
    "weeks": 1,
    "rooms_required": 0,
    "beds_required": 0,
    "subtotal_thb": 0
  },
  "transfer": {
    "selected": 0,
    "vehicle_type": "Private Car",
    "one_way_thb": 1200,
    "subtotal_thb": 0,
    "blocked": false
  },
  "payment": {
    "method_note": "Card payment link after confirmation",
    "raw_card_stored": false,
    "recommended_gateway": "Stripe or Omise/Opn payment token"
  },
  "totals": {
    "training_thb": 8000,
    "accommodation_thb": 0,
    "transfer_thb": 0,
    "total_thb": 8000
  }
}
```

Important payment note:

- Do not store raw card numbers.
- Use Stripe, Omise/Opn, or another payment gateway to create a token/payment link.
- Save only payment status, transaction id, and gateway reference.

### 2. Special Group Request

Entry path:

`index.html#special-request`

Submit control:

- File: `index.html`
- Form: `#specialRequestForm`
- Current behavior: creates a frontend JSON object and stores it at `window.SFC_LAST_SPECIAL_REQUEST_PAYLOAD`.
- Current backend transmission: not yet connected.
- Recommended backend target: API route or Supabase Edge Function that writes to `special_group_requests`.

Output shape:

```json
{
  "type": "special_group_request",
  "reference": "SFC-GROUP-1234",
  "status": "new",
  "source": "index.html#special-request",
  "created_at_client": "ISO timestamp",
  "group": {
    "group_type": "Friends / travel group",
    "total_people": 18,
    "trainees": 14,
    "observers": 4
  },
  "preferences": {
    "preferred_camp": "Camp name or help me choose",
    "region": "Any location in Thailand",
    "start_date": "YYYY-MM-DD",
    "date_flexibility": "Dates are fixed",
    "training_goal": "Beginner Muay Thai experience",
    "privacy": "Shared camp is fine",
    "accommodation": "Private rooms near camp",
    "meals": "No meals",
    "transport": "Airport pickup only",
    "budget": "Standard"
  },
  "customer": {
    "name": "Contact name",
    "contact": "Email / WhatsApp / Line",
    "notes": "Special requirements"
  }
}
```

### 3. Travel Service Buttons

Entry path:

`index.html#services`

Controls:

- `#hotel-link`: opens Booking.com with destination, check-in, check-out, and guests.
- `#flight-link`: opens Skyscanner with the selected destination airport/city.
- `#ins-link`: opens World Nomads travel insurance with country and destination.

Current behavior:

- These do not submit data to Sawasdee Fight Club backend.
- They open third-party URLs in a new tab.
- If affiliate tracking is needed later, add UTM/affiliate parameters before `window.open()`.

### 4. Camp Registration Form

Entry path:

`index.html` opens a registration popup on page load. The popup button links to `muaythai-camp-registration-form-emailjs.html`.

Submit control:

- Form: `#campForm`
- Current behavior: collects many named fields, builds a long plain-text `message`, then sends via EmailJS:
  - service: `service_ksyk64i`
  - template: `template_pgaekwg`
- Current output format: EmailJS params object with `from_name`, `from_email`, `reply_to`, `to_name`, `subject`, and plain-text `message`.
- Email recipient is controlled by the EmailJS template/dashboard settings, not by a hard-coded email address in the HTML file.
- The checkout package selector supports 1 week, 2 weeks, 3 weeks, 1 month, 2 months, and 3 months.
- Accommodation pricing in checkout uses long-stay multipliers so monthly stays are discounted from the raw weekly price.
- The camp registration form includes package prices for 1 week, 2 weeks, 3 weeks, and 1 month, plus package inclusions/conditions.
- The form now includes room details, room capacity, room distance to camp, room photo URLs, camp logo URL, and gallery photo URLs.
- The transport section separates the main international airport from the nearest domestic/local airport and stores airport transfer notes.
- Recommended backend direction: later replace or duplicate this with a structured insert into `camp_registration_requests` first, then publish approved data into `camps`, `training_packages`, `accommodation_options`, and `transfer_options`.

## Backend Readiness

Current schema supports:

- `camps`: camp profiles and finder data.
- `training_packages`: package rows per camp.
- `accommodation_options`: room/accommodation rows per camp.
- `transfer_options`: regional vehicle/transfer rules.
- `camp_registration_requests`: new camp submissions waiting for admin review.
- `booking_requests`: standard checkout requests.
- `special_group_requests`: custom group requests.

Recommended write flow:

1. Frontend builds payload.
2. Frontend sends payload to a server endpoint or Supabase Edge Function.
3. Server validates fields and calculates totals again.
4. Server inserts normalized columns plus full `request_payload`.
5. Server triggers email/CRM/payment link if needed.

Security note:

- Public read policies are fine for camps/packages/accommodation.
- Do not expose unrestricted public insert directly from browser without spam protection.
- Prefer Edge Function/API with validation, rate limit, and optional CAPTCHA.
