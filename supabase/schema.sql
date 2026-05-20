create extension if not exists pgcrypto;

create table if not exists semesters (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  start_date date not null,
  end_date date,
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists rooms (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  color text default '#f59e0b',
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id),
  name text not null,
  role text not null check (role in ('ti','diretor','professor','substituto')),
  room_id uuid references rooms(id),
  whatsapp text,
  login_approved boolean default false,
  temp_access_expires_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists students (
  id uuid primary key default gen_random_uuid(),
  room_id uuid references rooms(id) on delete cascade,
  name text not null,
  birth_date date,
  whatsapp text not null,
  status text default 'visitor' check (status in ('enrolled','visitor','inactive')),
  enrolled_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists attendance_sessions (
  id uuid primary key default gen_random_uuid(),
  room_id uuid references rooms(id) on delete cascade,
  semester_id uuid references semesters(id),
  conducted_by uuid references profiles(id),
  session_date date not null,
  offering numeric default 0,
  tithe numeric default 0,
  notes text,
  created_at timestamptz default now(),
  unique(room_id, session_date)
);

create table if not exists attendance_records (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references attendance_sessions(id) on delete cascade,
  student_id uuid references students(id) on delete cascade,
  status text not null check (status in ('P','F','J')),
  brought_bible boolean default false,
  brought_magazine boolean default false,
  unique(session_id, student_id)
);

create table if not exists visitors (
  id uuid primary key default gen_random_uuid(),
  session_id uuid references attendance_sessions(id) on delete cascade,
  name text not null,
  whatsapp text,
  created_at timestamptz default now()
);

alter table semesters enable row level security;
alter table rooms enable row level security;
alter table profiles enable row level security;
alter table students enable row level security;
alter table attendance_sessions enable row level security;
alter table attendance_records enable row level security;
alter table visitors enable row level security;

create or replace function current_profile_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from profiles where id = auth.uid()
$$;

create or replace function current_profile_room_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select room_id from profiles where id = auth.uid()
$$;

create policy "directors read all profiles" on profiles for select
  using (current_profile_role() in ('ti','diretor') or id = auth.uid());

create policy "directors manage profiles" on profiles for all
  using (current_profile_role() in ('ti','diretor'))
  with check (current_profile_role() in ('ti','diretor'));

create policy "rooms visible by role" on rooms for select
  using (current_profile_role() in ('ti','diretor') or id = current_profile_room_id());

create policy "directors manage rooms" on rooms for all
  using (current_profile_role() in ('ti','diretor'))
  with check (current_profile_role() in ('ti','diretor'));

create policy "semesters visible to authenticated users" on semesters for select
  using (auth.uid() is not null);

create policy "directors manage semesters" on semesters for all
  using (current_profile_role() in ('ti','diretor'))
  with check (current_profile_role() in ('ti','diretor'));

create policy "students visible by room" on students for select
  using (current_profile_role() in ('ti','diretor') or room_id = current_profile_room_id());

create policy "students managed by director or own room teacher" on students for all
  using (current_profile_role() in ('ti','diretor') or room_id = current_profile_room_id())
  with check (current_profile_role() in ('ti','diretor') or room_id = current_profile_room_id());

create policy "sessions visible by room" on attendance_sessions for select
  using (current_profile_role() in ('ti','diretor') or room_id = current_profile_room_id());

create policy "sessions managed by allowed role" on attendance_sessions for all
  using (current_profile_role() in ('ti','diretor') or room_id = current_profile_room_id())
  with check (current_profile_role() in ('ti','diretor') or room_id = current_profile_room_id());

create policy "records visible through session room" on attendance_records for select
  using (
    exists (
      select 1 from attendance_sessions s
      where s.id = session_id
      and (current_profile_role() in ('ti','diretor') or s.room_id = current_profile_room_id())
    )
  );

create policy "records managed through session room" on attendance_records for all
  using (
    exists (
      select 1 from attendance_sessions s
      where s.id = session_id
      and (current_profile_role() in ('ti','diretor') or s.room_id = current_profile_room_id())
    )
  )
  with check (
    exists (
      select 1 from attendance_sessions s
      where s.id = session_id
      and (current_profile_role() in ('ti','diretor') or s.room_id = current_profile_room_id())
    )
  );

create policy "visitors visible through session room" on visitors for select
  using (
    exists (
      select 1 from attendance_sessions s
      where s.id = session_id
      and (current_profile_role() in ('ti','diretor') or s.room_id = current_profile_room_id())
    )
  );

create policy "visitors managed through session room" on visitors for all
  using (
    exists (
      select 1 from attendance_sessions s
      where s.id = session_id
      and (current_profile_role() in ('ti','diretor') or s.room_id = current_profile_room_id())
    )
  )
  with check (
    exists (
      select 1 from attendance_sessions s
      where s.id = session_id
      and (current_profile_role() in ('ti','diretor') or s.room_id = current_profile_room_id())
    )
  );

create or replace function apply_attendance_business_rules()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  semester uuid;
  presence_count integer;
  absence_count integer;
begin
  select semester_id into semester from attendance_sessions where id = new.session_id;

  select count(*) into presence_count
  from attendance_records ar
  join attendance_sessions s on s.id = ar.session_id
  where ar.student_id = new.student_id
    and ar.status = 'P'
    and s.semester_id = semester;

  select count(*) into absence_count
  from attendance_records ar
  join attendance_sessions s on s.id = ar.session_id
  where ar.student_id = new.student_id
    and ar.status = 'F'
    and s.semester_id = semester;

  update students
  set status = 'enrolled', enrolled_at = coalesce(enrolled_at, now())
  where id = new.student_id and status = 'visitor' and presence_count >= 3;

  update students
  set status = 'inactive'
  where id = new.student_id and status = 'enrolled' and absence_count >= 4;

  return new;
end;
$$;

drop trigger if exists attendance_business_rules on attendance_records;
create trigger attendance_business_rules
after insert or update on attendance_records
for each row execute function apply_attendance_business_rules();
