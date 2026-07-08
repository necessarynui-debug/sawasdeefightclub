-- =============================================
-- Sawasdee Fight Club â€” Supabase Schema
-- à¸§à¸´à¸˜à¸µà¹ƒà¸Šà¹‰: à¹„à¸›à¸—à¸µà¹ˆ Supabase â†’ SQL Editor â†’ à¸§à¸²à¸‡à¹‚à¸„à¹‰à¸”à¸™à¸µà¹‰à¹à¸¥à¹‰à¸§à¸à¸” Run
-- =============================================

create extension if not exists pgcrypto;

create table if not exists camps (
  id            int primary key,
  rank          int,
  name          text not null,
  city          text,
  province      text,
  region        text,
  area          text,
  levels        jsonb default '[]',
  stay          jsonb default '[]',
  focus         jsonb default '[]',
  price_label   text,
  description   text,
  logo_url      text,
  cover_photo_url text,
  gallery_photo_urls jsonb default '[]',
  contact       jsonb default '{}',
  socials       jsonb default '{}',
  location_meta jsonb default '{}',
  highlights    jsonb default '[]',
  english_friendly boolean default true,
  hidden        boolean default false,
  created_at    timestamptz default now()
);

create table if not exists training_packages (
  id            bigint generated always as identity primary key,
  camp_id       int references camps(id) on delete cascade,
  name          text not null,
  duration_days int,
  price_thb     int not null default 0,
  billing_unit  text not null default 'trainee',
  description   text,
  included_items jsonb default '[]',
  conditions    text,
  active        boolean default true,
  sort_order    int default 0,
  created_at    timestamptz default now()
);

create table if not exists accommodation_options (
  id            bigint generated always as identity primary key,
  camp_id       int references camps(id) on delete cascade,
  name          text not null,
  label         text,
  room_type     text default 'private',
  billing_unit  text not null default 'room',
  price_thb     int not null default 0,
  capacity      int default 3,
  distance_text text,
  photo_url     text,
  photo_urls    jsonb default '[]',
  description   text,
  amenities     jsonb default '[]',
  active        boolean default true,
  sort_order    int default 0,
  created_at    timestamptz default now()
);

create table if not exists transfer_options (
  id            bigint generated always as identity primary key,
  region        text not null,
  vehicle_type  text not null,
  min_people    int not null default 1,
  max_people    int,
  one_way_thb   int not null default 0,
  note          text,
  active        boolean default true,
  created_at    timestamptz default now()
);

create table if not exists camp_registration_requests (
  id              uuid primary key default gen_random_uuid(),
  camp_name_th    text,
  camp_name_en    text,
  contact_name    text,
  contact_email   text,
  contact_phone   text,
  region          text,
  province        text,
  status          text default 'new',
  request_payload jsonb default '{}',
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

create table if not exists booking_requests (
  id                       uuid primary key default gen_random_uuid(),
  camp_id                  int references camps(id),
  training_package_id      bigint references training_packages(id),
  accommodation_option_id  bigint references accommodation_options(id),
  customer_name            text,
  customer_email           text,
  start_date               date,
  trainees                 int default 1,
  transfer_type            text default 'none',
  flight_number            text,
  notes                    text,
  status                   text default 'new',
  total_thb                int default 0,
  request_payload          jsonb default '{}',
  created_at               timestamptz default now()
);

create table if not exists special_group_requests (
  id               uuid primary key default gen_random_uuid(),
  reference        text,
  customer_name    text,
  customer_contact text,
  group_type       text,
  total_people     int,
  trainees         int,
  observers        int,
  preferred_camp   text,
  preferred_region text,
  start_date       date,
  status           text default 'new',
  request_payload  jsonb default '{}',
  created_at       timestamptz default now()
);

-- à¹€à¸›à¸´à¸” Row Level Security (à¸­à¹ˆà¸²à¸™à¹„à¸”à¹‰à¸—à¸¸à¸à¸„à¸™ à¹„à¸¡à¹ˆà¸•à¹‰à¸­à¸‡ login)
alter table camps enable row level security;
alter table training_packages enable row level security;
alter table accommodation_options enable row level security;
alter table transfer_options enable row level security;
alter table camp_registration_requests enable row level security;
alter table booking_requests enable row level security;
alter table special_group_requests enable row level security;

drop policy if exists "Public read access" on camps;
create policy "Public read access"
  on camps for select
  using (true);

drop policy if exists "Public read access training packages" on training_packages;
create policy "Public read access training packages"
  on training_packages for select
  using (active = true);

drop policy if exists "Public read access accommodation options" on accommodation_options;
create policy "Public read access accommodation options"
  on accommodation_options for select
  using (active = true);

drop policy if exists "Public read access transfer options" on transfer_options;
create policy "Public read access transfer options"
  on transfer_options for select
  using (active = true);

-- Index à¸ªà¸³à¸«à¸£à¸±à¸š filter
create index if not exists camps_region_idx on camps(region);
create index if not exists camps_hidden_idx on camps(hidden);
create index if not exists training_packages_camp_idx on training_packages(camp_id, active);
create index if not exists accommodation_options_camp_idx on accommodation_options(camp_id, active);
create index if not exists transfer_options_region_idx on transfer_options(region, active);
create index if not exists camp_registration_requests_created_idx on camp_registration_requests(created_at);
create index if not exists camp_registration_requests_status_idx on camp_registration_requests(status);
create index if not exists booking_requests_camp_idx on booking_requests(camp_id, created_at);
create index if not exists special_group_requests_created_idx on special_group_requests(created_at);


-- =============================================
-- Sawasdee Fight Club - Database Seed
-- Generated from assets/camps-data.js
-- Run after supabase-schema.sql
-- =============================================

insert into camps (id, rank, name, city, province, region, area, levels, stay, focus, price_label, description, highlights, english_friendly, hidden) values
  (1, 1, 'Petchyindee Kingdom', 'Pinklao', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿8,000+/wk', 'Small camp in Pinklao, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (2, 2, 'Yokkao Training Center', 'Sukhumvit Soi 16', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿9,000+/wk', 'Small camp in Sukhumvit Soi 16, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (3, 3, 'Kaewsamrit Boxing Camp', 'Bang Phlat', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿7,000+/wk', 'Small camp in Bang Phlat, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (4, 4, 'Khongsittha Muay Thai', 'Lat Phrao', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿7,500+/wk', 'Small camp in Lat Phrao, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (6, 6, 'Samart Payakaroon Gym', 'Sathorn', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿6,500+/wk', 'Small camp in Sathorn, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (7, 7, 'Kru Dam Muay Thai', 'Min Buri', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿6,000+/wk', 'Small camp in Min Buri, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (8, 8, 'Luktupfah Gym', 'Bangkok Noi', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,000+/wk', 'Small camp in Bangkok Noi, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (9, 9, 'Sor Kingnapa Gym', 'Don Mueang', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,500+/wk', 'Small camp in Don Mueang, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (10, 10, 'Phetchrungruang Gym', 'Bang Na', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,500+/wk', 'Small camp in Bang Na, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (11, null, 'Jitmuangnon Gym', 'Bang Khun Thian', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,500+/wk', 'Small camp in Bang Khun Thian, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (12, null, 'Rungroj Muay Thai', 'Bueng Kum', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,500+/wk', 'Small camp in Bueng Kum, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (13, null, 'Sor Sommai Gym', 'Lak Si', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,000+/wk', 'Small camp in Lak Si, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (14, null, 'Sitkru Sawat Gym', 'Rat Burana', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,500+/wk', 'Small camp in Rat Burana, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (15, null, 'Manop Muay Thai', 'Lat Krabang', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,500+/wk', 'Small camp in Lat Krabang, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (16, null, 'Por Pramuk Gym', 'Bang Phli', 'Bangkok', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,000+/wk', 'Small camp in Bang Phli, Bangkok, focused on Muay Thai. It offers city access, stadium culture, and many hotel options, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Bangkok"]'::jsonb, true, false),
  (5, 5, 'Fairtex Bangplee', 'Sai Mai', 'Samut Prakan', 'Central', 'Bangkok Metropolitan Area', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai","MMA"]'::jsonb, 'à¸¿7,000+/wk', 'Small camp in Sai Mai, Samut Prakan, focused on Muay Thai, MMA. It offers Bangkok access, stadium culture, and central Thailand routes, and is suitable for international trainees comparing practical training bases in Thailand.', '["MMA included","Small local gym","Samut Prakan"]'::jsonb, true, false),
  (17, null, 'Sitmonchai Gym', 'Tha Maka', 'Kanchanaburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿6,000+/wk', 'Small camp in Tha Maka, Kanchanaburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Kanchanaburi"]'::jsonb, false, false),
  (18, null, 'Sitjaopho Gym', 'Mueang Kanchanaburi', 'Kanchanaburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,500+/wk', 'Small camp in Mueang Kanchanaburi, Kanchanaburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Kanchanaburi"]'::jsonb, false, false),
  (19, null, 'S. Wimon', 'Kanchanaburi', 'Kanchanaburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Kanchanaburi, Kanchanaburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Kanchanaburi"]'::jsonb, false, false),
  (20, null, 'S. Suwan Aran', 'Nonthaburi', 'Nonthaburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,500+/wk', 'Small camp in Nonthaburi, Nonthaburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nonthaburi"]'::jsonb, false, false),
  (21, null, 'S. Sak Ku Mueang', 'Nonthaburi', 'Nonthaburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,500+/wk', 'Small camp in Nonthaburi, Nonthaburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nonthaburi"]'::jsonb, false, false),
  (22, null, 'S. Naowarat Gym', 'Nonthaburi', 'Nonthaburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Nonthaburi, Nonthaburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nonthaburi"]'::jsonb, false, false),
  (23, null, 'Sit Chui Tai', 'Phetchaburi', 'Phetchaburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Phetchaburi, Phetchaburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Phetchaburi"]'::jsonb, false, false),
  (24, null, 'S. Petchyindee', 'Phetchaburi', 'Phetchaburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Phetchaburi, Phetchaburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Phetchaburi"]'::jsonb, false, false),
  (25, null, 'Hua Hin Muay Thai', 'Nong Ya Plong', 'Prachuap Khiri Khan', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,000+/wk', 'Small camp in Nong Ya Plong, Prachuap Khiri Khan, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Prachuap Khiri Khan"]'::jsonb, false, false),
  (26, null, 'S. Prachuap', 'Prachuap Khiri Khan', 'Prachuap Khiri Khan', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Prachuap Khiri Khan, Prachuap Khiri Khan, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Prachuap Khiri Khan"]'::jsonb, false, false),
  (27, null, 'S. Nakhon Chai', 'Nakhon Pathom', 'Nakhon Pathom', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Nakhon Pathom, Nakhon Pathom, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nakhon Pathom"]'::jsonb, false, false),
  (28, null, 'Ayutthaya Muay Thai', 'Hua Hin', 'Ayutthaya', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,500+/wk', 'Small camp in Hua Hin, Ayutthaya, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Ayutthaya"]'::jsonb, false, false),
  (29, null, 'S. Sak Siam', 'Saraburi', 'Saraburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Saraburi, Saraburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Saraburi"]'::jsonb, false, false),
  (30, null, 'S. Lopburi', 'Lopburi', 'Lopburi', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Lopburi, Lopburi, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Lopburi"]'::jsonb, false, false),
  (31, null, 'S. Chan Thong', 'Samut Sakhon', 'Samut Sakhon', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Samut Sakhon, Samut Sakhon, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Samut Sakhon"]'::jsonb, false, false),
  (32, null, 'S. Pathum Thani', 'Pathum Thani', 'Pathum Thani', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Pathum Thani, Pathum Thani, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Pathum Thani"]'::jsonb, false, false),
  (33, null, 'S. Chai Nat', 'Chai Nat', 'Chai Nat', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Chai Nat, Chai Nat, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Chai Nat"]'::jsonb, false, false),
  (34, null, 'S. Sing Buri', 'Sing Buri', 'Sing Buri', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Sing Buri, Sing Buri, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Sing Buri"]'::jsonb, false, false),
  (35, null, 'S. Ang Thong', 'Ang Thong', 'Ang Thong', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Ang Thong, Ang Thong, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Ang Thong"]'::jsonb, false, false),
  (36, null, 'S. Suphan Buri', 'Suphan Buri', 'Suphan Buri', 'Central', 'Central Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Suphan Buri, Suphan Buri, focused on Muay Thai. It offers Bangkok access, stadium culture, and central Thailand routes, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Suphan Buri"]'::jsonb, false, true),
  (37, null, 'Lanna Muay Thai', 'Santitham', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿6,000+/wk', 'Small camp in Santitham, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (38, null, 'The Camp Muay Thai Resort & Academy', 'Mae Rim', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿10,000+/wk', 'Small camp in Mae Rim, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (39, null, 'Fairtex Chiang Mai', 'Mae Taeng', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai","MMA"]'::jsonb, 'à¸¿7,000+/wk', 'Small camp in Mae Taeng, Chiang Mai, focused on Muay Thai, MMA. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["MMA included","Small local gym","Chiang Mai"]'::jsonb, true, true),
  (40, null, 'Santai Muay Thai', 'San Kamphaeng', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿7,500+/wk', 'Small camp in San Kamphaeng, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (41, null, 'Sitsongpeenong Chiang Mai', 'San Pa Tong', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿7,000+/wk', 'Small camp in San Pa Tong, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (42, null, 'Sor Yodkhunpon Gym', 'Hang Dong', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,500+/wk', 'Small camp in Hang Dong, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (43, null, 'Hongthong Muaythai Gym', 'Doi Saket', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,500+/wk', 'Small camp in Doi Saket, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (44, null, 'Manasak Muay Thai', 'Nimman', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,000+/wk', 'Small camp in Nimman, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (45, null, 'BBN Boxing Gym', 'Chiang Mai', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai","Boxing"]'::jsonb, 'à¸¿5,000+/wk', 'Small camp in Chiang Mai, Chiang Mai, focused on Muay Thai, Boxing. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (46, null, 'Buakaw Banchamek Gym', 'Chiang Mai', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿7,000+/wk', 'Small camp in Chiang Mai, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (47, null, 'Chiang Mai Muay Thai Gym', 'Chiang Mai', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,500+/wk', 'Small camp in Chiang Mai, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (48, null, 'Por Silaphai Gym', 'Chiang Mai', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,500+/wk', 'Small camp in Chiang Mai, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (49, null, 'Stingclub Boxing Gym', 'Chiang Mai', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai","Boxing"]'::jsonb, 'à¸¿4,500+/wk', 'Small camp in Chiang Mai, Chiang Mai, focused on Muay Thai, Boxing. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (50, null, 'Sasiprapa Gym', 'Chiang Mai', 'Chiang Mai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,000+/wk', 'Small camp in Chiang Mai, Chiang Mai, focused on Muay Thai. It offers long-stay value and mountain-city lifestyle, and is suitable for international trainees comparing practical training bases in Thailand.', '["Small local gym","Chiang Mai"]'::jsonb, true, true),
  (51, null, 'Charnchai Muay Thai (Pai)', 'Pai', 'Mae Hong Son', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,500+/wk', 'Small camp in Pai, Mae Hong Son, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Mae Hong Son"]'::jsonb, false, true),
  (52, null, 'S. Mae Hong Son', 'Mae Hong Son', 'Mae Hong Son', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Mae Hong Son, Mae Hong Son, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Mae Hong Son"]'::jsonb, false, true),
  (53, null, 'Chiang Rai Boxing Club', 'Chiang Rai', 'Chiang Rai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,500+/wk', 'Small camp in Chiang Rai, Chiang Rai, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Chiang Rai"]'::jsonb, false, true),
  (54, null, 'S. Chiang Saen', 'Chiang Saen', 'Chiang Rai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Chiang Saen, Chiang Rai, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Chiang Rai"]'::jsonb, false, true),
  (55, null, 'S. Lampang', 'Lampang', 'Lampang', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Lampang, Lampang, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Lampang"]'::jsonb, false, true),
  (56, null, 'S. Lamphun', 'Lamphun', 'Lamphun', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Lamphun, Lamphun, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Lamphun"]'::jsonb, false, true),
  (57, null, 'S. Nan', 'Nan', 'Nan', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Nan, Nan, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nan"]'::jsonb, false, true),
  (58, null, 'S. Phrae', 'Phrae', 'Phrae', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Phrae, Phrae, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Phrae"]'::jsonb, false, true),
  (59, null, 'S. Phayao', 'Phayao', 'Phayao', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Phayao, Phayao, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Phayao"]'::jsonb, false, true),
  (60, null, 'S. Uttaradit', 'Uttaradit', 'Uttaradit', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Uttaradit, Uttaradit, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Uttaradit"]'::jsonb, false, true),
  (61, null, 'S. Phitsanulok', 'Phitsanulok', 'Phitsanulok', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Phitsanulok, Phitsanulok, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Phitsanulok"]'::jsonb, false, true),
  (62, null, 'S. Sukhothai', 'Sukhothai', 'Sukhothai', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Sukhothai, Sukhothai, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Sukhothai"]'::jsonb, false, true),
  (63, null, 'S. Tak', 'Tak', 'Tak', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Tak, Tak, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Tak"]'::jsonb, false, true),
  (64, null, 'S. Kamphaeng Phet', 'Kamphaeng Phet', 'Kamphaeng Phet', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Kamphaeng Phet, Kamphaeng Phet, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Kamphaeng Phet"]'::jsonb, false, true),
  (65, null, 'S. Phichit', 'Phichit', 'Phichit', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Phichit, Phichit, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Phichit"]'::jsonb, false, true),
  (66, null, 'S. Phetchabun', 'Phetchabun', 'Phetchabun', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Phetchabun, Phetchabun, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Phetchabun"]'::jsonb, false, true),
  (67, null, 'S. Nakhon Sawan', 'Nakhon Sawan', 'Nakhon Sawan', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Nakhon Sawan, Nakhon Sawan, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nakhon Sawan"]'::jsonb, false, true),
  (68, null, 'S. Uthai Thani', 'Uthai Thani', 'Uthai Thani', 'North', 'Northern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Uthai Thani, Uthai Thani, focused on Muay Thai. It offers mountain cities, long-stay value, and technical Thai training, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Uthai Thani"]'::jsonb, false, true),
  (69, null, 'S. Nakhon Ratchasima (Korat)', 'Nakhon Ratchasima', 'Nakhon Ratchasima', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,500+/wk', 'Small camp in Nakhon Ratchasima, Nakhon Ratchasima, focused on Muay Thai. It offers Korat and the gateway to Isan, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nakhon Ratchasima"]'::jsonb, false, true),
  (70, null, 'Sor Suphan Gym', 'Nakhon Ratchasima', 'Nakhon Ratchasima', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,500+/wk', 'Small camp in Nakhon Ratchasima, Nakhon Ratchasima, focused on Muay Thai. It offers Korat and the gateway to Isan, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nakhon Ratchasima"]'::jsonb, false, true),
  (71, null, 'S. Khon Kaen', 'Khon Kaen', 'Khon Kaen', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,500+/wk', 'Small camp in Khon Kaen, Khon Kaen, focused on Muay Thai. It offers a university city and central Isan base, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Khon Kaen"]'::jsonb, false, true),
  (72, null, 'Khon Kaen Muay Thai', 'Khon Kaen', 'Khon Kaen', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,000+/wk', 'Small camp in Khon Kaen, Khon Kaen, focused on Muay Thai. It offers a university city and central Isan base, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Khon Kaen"]'::jsonb, false, true),
  (73, null, 'S. Udon Thani', 'Udon Thani', 'Udon Thani', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Udon Thani, Udon Thani, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Udon Thani"]'::jsonb, false, true),
  (74, null, 'S. Ubon Ratchathani', 'Ubon Ratchathani', 'Ubon Ratchathani', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Ubon Ratchathani, Ubon Ratchathani, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Ubon Ratchathani"]'::jsonb, false, true),
  (75, null, 'S. Buriram', 'Buriram', 'Buriram', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Buriram, Buriram, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Buriram"]'::jsonb, false, true),
  (76, null, 'S. Surin', 'Surin', 'Surin', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Surin, Surin, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Surin"]'::jsonb, false, true),
  (77, null, 'S. Roi Et', 'Roi Et', 'Roi Et', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Roi Et, Roi Et, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Roi Et"]'::jsonb, false, true),
  (78, null, 'S. Maha Sarakham', 'Maha Sarakham', 'Maha Sarakham', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Maha Sarakham, Maha Sarakham, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Maha Sarakham"]'::jsonb, false, true),
  (79, null, 'S. Kalasin', 'Kalasin', 'Kalasin', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Kalasin, Kalasin, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Kalasin"]'::jsonb, false, true),
  (80, null, 'S. Sakon Nakhon', 'Sakon Nakhon', 'Sakon Nakhon', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Sakon Nakhon, Sakon Nakhon, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Sakon Nakhon"]'::jsonb, false, true),
  (81, null, 'S. Nakhon Phanom', 'Nakhon Phanom', 'Nakhon Phanom', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Nakhon Phanom, Nakhon Phanom, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nakhon Phanom"]'::jsonb, false, true),
  (82, null, 'S. Mukdahan', 'Mukdahan', 'Mukdahan', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Mukdahan, Mukdahan, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Mukdahan"]'::jsonb, false, true),
  (83, null, 'S. Nong Khai', 'Nong Khai', 'Nong Khai', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Nong Khai, Nong Khai, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nong Khai"]'::jsonb, false, true),
  (84, null, 'S. Loei', 'Loei', 'Loei', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Loei, Loei, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Loei"]'::jsonb, false, true),
  (85, null, 'S. Chaiyaphum', 'Chaiyaphum', 'Chaiyaphum', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Chaiyaphum, Chaiyaphum, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Chaiyaphum"]'::jsonb, false, true),
  (86, null, 'S. Yasothon', 'Yasothon', 'Yasothon', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Yasothon, Yasothon, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Yasothon"]'::jsonb, false, true),
  (87, null, 'S. Amnat Charoen', 'Amnat Charoen', 'Amnat Charoen', 'Northeast', 'Northeast / Isan', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels","Long stay"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Amnat Charoen, Amnat Charoen, focused on Muay Thai. It offers traditional Isan fight culture and affordable local gyms, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Amnat Charoen"]'::jsonb, false, true),
  (88, null, 'Fairtex Training Center', 'Pattaya', 'Chonburi', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai","MMA","BJJ"]'::jsonb, 'à¸¿8,000+/wk', 'Small camp in Pattaya, Chonburi, focused on Muay Thai, MMA, BJJ. It offers Pattaya access and beach-city convenience, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","MMA included","Small local gym"]'::jsonb, true, true),
  (89, null, 'Kombat Group Pattaya', 'Pattaya', 'Chonburi', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai","MMA","BJJ","Boxing"]'::jsonb, 'à¸¿7,000+/wk', 'Small camp in Pattaya, Chonburi, focused on Muay Thai, MMA, BJJ, Boxing. It offers Pattaya access and beach-city convenience, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","MMA included","Small local gym"]'::jsonb, true, true),
  (90, null, 'Venum Training Camp', 'Pattaya', 'Chonburi', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai","MMA","BJJ","Boxing"]'::jsonb, 'à¸¿7,500+/wk', 'Small camp in Pattaya, Chonburi, focused on Muay Thai, MMA, BJJ, Boxing. It offers Pattaya access and beach-city convenience, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","MMA included","Small local gym"]'::jsonb, true, true),
  (91, null, 'Pattaya Boxing World', 'Pattaya', 'Chonburi', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai","Boxing"]'::jsonb, 'à¸¿5,500+/wk', 'Small camp in Pattaya, Chonburi, focused on Muay Thai, Boxing. It offers Pattaya access and beach-city convenience, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Chonburi"]'::jsonb, true, true),
  (92, null, 'Dragon Muay Thai', 'Pattaya', 'Chonburi', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai","Fitness"]'::jsonb, 'à¸¿5,000+/wk', 'Small camp in Pattaya, Chonburi, focused on Muay Thai, Fitness. It offers Pattaya access and beach-city convenience, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Chonburi"]'::jsonb, true, true),
  (93, null, 'Sit Khun Ma', 'Rayong', 'Rayong', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,000+/wk', 'Small camp in Rayong, Rayong, focused on Muay Thai. It offers Pattaya, Chonburi, and beach-city training access, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Rayong"]'::jsonb, false, true),
  (94, null, 'Sombat Muay Thai', 'Chachoengsao', 'Chachoengsao', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,000+/wk', 'Small camp in Chachoengsao, Chachoengsao, focused on Muay Thai. It offers Pattaya, Chonburi, and beach-city training access, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Chachoengsao"]'::jsonb, false, true),
  (95, null, 'Sit Boonlert', 'Prachin Buri', 'Prachin Buri', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Prachin Buri, Prachin Buri, focused on Muay Thai. It offers Pattaya, Chonburi, and beach-city training access, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Prachin Buri"]'::jsonb, false, true),
  (96, null, 'A. Benchamat', 'Chanthaburi', 'Chanthaburi', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Chanthaburi, Chanthaburi, focused on Muay Thai. It offers Pattaya, Chonburi, and beach-city training access, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Chanthaburi"]'::jsonb, false, true),
  (97, null, 'S. Trat', 'Trat', 'Trat', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Trat, Trat, focused on Muay Thai. It offers Pattaya, Chonburi, and beach-city training access, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Trat"]'::jsonb, false, true),
  (98, null, 'S. Sa Kaeo', 'Sa Kaeo', 'Sa Kaeo', 'East', 'Eastern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Sa Kaeo, Sa Kaeo, focused on Muay Thai. It offers Pattaya, Chonburi, and beach-city training access, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Sa Kaeo"]'::jsonb, false, true),
  (99, null, 'Tiger Muay Thai', 'Chalong', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai","MMA","BJJ","Yoga"]'::jsonb, 'à¸¿10,000+/wk', 'Small camp in Chalong, Phuket, focused on Muay Thai, MMA, BJJ, Yoga. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Yoga included","MMA included"]'::jsonb, true, true),
  (100, null, 'AKA Thailand', 'Chalong', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai","MMA"]'::jsonb, 'à¸¿12,000+/wk', 'Small camp in Chalong, Phuket, focused on Muay Thai, MMA. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","MMA included","Small local gym"]'::jsonb, true, true),
  (101, null, 'Phuket Top Team', 'Chalong', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai","MMA","BJJ","Wrestling"]'::jsonb, 'à¸¿9,000+/wk', 'Small camp in Chalong, Phuket, focused on Muay Thai, MMA, BJJ, Wrestling. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","MMA included","Small local gym"]'::jsonb, true, true),
  (102, null, 'Sinbi Muay Thai', 'Chalong', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿7,000+/wk', 'Small camp in Chalong, Phuket, focused on Muay Thai. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Phuket"]'::jsonb, true, true),
  (103, null, 'Bang Tao Muay Thai', 'Chalong', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai","Fitness"]'::jsonb, 'à¸¿6,500+/wk', 'Small camp in Chalong, Phuket, focused on Muay Thai, Fitness. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Phuket"]'::jsonb, true, true),
  (104, null, 'Eagle Muay Thai', 'Chalong', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai","MMA"]'::jsonb, 'à¸¿6,000+/wk', 'Small camp in Chalong, Phuket, focused on Muay Thai, MMA. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","MMA included","Small local gym"]'::jsonb, true, true),
  (105, null, 'Chalong Muay Thai Live', 'Chalong', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿6,500+/wk', 'Small camp in Chalong, Phuket, focused on Muay Thai. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Phuket"]'::jsonb, true, true),
  (106, null, 'Emerald Muay Thai', 'Chalong', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿6,000+/wk', 'Small camp in Chalong, Phuket, focused on Muay Thai. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Phuket"]'::jsonb, true, true),
  (107, null, 'Patong Boxing Stadium', 'Thalang', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿6,500+/wk', 'Small camp in Thalang, Phuket, focused on Muay Thai. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Phuket"]'::jsonb, true, true),
  (108, null, 'Sitsiam Muay Thai', 'Bang Tao', 'Phuket', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,500+/wk', 'Small camp in Bang Tao, Phuket, focused on Muay Thai. It offers international camp scene and beach recovery, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Phuket"]'::jsonb, true, true),
  (109, null, 'Rawai Muay Thai', 'Rawai', 'Phang Nga', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿7,000+/wk', 'Small camp in Rawai, Phang Nga, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Phang Nga"]'::jsonb, true, true),
  (110, null, 'Honour Muay Thai', 'Chalong', 'Krabi', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,000+/wk', 'Small camp in Chalong, Krabi, focused on Muay Thai. It offers beach access and relaxed southern atmosphere, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Krabi"]'::jsonb, true, true),
  (111, null, 'KS Muay Thai', 'Chalong', 'Krabi', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,500+/wk', 'Small camp in Chalong, Krabi, focused on Muay Thai. It offers beach access and relaxed southern atmosphere, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Krabi"]'::jsonb, true, true),
  (112, null, 'Punch It Gym', 'Patong', 'Surat Thani', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,500+/wk', 'Small camp in Patong, Surat Thani, focused on Muay Thai. It offers island lifestyle around Koh Samui and nearby islands, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Surat Thani"]'::jsonb, true, true),
  (113, null, 'Lamai Muay Thai', 'Kathu', 'Surat Thani', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿6,000+/wk', 'Small camp in Kathu, Surat Thani, focused on Muay Thai. It offers island lifestyle around Koh Samui and nearby islands, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Surat Thani"]'::jsonb, true, true),
  (114, null, 'Samui International Muay Thai', 'Khao Lak', 'Surat Thani', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["On-site rooms","Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿5,500+/wk', 'Small camp in Khao Lak, Surat Thani, focused on Muay Thai. It offers island lifestyle around Koh Samui and nearby islands, and is suitable for international trainees comparing practical training bases in Thailand.', '["Beach access","Small local gym","Surat Thani"]'::jsonb, true, true),
  (115, null, 'Kiat Moo 7', 'Nakhon Si Thammarat', 'Nakhon Si Thammarat', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,000+/wk', 'Small camp in Nakhon Si Thammarat, Nakhon Si Thammarat, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nakhon Si Thammarat"]'::jsonb, false, true),
  (116, null, 'S. Nakhon Si Thammarat', 'Nakhon Si Thammarat', 'Nakhon Si Thammarat', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Nakhon Si Thammarat, Nakhon Si Thammarat, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Nakhon Si Thammarat"]'::jsonb, false, true),
  (117, null, 'Hat Yai Muay Thai', 'Hat Yai', 'Songkhla', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿4,000+/wk', 'Small camp in Hat Yai, Songkhla, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Songkhla"]'::jsonb, false, true),
  (118, null, 'S. Songkhla', 'Songkhla', 'Songkhla', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Songkhla, Songkhla, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Songkhla"]'::jsonb, false, true),
  (119, null, 'Kiat Kasem', 'Phatthalung', 'Phatthalung', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿3,000+/wk', 'Small camp in Phatthalung, Phatthalung, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Phatthalung"]'::jsonb, false, true),
  (120, null, 'S. Trang', 'Trang', 'Trang', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Trang, Trang, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Trang"]'::jsonb, false, true),
  (121, null, 'Tayat Look Ngu Hao', 'Satun', 'Satun', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Satun, Satun, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Satun"]'::jsonb, false, true),
  (122, null, 'S. Chumphon', 'Chumphon', 'Chumphon', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Chumphon, Chumphon, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Chumphon"]'::jsonb, false, true),
  (123, null, 'S. Ranong', 'Ranong', 'Ranong', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Ranong, Ranong, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Ranong"]'::jsonb, false, true),
  (124, null, 'S. Yala', 'Yala', 'Yala', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Yala, Yala, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Yala"]'::jsonb, false, true),
  (125, null, 'S. Pattani', 'Pattani', 'Pattani', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Pattani, Pattani, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Pattani"]'::jsonb, false, true),
  (126, null, 'S. Narathiwat', 'Narathiwat', 'Narathiwat', 'South', 'Southern Thailand', '["Beginner","Intermediate"]'::jsonb, '["Nearby hotels"]'::jsonb, '["Muay Thai"]'::jsonb, 'à¸¿2,500+/wk', 'Small camp in Narathiwat, Narathiwat, focused on Muay Thai. It offers island gyms, beach recovery, and traveller-friendly camp life, and is best for visitors seeking a more local Thai gym atmosphere.', '["Small local gym","Narathiwat"]'::jsonb, false, true)
on conflict (id) do update set
  rank = excluded.rank,
  name = excluded.name,
  city = excluded.city,
  province = excluded.province,
  region = excluded.region,
  area = excluded.area,
  levels = excluded.levels,
  stay = excluded.stay,
  focus = excluded.focus,
  price_label = excluded.price_label,
  description = excluded.description,
  highlights = excluded.highlights,
  english_friendly = excluded.english_friendly,
  hidden = excluded.hidden;

-- Default training packages derived from each camp weekly base price.
delete from training_packages;
insert into training_packages (camp_id, name, duration_days, price_thb, billing_unit, description, active, sort_order)
select id, '1 Week Training', 7, coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::int, 5000), 'trainee', 'Group classes, pad work, clinch basics, and gym access.', true, 10 from camps
union all
select id, '2 Week Training', 14, round(coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::numeric, 5000) * 1.85)::int, 'trainee', 'Best for travellers who want stronger technique gains.', true, 20 from camps
union all
select id, '3 Week Training', 21, round(coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::numeric, 5000) * 2.65)::int, 'trainee', 'A balanced training block for deeper routine, conditioning, and local rhythm.', true, 30 from camps
union all
select id, '1 Month Training', 28, round(coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::numeric, 5000) * 3.45)::int, 'trainee', 'Longer stay package for real progress and local rhythm.', true, 40 from camps
union all
select id, '2 Month Training', 56, round(coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::numeric, 5000) * 6.35)::int, 'trainee', 'Long-stay training package with monthly-rate value.', true, 50 from camps
union all
select id, '3 Month Training', 84, round(coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::numeric, 5000) * 9)::int, 'trainee', 'Extended stay training package for serious routine and long-term progress.', true, 60 from camps;

-- Default accommodation options derived from each camp weekly base price.
delete from accommodation_options;
insert into accommodation_options (camp_id, name, label, room_type, billing_unit, price_thb, capacity, distance_text, photo_url, description, amenities, active, sort_order)
select id, 'No accommodation', 'No accommodation', 'none', 'none', 0, 0, 'Training only', './assets/hero-muaythai-camp.png', 'Training only. Guest already has their own hotel or apartment.', '["Training only", "No room charge", "Use your own stay"]'::jsonb, true, 10 from camps
union all
select id, 'Shared room', city || ' Shared Room', 'shared', 'bed', round(coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::numeric, 5000) * 0.35)::int, 1, case when stay ? 'On-site rooms' then 'On-site or nearby' else '3-5 min walk' end, './assets/hero-muaythai-camp.png', 'Budget shared-room option near the camp.', '["Shared room", "Shared bathroom", "Wi-Fi", "Budget friendly"]'::jsonb, true, 20 from camps
union all
select id, 'Camp guesthouse', city || ' Camp Guesthouse', 'private', 'room', round(coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::numeric, 5000) * 0.65)::int, 3, case when stay ? 'On-site rooms' then 'On-site' else '3-5 min walk' end, './assets/hero-muaythai-camp.png', 'Simple private room close to training.', '["Private room", "Air-con", "Wi-Fi", "Laundry nearby"]'::jsonb, true, 30 from camps
union all
select id, 'Training residence', city || ' Training Residence', 'private', 'room', round(coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::numeric, 5000) * 1.05)::int, 3, '5-8 min walk', './assets/popup-muaythai-training.png', 'Comfortable trainee-friendly stay near the camp.', '["Queen bed", "Desk", "Mini fridge", "Weekly cleaning"]'::jsonb, true, 40 from camps
union all
select id, 'Recovery hotel', city || ' Recovery Hotel', 'hotel', 'room', round(coalesce(nullif(regexp_replace(price_label, '\D', '', 'g'), '')::numeric, 5000) * 1.55)::int, 3, '8-12 min ride', './assets/hero-muaythai-training-loop.webp', 'Quieter hotel option for recovery days, couples, or longer stays.', '["Pool access", "Breakfast", "Gym access", "24h reception"]'::jsonb, true, 50 from camps;

-- Default transfer rules.
delete from transfer_options;
insert into transfer_options (region, vehicle_type, min_people, max_people, one_way_thb, note, active) values
  ('Central', 'Private Car', 1, 4, 1200, '1-4 trainees can use a standard private car.', true),
  ('Central', 'Private Van', 5, 8, 2220, '5-8 trainees require 1 private van with extra luggage space.', true),
  ('Central', '2 Private Vans', 9, 16, 4440, '9-16 trainees require 2 vans for passengers and luggage.', true),
  ('North', 'Private Car', 1, 4, 900, '1-4 trainees can use a standard private car.', true),
  ('North', 'Private Van', 5, 8, 1665, '5-8 trainees require 1 private van with extra luggage space.', true),
  ('North', '2 Private Vans', 9, 16, 3330, '9-16 trainees require 2 vans for passengers and luggage.', true),
  ('Northeast', 'Private Car', 1, 4, 1100, '1-4 trainees can use a standard private car.', true),
  ('Northeast', 'Private Van', 5, 8, 2035, '5-8 trainees require 1 private van with extra luggage space.', true),
  ('Northeast', '2 Private Vans', 9, 16, 4070, '9-16 trainees require 2 vans for passengers and luggage.', true),
  ('East', 'Private Car', 1, 4, 1600, '1-4 trainees can use a standard private car.', true),
  ('East', 'Private Van', 5, 8, 2960, '5-8 trainees require 1 private van with extra luggage space.', true),
  ('East', '2 Private Vans', 9, 16, 5920, '9-16 trainees require 2 vans for passengers and luggage.', true),
  ('South', 'Private Car', 1, 4, 1200, '1-4 trainees can use a standard private car.', true),
  ('South', 'Private Van', 5, 8, 2220, '5-8 trainees require 1 private van with extra luggage space.', true),
  ('South', '2 Private Vans', 9, 16, 4440, '9-16 trainees require 2 vans for passengers and luggage.', true);

