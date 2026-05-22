-- ─────────────────────────────────────────────────────────────────────────────
-- Run this SQL in your Supabase project:
--   Dashboard → SQL Editor → New Query → paste and run
-- ─────────────────────────────────────────────────────────────────────────────

-- 1. Auto-create a profile row whenever a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- 2. Row-Level Security policies
-- ─────────────────────────────────────────────────────────────────────────────

-- profiles
alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);


-- templates (public read, no user writes)
alter table public.templates enable row level security;

create policy "Templates are publicly readable"
  on public.templates for select
  using (is_active = true);


-- user_templates
alter table public.user_templates enable row level security;

create policy "Users can view own unlocked templates"
  on public.user_templates for select
  using (auth.uid() = user_id);

create policy "Users can insert own template unlocks"
  on public.user_templates for insert
  with check (auth.uid() = user_id);


-- resumes
alter table public.resumes enable row level security;

create policy "Users own their resumes"
  on public.resumes for all
  using (auth.uid() = user_id);


-- chat_sessions
alter table public.chat_sessions enable row level security;

create policy "Users own their chat sessions"
  on public.chat_sessions for all
  using (auth.uid() = user_id);


-- chat_messages (access via session ownership)
alter table public.chat_messages enable row level security;

create policy "Users can access messages in own sessions"
  on public.chat_messages for all
  using (
    session_id in (
      select id from public.chat_sessions where user_id = auth.uid()
    )
  );


-- transactions
alter table public.transactions enable row level security;

create policy "Users can view own transactions"
  on public.transactions for select
  using (auth.uid() = user_id);


-- exports
alter table public.exports enable row level security;

create policy "Users can view own exports"
  on public.exports for select
  using (auth.uid() = user_id);


-- 3. Seed: insert the 3 free starter templates
-- ─────────────────────────────────────────────────────────────────────────────
insert into public.templates (name, slug, category, thumbnail_url, preview_url, is_pro, sort_order)
values
  ('Minimal Clean',  'minimal-clean',  'minimal',   '/templates/minimal-clean/thumb.png',  '/templates/minimal-clean/preview.png',  false, 1),
  ('Modern Split',   'modern-split',   'minimal',   '/templates/modern-split/thumb.png',   '/templates/modern-split/preview.png',   false, 2),
  ('Compact Header', 'compact-header', 'executive', '/templates/compact-header/thumb.png', '/templates/compact-header/preview.png', false, 3)
on conflict (slug) do nothing;
