-- Isaac Ameh Masterclass — Supabase (PostgreSQL) Production Schema
-- Paste and run this SQL inside your Supabase SQL Editor when connecting live Supabase credentials.

create table if not exists public.users (
  id text primary key,
  clerk_user_id text unique,
  name text not null,
  email text unique not null,
  role text not null default 'student' check (role in ('student', 'admin')),
  has_premium_access boolean not null default false,
  access_source text not null default 'free',
  access_note text,
  completed_lesson_ids jsonb not null default '[]'::jsonb,
  project_checklist_progress jsonb not null default '{}'::jsonb,
  last_lesson_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.modules (
  id text primary key,
  module_number integer not null,
  code text not null,
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  learning_objectives jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id text primary key,
  module_id text not null references public.modules(id) on delete cascade,
  lesson_order integer not null default 1,
  title text not null,
  description text not null default '',
  duration_minutes integer not null default 15,
  is_free boolean not null default false,
  status text not null default 'published' check (status in ('published', 'outline')),
  learning_objectives jsonb not null default '[]'::jsonb,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.videos (
  id text primary key,
  module_id text not null references public.modules(id) on delete cascade,
  title text not null,
  creator text not null,
  youtube_url text not null,
  video_id text not null,
  what_you_will_learn text not null default '',
  verified boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  id text primary key,
  code text unique not null,
  description text not null default '',
  discount_type text not null check (discount_type in ('fixed_price', 'fixed_off', 'percent_off')),
  value integer not null,
  max_uses integer not null default 1,
  used_count integer not null default 0,
  expires_at timestamptz,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id text primary key,
  reference text unique not null,
  user_id text not null references public.users(id) on delete cascade,
  user_name text not null,
  user_email text not null,
  original_amount_ngn integer not null,
  amount_ngn integer not null,
  coupon_code text,
  currency text not null default 'NGN',
  status text not null check (status in ('verified', 'manual_grant', 'revoked')),
  provider text not null check (provider in ('paystack', 'manual')),
  note text,
  verified_at timestamptz not null default now()
);

create table if not exists public.prompt_templates (
  id text primary key,
  title text not null,
  tool text not null,
  use_case text not null default '',
  prompt text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (server uses SUPABASE_SERVICE_ROLE_KEY strictly on the backend)
alter table public.users enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.videos enable row level security;
alter table public.coupons enable row level security;
alter table public.payments enable row level security;
alter table public.prompt_templates enable row level security;
