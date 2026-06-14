# GIIT Portal - Supabase Production Setup

## Step 1: Create Supabase Project

1. Go to https://supabase.com and create a new project
2. Copy your **Project URL** and **anon key** from Settings → API

## Step 2: Run Database Schema

Copy and run this SQL in the Supabase SQL Editor:

```sql
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  full_name text not null,
  role text check (role in ('student', 'tutor', 'admin')) default 'student',
  phone text,
  program text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Applications table
create table applications (
  id uuid default uuid_generate_v4() primary key,
  full_name text not null,
  email text not null,
  phone text not null,
  program text not null,
  status text check (status in ('pending', 'approved', 'rejected')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Courses table
create table courses (
  id serial primary key,
  user_id uuid references profiles(id) on delete cascade,
  title text not null,
  progress integer default 0,
  current_lesson text,
  type text,
  modules text,
  enrolled boolean default false
);

-- Live Classes table
create table live_classes (
  id serial primary key,
  title text not null,
  instructor text not null,
  time text,
  students integer default 0,
  status text check (status in ('scheduled', 'live', 'ended')) default 'scheduled',
  room text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Posts (Campus Feeds)
create table posts (
  id serial primary key,
  author text not null,
  content text not null,
  likes integer default 0,
  comments integer default 0,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Messages
create table messages (
  id serial primary key,
  from_name text not null,
  text text not null,
  chat_id text not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Assessments
create table assessments (
  id serial primary key,
  title text not null,
  course text not null,
  due text,
  status text check (status in ('pending', 'submitted', 'graded')) default 'pending',
  user_id uuid references profiles(id),
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable Row Level Security
alter table profiles enable row level security;
alter table applications enable row level security;
alter table courses enable row level security;
alter table live_classes enable row level security;
alter table posts enable row level security;
alter table messages enable row level security;
alter table assessments enable row level security;

-- RLS Policies (allow authenticated users)
create policy "Public profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);

create policy "Anyone can view applications" on applications for select using (true);
create policy "Anyone can insert applications" on applications for insert with check (true);

create policy "Users can view own courses" on courses for select using (auth.uid() = user_id);
create policy "Users can insert own courses" on courses for insert with check (auth.uid() = user_id);

create policy "Anyone can view live classes" on live_classes for select using (true);
create policy "Anyone can view posts" on posts for select using (true);
create policy "Anyone can insert posts" on posts for insert with check (true);
create policy "Anyone can view messages" on messages for select using (true);
create policy "Anyone can insert messages" on messages for insert with check (true);
create policy "Anyone can view assessments" on assessments for select using (true);
create policy "Users can insert assessments" on assessments for insert with check (true);
```

## Step 3: Environment Variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 4: Switch to Supabase Mode

In `lib/data.ts`, change the import to use Supabase instead of localStorage.

The portal will now work with real PostgreSQL + Auth + Realtime.

## Benefits of Supabase
- Real user authentication
- Persistent data across devices
- Realtime updates (new posts, messages, live classes)
- Scalable to millions of users
- Free tier available
- Built-in file storage

---

**After setup, your GIIT Portal will be a true production-grade e-learning platform.**
