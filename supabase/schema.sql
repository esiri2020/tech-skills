-- ============================================================
-- Checkmate To-Do App — Supabase Schema
-- Paste this into Supabase Dashboard > SQL Editor > Run
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- PROFILES
-- ============================================================
create table if not exists public.profiles (
  id uuid references auth.users (id) on delete cascade primary key,
  email text not null,
  created_at timestamptz default now() not null
);

-- Enable Row Level Security
alter table public.profiles enable row level security;

-- Policies
create policy "Users can view their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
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

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- TASKS
-- ============================================================
create type if not exists public.task_priority as enum ('low', 'medium', 'high');

create table if not exists public.tasks (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles (id) on delete cascade not null,
  title text not null,
  is_completed boolean default false not null,
  priority public.task_priority default 'medium' not null,
  due_date timestamptz,
  position integer default 0 not null,
  created_at timestamptz default now() not null
);

-- Enable Row Level Security
alter table public.tasks enable row level security;

-- Policies
create policy "Users can view their own tasks"
  on public.tasks for select
  using (auth.uid() = user_id);

create policy "Users can insert their own tasks"
  on public.tasks for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own tasks"
  on public.tasks for update
  using (auth.uid() = user_id);

create policy "Users can delete their own tasks"
  on public.tasks for delete
  using (auth.uid() = user_id);

-- Index for performance
create index if not exists tasks_user_id_idx on public.tasks (user_id);
create index if not exists tasks_position_idx on public.tasks (user_id, position);
