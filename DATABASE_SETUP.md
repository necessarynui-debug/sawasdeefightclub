# Sawasdee Fight Club - Database Setup

Updated: 2026-07-08

## Recommended Database

Use Supabase Postgres for the first backend version.

Why:

- It already matches the current SQL files in this project.
- It supports tables, Row Level Security, Edge Functions, auth, and API access.
- It can start with local static data and later become the source of truth for the admin dashboard.

## Files

- `supabase-full-setup.sql`
  Complete first-time setup. Creates tables, policies, indexes, and seed data.

- `supabase-schema.sql`
  Creates only the database structure.

- `supabase-seed.sql`
  Inserts starter data from `assets/camps-data.js`, then creates default packages, accommodation options, and transfer rules.

- `supabase-data.sql`
  Older camp-only seed file. Keep as archive/reference; use `supabase-seed.sql` for the new backend setup.

## First-Time Setup Steps

1. Create a new Supabase project.
2. Open Supabase Dashboard.
3. Go to SQL Editor.
4. Paste the contents of `supabase-full-setup.sql`.
5. Click Run.
6. Check Table Editor for these tables:
   - `camps`
   - `training_packages`
   - `accommodation_options`
   - `transfer_options`
   - `camp_registration_requests`
   - `booking_requests`
   - `special_group_requests`

## Expected Starter Data

After running `supabase-full-setup.sql`:

- `camps`: 126 rows
- `training_packages`: 756 rows, 6 packages per camp
- `accommodation_options`: 630 rows, 5 accommodation options per camp
- `transfer_options`: 15 rows
- `camp_registration_requests`: empty
- `booking_requests`: empty
- `special_group_requests`: empty

## Backend Data Model

### Camp Management

Use `camps` for:

- camp name
- city/province/region
- training level tags
- stay tags
- focus tags
- weekly price label
- description
- highlights
- hidden/published state

### Package Management

Use `training_packages` for:

- 1 week
- 2 week
- 3 week
- 1 month
- 2 month
- 3 month
- future custom packages

Each package belongs to one camp through `camp_id`.

### Accommodation Management

Use `accommodation_options` for:

- no accommodation
- shared room
- camp guesthouse
- training residence
- recovery hotel
- future real room records with real photos

Each accommodation option belongs to one camp through `camp_id`.

### Camp Registration Requests

Use `camp_registration_requests` for new submissions from the `Register your camp` form.

This table stores the full raw form in `request_payload` and keeps each submission in a review status before the camp is published. After admin approval, convert the approved submission into:

- `camps` for the public camp profile
- `training_packages` for 1 week, 2 week, 3 week, 1 month, 2 month, 3 month, and custom packages
- `accommodation_options` for room types, prices, descriptions, distance, capacity, and room photos

The public website should read approved camp data only. Do not publish a newly submitted camp directly without admin review.

### Transfer Management

Use `transfer_options` for:

- region
- vehicle type
- minimum/maximum people
- one-way price
- note

### Booking Requests

Use `booking_requests` for normal checkout submissions.

The frontend currently prepares data as `window.SFC_LAST_BOOKING_PAYLOAD`.

When the backend is added:

1. Send that payload to an API route or Supabase Edge Function.
2. Validate it server-side.
3. Recalculate totals server-side.
4. Insert normalized values and the full JSON into `request_payload`.
5. Create payment link/token through Stripe or Omise/Opn.

### Special Group Requests

Use `special_group_requests` for group/private camp/custom quote forms.

The frontend currently prepares data as `window.SFC_LAST_SPECIAL_REQUEST_PAYLOAD`.

## Security Notes

- Public users can read camps/packages/accommodation/transfer data.
- Public users should not write directly to tables from the browser.
- Use a server API or Supabase Edge Function for inserts.
- Do not store raw card numbers.
- Store only payment gateway references, payment status, and transaction IDs.

## Recommended Next Step

After the database is created, build the admin backend in this order:

1. Admin login.
2. Camps list/add/edit/hide.
3. Package editor per camp.
4. Accommodation editor per camp.
5. Booking request inbox.
6. Special group request inbox.
7. Payment-link creation.
