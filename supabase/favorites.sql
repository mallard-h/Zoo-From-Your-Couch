-- Creates the table that stores each user's favorite animals.

create table public.favorites (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid()
              references auth.users (id) on delete cascade,
  animal_name text not null,
  animal_data jsonb not null,          -- full animal snapshot so we don't re-spend API Ninjas requests
  created_at  timestamptz not null default now(),
  unique (user_id, animal_name)        -- a user can only favorite an animal once
);

-- Row Level Security: users can only ever touch their own rows.
alter table public.favorites enable row level security;

create policy "Users can view their own favorites"
  on public.favorites for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can add their own favorites"
  on public.favorites for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can remove their own favorites"
  on public.favorites for delete to authenticated
  using ((select auth.uid()) = user_id);
