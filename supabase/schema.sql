-- CreatorPulse Supabase Schema

-- Profiles table (extends auth.users)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text,
  plan text default 'free' check (plan in ('free', 'pro', 'agency')),
  stripe_customer_id text,
  uploads_this_month integer default 0,
  uploads_reset_at timestamptz default date_trunc('month', now()),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Uploads table
create table public.uploads (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  filename text not null,
  row_count integer,
  date_range_start date,
  date_range_end date,
  total_revenue numeric,
  total_views bigint,
  total_watch_hours numeric,
  avg_rpm numeric,
  summary_data jsonb,
  created_at timestamptz default now()
);

alter table public.uploads enable row level security;

create policy "Users can view own uploads"
  on public.uploads for select
  using (auth.uid() = user_id);

create policy "Users can insert own uploads"
  on public.uploads for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own uploads"
  on public.uploads for delete
  using (auth.uid() = user_id);

-- Index for performance
create index uploads_user_id_idx on public.uploads(user_id);
create index uploads_created_at_idx on public.uploads(created_at desc);
