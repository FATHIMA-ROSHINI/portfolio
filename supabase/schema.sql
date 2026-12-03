-- Supabase PostgreSQL schema for Fathima Roshini Portfolio Backend
-- Run this inside Supabase -> SQL Editor

create extension if not exists "pgcrypto";

-- 1. Client Project Inquiries & Collaboration Requests
create table if not exists public.project_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  inquiry_type text not null,
  message text not null,
  timeline text,
  budget_tier text,
  reference_project text,
  source text default 'portfolio-web',
  created_at timestamptz not null default now()
);

-- 2. Public Work Reviews & Collaboration Signals
create table if not exists public.work_reviews (
  id uuid primary key default gen_random_uuid(),
  project_id text not null,
  project_title text not null,
  reviewer_name text not null,
  reviewer_role text not null default 'Client / Collaborator',
  rating integer not null check (rating >= 1 and rating <= 5),
  focus_area text not null,
  comment text not null,
  collab_interest boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_work_reviews_created_at
  on public.work_reviews (created_at desc);

create index if not exists idx_work_reviews_project_id
  on public.work_reviews (project_id);

-- Enable Row Level Security (API routes use Service Role Key; anon reads allowed on public reviews)
alter table public.project_inquiries enable row level security;
alter table public.work_reviews enable row level security;

create policy "Public can read work reviews"
  on public.work_reviews
  for select
  using (true);
