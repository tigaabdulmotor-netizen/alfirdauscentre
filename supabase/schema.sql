-- Jalankan keseluruhan fail ini di Supabase > SQL Editor.

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  role text not null default 'guardian' check (role in ('admin', 'staff', 'guardian')),
  full_name text
);

create table guardians (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete set null,
  name text not null,
  phone text,
  email text,
  created_at timestamptz not null default now()
);

create table programs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  fee numeric(10, 2) not null check (fee >= 0),
  billing text not null check (billing in ('monthly', 'annual')),
  created_at timestamptz not null default now()
);

create table students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  ic text,
  birth_date date,
  guardian_id uuid not null references guardians on delete restrict,
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz not null default now()
);

create table enrolments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references students on delete cascade,
  program_id uuid not null references programs on delete restrict,
  start_date date not null,
  created_at timestamptz not null default now(),
  unique (student_id, program_id)
);

-- Pembantu kebenaran
create function is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role in ('admin', 'staff'))
$$;

create function my_guardian_ids() returns setof uuid
language sql stable security definer set search_path = public as $$
  select id from guardians where user_id = auth.uid()
$$;

-- Akaun baru: jadi penjaga, dan dipautkan ke rekod penjaga yang emelnya sama
create function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, role, full_name)
  values (new.id, 'guardian', coalesce(new.raw_user_meta_data ->> 'full_name', new.email));
  update guardians set user_id = new.id
  where user_id is null and lower(email) = lower(new.email);
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function handle_new_user();

-- Keselamatan (RLS)
alter table profiles enable row level security;
alter table guardians enable row level security;
alter table programs enable row level security;
alter table students enable row level security;
alter table enrolments enable row level security;

create policy "profil sendiri" on profiles for select using (id = auth.uid());

create policy "staf urus penjaga" on guardians for all using (is_staff()) with check (is_staff());
create policy "penjaga lihat diri sendiri" on guardians for select using (user_id = auth.uid());

create policy "staf urus program" on programs for all using (is_staff()) with check (is_staff());
create policy "semua lihat program" on programs for select using (auth.uid() is not null);

create policy "staf urus pelajar" on students for all using (is_staff()) with check (is_staff());
create policy "penjaga lihat anak" on students for select using (guardian_id in (select my_guardian_ids()));

create policy "staf urus pendaftaran" on enrolments for all using (is_staff()) with check (is_staff());
create policy "penjaga lihat pendaftaran anak" on enrolments for select
  using (student_id in (select id from students where guardian_id in (select my_guardian_ids())));
