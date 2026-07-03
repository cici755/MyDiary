create extension if not exists "pgcrypto";

create table if not exists public.diaries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text,
  content text not null check (char_length(trim(content)) > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists diaries_user_updated_idx
  on public.diaries (user_id, updated_at desc);

alter table public.diaries enable row level security;

drop policy if exists "Users can read their own diaries" on public.diaries;
create policy "Users can read their own diaries"
  on public.diaries
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can create their own diaries" on public.diaries;
create policy "Users can create their own diaries"
  on public.diaries
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own diaries" on public.diaries;
create policy "Users can update their own diaries"
  on public.diaries
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own diaries" on public.diaries;
create policy "Users can delete their own diaries"
  on public.diaries
  for delete
  using (auth.uid() = user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_diaries_updated_at on public.diaries;
create trigger set_diaries_updated_at
  before update on public.diaries
  for each row
  execute function public.set_updated_at();
