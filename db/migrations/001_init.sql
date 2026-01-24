-- Club Halcones MVP schema

create type user_role as enum ('ADMIN', 'COACH', 'GUARDIAN');
create type payment_status as enum ('PENDIENTE', 'APROBADO', 'RECHAZADO');
create type payment_method as enum ('TRANSFERENCIA', 'EFECTIVO');
create type athlete_status as enum ('PREINSCRITO', 'APROBADO', 'ACTIVO', 'SUSPENDIDO');
create type financial_status as enum ('AL_DIA', 'PENDIENTE', 'VENCIDO');
create type attendance_status as enum ('PRESENTE', 'AUSENTE', 'TARDE');
create type announcement_scope as enum ('CLUB', 'DISCIPLINA', 'GRUPO', 'INDIVIDUAL');
create type charge_type as enum ('MENSUALIDAD', 'REINSCRIPCION');

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  role user_role not null,
  created_at timestamptz not null default now()
);

create table guardians (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references profiles(id) on delete cascade,
  phone text,
  address text,
  created_at timestamptz not null default now()
);

create table disciplines (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  min_age int,
  max_age int,
  created_at timestamptz not null default now()
);

create table groups (
  id uuid primary key default gen_random_uuid(),
  discipline_id uuid not null references disciplines(id) on delete restrict,
  category_id uuid not null references categories(id) on delete restrict,
  coach_profile_id uuid references profiles(id) on delete set null,
  name text not null,
  schedule text,
  capacity int,
  created_at timestamptz not null default now(),
  unique (discipline_id, category_id, name)
);

create table athletes (
  id uuid primary key default gen_random_uuid(),
  guardian_id uuid not null references guardians(id) on delete cascade,
  full_name text not null,
  birthdate date,
  status athlete_status not null default 'PREINSCRITO',
  financial_status financial_status not null default 'PENDIENTE',
  created_at timestamptz not null default now()
);

create table group_memberships (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references groups(id) on delete cascade,
  athlete_id uuid not null references athletes(id) on delete cascade,
  joined_at timestamptz not null default now(),
  unique (group_id, athlete_id)
);

create table charges (
  id uuid primary key default gen_random_uuid(),
  athlete_id uuid not null references athletes(id) on delete cascade,
  type charge_type not null,
  concept text not null,
  amount numeric(12, 2) not null,
  due_date date not null,
  created_at timestamptz not null default now(),
  is_active boolean not null default true
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  athlete_id uuid not null references athletes(id) on delete cascade,
  charge_id uuid references charges(id) on delete set null,
  method payment_method not null,
  amount numeric(12, 2) not null,
  status payment_status not null default 'PENDIENTE',
  reference text,
  proof_url text,
  notes text,
  validated_by uuid references profiles(id) on delete set null,
  validated_at timestamptz,
  created_at timestamptz not null default now()
);

create table attendance_sessions (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references groups(id) on delete cascade,
  session_date date not null,
  notes text,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table attendance_records (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references attendance_sessions(id) on delete cascade,
  athlete_id uuid not null references athletes(id) on delete cascade,
  status attendance_status not null,
  notes text,
  unique (session_id, athlete_id)
);

create table announcements (
  id uuid primary key default gen_random_uuid(),
  scope announcement_scope not null,
  target_id uuid,
  title text not null,
  body text not null,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table club_settings (
  id uuid primary key default gen_random_uuid(),
  monthly_fee numeric(12, 2) not null default 0,
  annual_fee numeric(12, 2) not null default 0,
  monthly_cutoff_day int not null default 10,
  annual_enrollment_open date,
  annual_enrollment_close date,
  updated_at timestamptz not null default now()
);

create index idx_groups_discipline on groups(discipline_id);
create index idx_groups_category on groups(category_id);
create index idx_groups_coach on groups(coach_profile_id);
create index idx_athletes_guardian on athletes(guardian_id);
create index idx_charges_athlete on charges(athlete_id);
create index idx_payments_athlete on payments(athlete_id);
create index idx_payments_status on payments(status);
create index idx_attendance_sessions_group on attendance_sessions(group_id);
create index idx_attendance_records_session on attendance_records(session_id);
create index idx_announcements_scope on announcements(scope);

alter table profiles enable row level security;
alter table guardians enable row level security;
alter table athletes enable row level security;
alter table disciplines enable row level security;
alter table categories enable row level security;
alter table groups enable row level security;
alter table group_memberships enable row level security;
alter table charges enable row level security;
alter table payments enable row level security;
alter table attendance_sessions enable row level security;
alter table attendance_records enable row level security;
alter table announcements enable row level security;
alter table club_settings enable row level security;

-- Example RLS policies (adjust in production)
create policy "Profiles are viewable by owner" on profiles
  for select using (auth.uid() = id);

create policy "Admins manage disciplines" on disciplines
  for all using (exists (
    select 1 from profiles where id = auth.uid() and role = 'ADMIN'
  ));

create policy "Guardians view their athletes" on athletes
  for select using (guardian_id in (select id from guardians where profile_id = auth.uid()));

create policy "Coaches view group members" on group_memberships
  for select using (group_id in (
    select id from groups where coach_profile_id = auth.uid()
  ));
