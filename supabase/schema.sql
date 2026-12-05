-- Optional Supabase schema for storing contact inquiries from dawod.online
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  service text not null,
  budget text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

-- Allow anonymous visitors to insert inquiries, without reading existing rows
create policy "Allow anonymous insert on inquiries"
  on public.inquiries
  for insert
  to anon
  with check (true);

