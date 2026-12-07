-- =====================================================================
-- CECYTOVIAL · Tabla de MULTAS (ejecuta este archivo UNA vez)
-- Supabase > SQL Editor > New query > pega todo > Run
-- No modifica las tablas que ya tienes (users, citizen_feedback, road_stats).
-- =====================================================================
create table if not exists public.fines (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references public.users(id) on delete cascade,  -- a quién se le asigna
  fecha         date not null,                                                -- fecha de la multa
  matricula     varchar(12) not null,                                         -- placa del vehículo
  tipo          text not null check (tipo in ('leve','media','grave','administrativa','sancion_economica')),
  infraccion    varchar(300) not null,                                        -- descripción de la infracción
  monto         numeric(10,2) not null default 0 check (monto >= 0),          -- importe en pesos
  corralon      boolean not null default false,                               -- ¿incluye sanción de corralón?
  estatus       text not null default 'pendiente' check (estatus in ('pendiente','pagada')),
  fecha_pago    timestamptz,                                                  -- cuándo se marcó como pagada
  pagada_por    text check (pagada_por in ('usuario','admin')),               -- quién la marcó como pagada
  created_at    timestamptz not null default now()
);
create index if not exists fines_user_idx    on public.fines (user_id);
create index if not exists fines_estatus_idx on public.fines (estatus);
create index if not exists fines_fecha_idx   on public.fines (fecha desc);

-- Seguridad: igual que el resto de tablas (solo el servidor Flask con service_role)
alter table public.fines enable row level security;
revoke all on public.fines from anon, authenticated;
grant select, insert, update, delete on public.fines to service_role;
grant usage, select on all sequences in schema public to service_role;
drop policy if exists fines_service_all on public.fines;
create policy fines_service_all on public.fines for all to service_role using (true) with check (true);
