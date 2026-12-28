-- WORLDBUILDING PostgreSQL / Supabase Schema
-- Run this migration in your Supabase SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null,
  source text not null default 'contact' check (source in ('contact', 'configurator')),
  full_name text not null,
  business_name text not null default '',
  phone text not null,
  email text not null,
  industry text not null default '',
  services jsonb not null default '[]'::jsonb,
  goals jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  timeline text not null default '',
  budget text,
  description text not null default '',
  status text not null default 'New' check (
    status in ('New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Converted', 'Closed')
  ),
  notes text not null default '',
  ip_address text,
  user_agent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_leads_status on public.leads (status);
create index if not exists idx_leads_created_at on public.leads (created_at desc);

alter table public.leads enable row level security;

-- Only authenticated admins / service role should read or modify leads
create policy "Service role full access on leads"
  on public.leads
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');

create table if not exists public.company_settings (
  id text primary key default 'default',
  company_name text not null default 'WORLDBUILDING',
  contact_email text not null default '',
  contact_phone text not null default '',
  whatsapp_number text not null default '',
  office_location text not null default '',
  updated_at timestamptz not null default now()
);

alter table public.company_settings enable row level security;

create policy "Public read company settings"
  on public.company_settings
  for select
  using (true);

create policy "Service role manage company settings"
  on public.company_settings
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
