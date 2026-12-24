-- Huerto Listo: gastos, otros ingresos y datos para Google Sheets.
-- Se puede correr de nuevo sin perder datos. Usa public.es_admin() y public.pedidos, que ya existen.

create table if not exists public.gastos (
  id bigint generated always as identity primary key,
  tipo text not null default 'gasto' check (tipo in ('gasto', 'ingreso')),  -- ingreso: venta que no está en Pedidos
  fecha date not null default ((now() at time zone 'America/Santiago')::date),
  monto int not null check (monto > 0),
  categoria text not null check (length(categoria) between 1 and 60),       -- en un ingreso: el canal de venta
  detalle text not null default '' check (length(detalle) <= 300),
  proveedor text not null default '' check (length(proveedor) <= 120),      -- en un ingreso: el cliente
  fijo boolean not null default false,
  metodo text not null default '' check (length(metodo) <= 40),
  documento text not null default '' check (documento in ('', 'Boleta', 'Factura', 'Recibo / Comprobante', 'Sin Documento')),
  numero text not null default '' check (length(numero) <= 40),
  pendiente boolean not null default false,
  creado timestamptz not null default now()
);
create index if not exists gastos_fecha_idx on public.gastos (fecha);
alter table public.gastos enable row level security;
drop policy if exists "admin maneja gastos" on public.gastos;
create policy "admin maneja gastos" on public.gastos for all to authenticated
  using ((select public.es_admin())) with check ((select public.es_admin()));
revoke all on public.gastos from anon, authenticated;
grant select, insert, update, delete on public.gastos to authenticated;

-- Una sola fila: costo estimado, clave de la hoja y dirección del botón que la actualiza.
create table if not exists public.finanzas (
  id int primary key default 1 check (id = 1),
  costo_pct int not null default 40 check (costo_pct between 0 and 100),
  clave text not null default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '')
    check (clave ~ '^[0-9a-f]{64}$'),
  hoja_url text not null default ''
    check (hoja_url ~ '^(https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/exec)?$')
);
insert into public.finanzas (id) values (1) on conflict (id) do nothing;
alter table public.finanzas enable row level security;
drop policy if exists "admin ve finanzas" on public.finanzas;
create policy "admin ve finanzas" on public.finanzas for select to authenticated using ((select public.es_admin()));
drop policy if exists "admin cambia finanzas" on public.finanzas;
create policy "admin cambia finanzas" on public.finanzas for update to authenticated
  using ((select public.es_admin())) with check ((select public.es_admin()));
revoke all on public.finanzas from anon, authenticated;
grant select on public.finanzas to authenticated;
grant update (costo_pct, clave, hoja_url) on public.finanzas to authenticated;

-- Una fila por venta cobrada. security_invoker: respeta las reglas de pedidos y gastos (solo administradores).
create or replace view public.ingresos with (security_invoker = true) as
  select 'P-' || p.id as codigo, (p.creado at time zone 'America/Santiago')::date as fecha,
         case p.origen when 'presencial' then 'Venta presencial' when 'whatsapp' then 'WhatsApp / Instagram' else 'Otro' end as canal,
         'Pedido #' || p.id as referencia, (select string_agg((x ->> 'cantidad') || ' x ' || (x ->> 'nombre'), ', ') from jsonb_array_elements(p.items) x) as detalle,
         initcap(p.forma_pago) as metodo, ''::text as documento, p.total, false as pendiente
  from public.pedidos p
  where p.estado in ('pagado', 'entregado')
  union all
  select 'I-' || g.id, g.fecha, g.categoria, g.proveedor, g.detalle, g.metodo,
         trim(g.documento || ' ' || g.numero), g.monto, g.pendiente
  from public.gastos g where g.tipo = 'ingreso';
revoke all on public.ingresos from anon, authenticated;
grant select on public.ingresos to authenticated;

-- Resumen de un mes para el panel.
create or replace function public.finanzas_mes(p_mes date) returns jsonb
language plpgsql stable security invoker set search_path = '' as $$
declare desde date; hasta date; res jsonb;
begin
  if not public.es_admin() then raise exception 'No autorizado' using errcode = '42501'; end if;
  if p_mes is null then raise exception 'Mes inválido'; end if;
  desde := date_trunc('month', p_mes)::date;
  hasta := (desde + interval '1 month')::date;
  with i as (select * from public.ingresos where fecha >= desde and fecha < hasta),
       g as (select * from public.gastos where tipo = 'gasto' and fecha >= desde and fecha < hasta)
  select jsonb_build_object(
    'ventas', (select coalesce(sum(total), 0) from i),
    'por_canal', coalesce((select jsonb_agg(t order by t.monto desc, t.canal) from (
      select canal, sum(total) as monto, count(*) as n from i group by canal) t), '[]'),
    'gastos', (select coalesce(sum(monto), 0) from g),
    'compras', (select coalesce(sum(monto), 0) from g where categoria like 'Producción:%'),
    'por_categoria', coalesce((select jsonb_agg(t order by t.monto desc, t.categoria) from (
      select categoria, sum(monto) as monto from g group by categoria) t), '[]'),
    'por_pagar', (select coalesce(sum(monto), 0) from g where pendiente),
    'costo_pct', (select costo_pct from public.finanzas)) into res;
  return res;
end $$;
revoke all on function public.finanzas_mes(date) from public, anon;
grant execute on function public.finanzas_mes(date) to authenticated;

-- Filas de cada pestaña de la hoja. Solo la llama la función "hoja" con la clave secreta de Supabase.
create or replace function public.hoja_datos(p_clave text, p_hoja text, p_ano int, p_mes int default null) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  meses constant text[] := array['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  hoy date := (now() at time zone 'America/Santiago')::date;
  mes_actual date := date_trunc('month', now() at time zone 'America/Santiago')::date;
  desde date := make_date(p_ano, 1, 1);
  hasta date := make_date(p_ano + 1, 1, 1);
  res jsonb;
begin
  if p_clave is null or not exists (select 1 from public.finanzas where clave = p_clave) then
    raise exception 'Clave incorrecta' using errcode = '42501';
  end if;

  if p_hoja = 'gastos' then
    select jsonb_agg(jsonb_build_array('G-' || id, fecha, meses[extract(month from fecha)::int], categoria, detalle,
        proveedor, case when fijo then 'Fijo' else 'Variable' end, metodo, trim(documento || ' ' || numero), monto,
        case when pendiente then 'Pendiente' else 'Pagado' end) order by fecha, id) into res
    from public.gastos where tipo = 'gasto' and fecha >= desde and fecha < hasta;

  elsif p_hoja = 'ingresos' then
    select jsonb_agg(jsonb_build_array(codigo, fecha, meses[extract(month from fecha)::int], canal, referencia, detalle,
        metodo, documento, total, case when pendiente then 'Pendiente' else 'Cobrado' end) order by fecha, codigo) into res
    from public.ingresos where fecha >= desde and fecha < hasta;

  elsif p_hoja in ('productos', 'top') then
    with lineas as (
      select p.id, (p.creado at time zone 'America/Santiago')::date as fecha, p.origen, x.pos, x.i ->> 'nombre' as nombre,
             (x.i ->> 'cantidad')::int as cant,
             -- el descuento del pedido se reparte entre sus productos
             round((x.i ->> 'cantidad')::numeric * (x.i ->> 'precio')::numeric * p.total / greatest(p.subtotal, 1))::bigint as monto
      from public.pedidos p, jsonb_array_elements(p.items) with ordinality x(i, pos)
      where p.estado in ('pagado', 'entregado')
    ), delano as (
      select l.*, round(l.monto * f.costo_pct / 100.0)::bigint as costo
      from lineas l, public.finanzas f where l.fecha >= desde and l.fecha < hasta
    ), masvendidos as (
      select row_number() over (order by sum(cant) desc, sum(monto) desc, nombre) as puesto, nombre, sum(cant) as cant, sum(monto) as monto
      from delano where extract(month from fecha) = p_mes group by nombre order by puesto limit 15
    )
    select case when p_hoja = 'top'
      then (select jsonb_agg(jsonb_build_array(puesto, nombre, cant, monto) order by puesto) from masvendidos)
      else (select jsonb_agg(jsonb_build_array(fecha, meses[extract(month from fecha)::int],
              case origen when 'presencial' then 'Venta presencial' when 'whatsapp' then 'WhatsApp / Instagram' else 'Otro' end,
              'P-' || id, nombre, cant, monto, costo, monto - costo) order by fecha, id, pos) from delano) end into res;

  elsif p_hoja = 'inventario' then  -- incluye los productos ocultos: siguen siendo stock
    select jsonb_build_array(jsonb_build_array(hoy, count(*), coalesce(sum(cantidad), 0), coalesce(sum(precio::bigint * cantidad), 0),
        (select round(coalesce(sum(total), 0) / 6.0) from public.ingresos
          where fecha >= (mes_actual - interval '6 months')::date and fecha < mes_actual))) into res
    from public.productos where cantidad > 0;

  else raise exception 'Hoja desconocida';
  end if;
  return coalesce(res, '[]'::jsonb);
end $$;
revoke all on function public.hoja_datos(text, text, int, int) from public, anon, authenticated;
grant execute on function public.hoja_datos(text, text, int, int) to service_role;

notify pgrst, 'reload schema';
