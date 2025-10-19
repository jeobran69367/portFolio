-- Supabase schema for portfolio

create table profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  headline text,
  bio text,
  avatar_url text,
  website text,
  created_at timestamptz default now()
);

create table experiences (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  title text not null,
  company text,
  start_date date,
  end_date date,
  is_current boolean default false,
  description text,
  created_at timestamptz default now()
);

create table certifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  name text not null,
  issuer text,
  issue_date date,
  credential_url text,
  created_at timestamptz default now()
);

create table jobs (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  title text,
  company text,
  location text,
  salary_range text,
  created_at timestamptz default now()
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  title text not null,
  description text,
  thumbnail_url text,
  images jsonb,
  videos jsonb,
  demo_url text,
  tags text[],
  created_at timestamptz default now()
);
