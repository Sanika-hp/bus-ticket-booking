create extension if not exists pgcrypto;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  passenger_name text not null,
  bus_name text not null,
  source text not null,
  destination text not null,
  journey_date date not null,
  selected_seats text[] not null,
  total_price numeric(10, 2) not null check (total_price >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.booked_seats (
  id bigint generated always as identity primary key,
  booking_id uuid not null references public.bookings(id) on delete cascade,
  bus_key text not null,
  journey_date date not null,
  seat_number text not null,
  constraint booked_seats_one_booking_per_seat
    unique (bus_key, journey_date, seat_number)
);

alter table public.bookings enable row level security;
alter table public.booked_seats enable row level security;

drop policy if exists "Anyone can view booked seats" on public.booked_seats;
create policy "Anyone can view booked seats"
  on public.booked_seats for select
  to anon, authenticated
  using (true);

grant select on public.booked_seats to anon, authenticated;

create or replace function public.create_bus_booking(
  p_passenger_name text,
  p_bus_key text,
  p_bus_name text,
  p_source text,
  p_destination text,
  p_journey_date date,
  p_selected_seats text[],
  p_total_price numeric
)
  
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_booking_id uuid;
  expected_price numeric;
begin
  if nullif(trim(p_passenger_name), '') is null then
    raise exception 'Passenger name is required.';
  end if;
  expected_price := case p_bus_key
    when 'coastal-express' then 450
    when 'deccan-traveller' then 520
    when 'cityline-comfort' then 390
    when 'western-star' then 420
    else null
  end;
  if expected_price is null then
    raise exception 'The selected bus is not available.';
  end if;
  if p_journey_date < current_date then
    raise exception 'Journey date cannot be in the past.';
  end if;
  if p_bus_name is distinct from case p_bus_key
       when 'coastal-express' then 'Coastal Express'
       when 'deccan-traveller' then 'Deccan Traveller'
       when 'cityline-comfort' then 'Cityline Comfort'
       when 'western-star' then 'Western Star'
     end
     or p_source is distinct from case p_bus_key
       when 'coastal-express' then 'Mumbai'
       when 'deccan-traveller' then 'Mumbai'
       when 'cityline-comfort' then 'Pune'
       when 'western-star' then 'Pune'
     end
     or p_destination is distinct from case p_bus_key
       when 'coastal-express' then 'Pune'
       when 'deccan-traveller' then 'Pune'
       when 'cityline-comfort' then 'Nashik'
       when 'western-star' then 'Nashik'
     end then
    raise exception 'Bus details do not match the selected schedule.';
  end if;
  if coalesce(cardinality(p_selected_seats), 0) = 0 then
    raise exception 'Select at least one seat.';
  end if;
  if exists (
    select 1 from unnest(p_selected_seats) as seat_value(value)
    where value !~ '^(?:[1-9]|[1-3][0-9]|40)$'
  ) then
    raise exception 'One or more selected seats are invalid.';
  end if;
  if (select count(distinct value) from unnest(p_selected_seats) as seat_value(value))
       <> cardinality(p_selected_seats) then
    raise exception 'Duplicate seats are not allowed.';
  end if;
  if p_total_price < 0 then
    raise exception 'Total price cannot be negative.';
  end if;
  if p_total_price <> expected_price * cardinality(p_selected_seats) then
    raise exception 'Total price does not match the selected seats.';
  end if;

  insert into public.bookings (
    passenger_name,
    bus_name,
    source,
    destination,
    journey_date,
    selected_seats,
    total_price
  )
    
  values (
    trim(p_passenger_name),
    p_bus_name,
    p_source,
    p_destination,
    p_journey_date,
    p_selected_seats,
    p_total_price
  )
  returning id into new_booking_id;

  insert into public.booked_seats (booking_id, bus_key, journey_date, seat_number)
  select new_booking_id, p_bus_key, p_journey_date, value
  from unnest(p_selected_seats) as seat_value(value);

  return new_booking_id;
end;
$$;


revoke all on function public.create_bus_booking(
  text, text, text, text, text, date, text[], numeric
) from public;
grant execute on function public.create_bus_booking(
  text, text, text, text, text, date, text[], numeric
) to anon, authenticated;
