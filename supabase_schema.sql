-- =====================================================================
-- CECYTO Vial · Esquema para Supabase (PostgreSQL)
-- Ejecuta TODO este archivo en: Supabase > SQL Editor > New query > Run
-- Reemplaza a database.sql (MySQL).
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1) USERS: cuentas. El rol solo puede ser 'admin' o 'usuario'.
--    El registro público SIEMPRE crea 'usuario' (lo fuerza app.py y el DEFAULT).
-- ---------------------------------------------------------------------
create table if not exists public.users (
  id              uuid primary key default gen_random_uuid(),
  nombre          varchar(100) not null,
  correo          varchar(254) not null unique,
  password_hash   text         not null,                -- hash (werkzeug), nunca texto plano
  rol             text         not null default 'usuario'
                  check (rol in ('admin','usuario')),
  fecha_registro  timestamptz  not null default now()
);
create index if not exists users_rol_idx on public.users (rol);

-- ---------------------------------------------------------------------
-- 2) CITIZEN_FEEDBACK: propuestas ciudadanas y opiniones del sitio.
--    "comentario" guarda la descripción (propuesta) o el comentario (opinión).
-- ---------------------------------------------------------------------
create table if not exists public.citizen_feedback (
  id               bigint generated always as identity primary key,
  user_id          uuid not null references public.users(id) on delete cascade,
  tipo             text not null check (tipo in ('propuesta','opinion')),
  nombre_mostrado  varchar(60)  not null default 'Anónimo',
  categoria        varchar(60)  not null default 'General',
  zona             varchar(100) not null default '',
  titulo           varchar(90)  not null default '',
  calificacion     smallint check (calificacion between 1 and 5),  -- solo opiniones
  comentario       text not null check (char_length(comentario) between 1 and 600),
  fecha            timestamptz not null default now()
);
create index if not exists feedback_user_idx  on public.citizen_feedback (user_id);
create index if not exists feedback_fecha_idx on public.citizen_feedback (fecha desc);

-- ---------------------------------------------------------------------
-- 3) ROAD_STATS: estadísticas históricas de faltas viales e incidentes
--    en Villa Victoria. Alimenta el módulo "Estadísticas" del usuario.
--    Se crea VACÍA: carga aquí datos OFICIALES (no inventes cifras).
-- ---------------------------------------------------------------------
create table if not exists public.road_stats (
  id         bigint generated always as identity primary key,
  anio       smallint not null check (anio between 1990 and 2100),
  tipo       text     not null check (tipo in ('falta_vial','incidente')),
  categoria  varchar(80) not null,             -- ej. 'Exceso de velocidad', 'Choque'
  cantidad   integer  not null check (cantidad >= 0),
  fuente     varchar(160) not null default '', -- ej. dependencia que publicó la cifra
  created_at timestamptz not null default now()
);
create index if not exists road_stats_anio_idx on public.road_stats (anio);

-- Ejemplo de carga (DESCOMENTA y reemplaza por datos reales y su fuente):
-- insert into public.road_stats (anio,tipo,categoria,cantidad,fuente) values
--   (2023,'falta_vial','Exceso de velocidad', 0,'<fuente oficial>'),
--   (2023,'incidente','Choque',               0,'<fuente oficial>');

-- =====================================================================
-- PERMISOS Y SEGURIDAD (Row Level Security)
-- La app Flask usa la SERVICE ROLE KEY (solo en el servidor): esa llave
-- se salta RLS por diseño. Con RLS activado y SIN políticas para
-- anon/authenticated, nadie que tenga la anon key pública puede leer ni
-- escribir users ni citizen_feedback: nadie puede "hacerse admin" por API.
-- =====================================================================
alter table public.users            enable row level security;
alter table public.citizen_feedback enable row level security;
alter table public.road_stats       enable row level security;

-- Quita todo acceso directo a los roles públicos de la API.
revoke all on public.users            from anon, authenticated;
revoke all on public.citizen_feedback from anon, authenticated;
revoke all on public.road_stats       from anon, authenticated;

-- Acceso explícito para el rol de servidor (Flask).
grant select, insert, update, delete on public.users            to service_role;
grant select, insert, update, delete on public.citizen_feedback to service_role;
grant select, insert, update, delete on public.road_stats       to service_role;
grant usage, select on all sequences in schema public            to service_role;

-- Políticas explícitas para service_role (documentan la intención).
drop policy if exists users_service_all    on public.users;
drop policy if exists feedback_service_all on public.citizen_feedback;
drop policy if exists stats_service_all    on public.road_stats;
create policy users_service_all    on public.users            for all to service_role using (true) with check (true);
create policy feedback_service_all on public.citizen_feedback for all to service_role using (true) with check (true);
create policy stats_service_all    on public.road_stats       for all to service_role using (true) with check (true);

-- Defensa extra: el rol de un usuario existente no se puede cambiar a 'admin'
-- desde la API (solo desde el SQL Editor / rol postgres).
create or replace function public.proteger_rol_admin() returns trigger
language plpgsql as $$
begin
  if new.rol = 'admin'
     and current_user not in ('postgres','supabase_admin')
     and tg_op = 'UPDATE' and old.rol is distinct from 'admin' then
    raise exception 'El rol admin solo se asigna desde el SQL Editor.';
  end if;
  return new;
end $$;
drop trigger if exists trg_proteger_rol_admin on public.users;
create trigger trg_proteger_rol_admin before update on public.users
  for each row execute function public.proteger_rol_admin();

-- =====================================================================
-- CREAR EL ADMINISTRADOR (única forma de tener rol 'admin')
-- Opción A (recomendada): python crear_admin.py  -> inserta con hash seguro.
-- Opción B: genera el hash con crear_admin.py --solo-hash y ejecuta:
--   insert into public.users (nombre, correo, password_hash, rol)
--   values ('Administrador','admin@tu-correo.com','<HASH>','admin');
-- Para volver admin a una cuenta existente (desde el SQL Editor):
--   update public.users set rol='admin' where correo='alguien@correo.com';
-- =====================================================================
