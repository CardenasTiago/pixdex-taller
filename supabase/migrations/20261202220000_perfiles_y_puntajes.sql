-- Pixdex: perfiles de usuario y puntajes del ahorcado (top 10 en tiempo real).
-- Se puede aplicar desde el SQL Editor de Supabase o con `supabase db push`.

-- ---------------------------------------------------------------------------
-- Perfiles: alias público de cada usuario de Supabase Auth
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null check (char_length(trim(username)) between 3 and 20),
  created_at timestamptz not null default now()
);

comment on table public.profiles is 'Alias público de cada usuario registrado.';

-- El alias es único sin distinguir mayúsculas/minúsculas.
create unique index profiles_username_lower_key on public.profiles (lower(username));

alter table public.profiles enable row level security;

-- Los alias se muestran en el ranking y se consultan al registrarse, así que son públicos.
create policy "Perfiles visibles para todos"
  on public.profiles for select
  to anon, authenticated
  using (true);

create policy "Cada usuario edita su propio perfil"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Crear el perfil automáticamente al registrarse, con el alias enviado en signUp().
-- La función vive en un esquema no expuesto por la API.
create schema if not exists private;

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'username'), ''), split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- Perfiles para los usuarios que ya existían antes de esta migración.
insert into public.profiles (id, username)
select u.id, coalesce(nullif(trim(u.raw_user_meta_data ->> 'username'), ''), split_part(u.email, '@', 1))
from auth.users u
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Puntajes del ahorcado
-- ---------------------------------------------------------------------------
create table public.hangman_scores (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  score integer not null check (score >= 0),
  created_at timestamptz not null default now()
);

comment on table public.hangman_scores is 'Puntaje final de cada partida del ahorcado.';

create index hangman_scores_ranking_idx on public.hangman_scores (score desc, created_at asc);
create index hangman_scores_user_id_idx on public.hangman_scores (user_id);

alter table public.hangman_scores enable row level security;

create policy "Puntajes visibles para todos"
  on public.hangman_scores for select
  to anon, authenticated
  using (true);

create policy "Cada usuario guarda sus propios puntajes"
  on public.hangman_scores for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- ---------------------------------------------------------------------------
-- Permisos mínimos para la API (las políticas RLS filtran las filas)
-- ---------------------------------------------------------------------------
revoke all on public.profiles, public.hangman_scores from anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant update (username) on public.profiles to authenticated;
grant select on public.hangman_scores to anon, authenticated;
grant insert (score) on public.hangman_scores to authenticated;

-- ---------------------------------------------------------------------------
-- Realtime: emitir los INSERT de puntajes a los clientes suscritos
-- ---------------------------------------------------------------------------
alter publication supabase_realtime add table public.hangman_scores;
