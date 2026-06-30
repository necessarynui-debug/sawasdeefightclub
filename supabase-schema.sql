-- =============================================
-- Sawasdee Fight Club — Supabase Schema
-- วิธีใช้: ไปที่ Supabase → SQL Editor → วางโค้ดนี้แล้วกด Run
-- =============================================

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
  highlights    jsonb default '[]',
  english_friendly boolean default true,
  hidden        boolean default false,
  created_at    timestamptz default now()
);

-- เปิด Row Level Security (อ่านได้ทุกคน ไม่ต้อง login)
alter table camps enable row level security;

create policy "Public read access"
  on camps for select
  using (true);

-- Index สำหรับ filter
create index if not exists camps_region_idx on camps(region);
create index if not exists camps_hidden_idx on camps(hidden);
