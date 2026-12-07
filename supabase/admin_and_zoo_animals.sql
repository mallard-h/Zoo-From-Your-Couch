
/* ---------- 1. Profiles: one row per user, holds their role ---------- */

create table public.profiles (
  id   uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'user' check (role in ('user', 'admin'))
);

alter table public.profiles enable row level security;

-- Users can read their own profile (so the app knows if they're an admin).
-- There is deliberately NO update/insert policy: nobody can change a role from the app.
create policy "Users can read their own profile"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

-- Automatically create a 'user' profile whenever someone signs up
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Create profiles for accounts that already exist (e.g. the ones you made while testing)
insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;

-- Helper used by the security policies below and by our API
create function public.is_admin()
returns boolean
language sql
stable
security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

/* ---------- 2. Zoo animals ---------- */

create table public.zoo_animals (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  species      text not null default '',
  exhibit      text not null default '',   -- where in the zoo to find them
  feeding_time text not null default '',
  image_url    text not null default '',
  description  text not null default '',
  on_display   boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table public.zoo_animals enable row level security;

-- Everyone (even logged out) can see animals that are on display; admins can see all of them
create policy "Anyone can view animals on display"
  on public.zoo_animals for select to anon, authenticated
  using (on_display or public.is_admin());

-- Only admins can add, edit or delete
create policy "Admins can add animals"
  on public.zoo_animals for insert to authenticated
  with check (public.is_admin());

create policy "Admins can edit animals"
  on public.zoo_animals for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "Admins can delete animals"
  on public.zoo_animals for delete to authenticated
  using (public.is_admin());


