-- GIIT PORTAL DATABASE SCHEMA
-- Copy and paste this entire file into Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- PROFILES
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT CHECK (role IN ('student','tutor','admin')) DEFAULT 'student',
  phone TEXT,
  program TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- APPLICATIONS
CREATE TABLE IF NOT EXISTS applications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  program TEXT NOT NULL,
  status TEXT CHECK (status IN ('pending','approved','rejected')) DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- COURSES
CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  progress INTEGER DEFAULT 0,
  current_lesson TEXT,
  type TEXT,
  modules TEXT,
  enrolled BOOLEAN DEFAULT FALSE
);

-- LIVE CLASSES
CREATE TABLE IF NOT EXISTS live_classes (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  instructor TEXT NOT NULL,
  time TEXT,
  students INTEGER DEFAULT 0,
  status TEXT CHECK (status IN ('scheduled','live','ended')) DEFAULT 'scheduled',
  room TEXT
);

-- POSTS
CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  author TEXT NOT NULL,
  content TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MESSAGES
CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  from_name TEXT NOT NULL,
  text TEXT NOT NULL,
  chat_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ASSESSMENTS
CREATE TABLE IF NOT EXISTS assessments (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  course TEXT NOT NULL,
  due TEXT,
  status TEXT CHECK (status IN ('pending','submitted','graded')) DEFAULT 'pending',
  user_id UUID REFERENCES profiles(id)
);

-- ENABLE RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

-- POLICIES
CREATE POLICY "Public profiles viewable" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Anyone view applications" ON applications FOR SELECT USING (true);
CREATE POLICY "Anyone insert applications" ON applications FOR INSERT WITH CHECK (true);

CREATE POLICY "Users view own courses" ON courses FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own courses" ON courses FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Anyone view live classes" ON live_classes FOR SELECT USING (true);
CREATE POLICY "Anyone view posts" ON posts FOR SELECT USING (true);
CREATE POLICY "Anyone create posts" ON posts FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone view messages" ON messages FOR SELECT USING (true);
CREATE POLICY "Anyone send messages" ON messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone view assessments" ON assessments FOR SELECT USING (true);
CREATE POLICY "Users insert assessments" ON assessments FOR INSERT WITH CHECK (true);

-- SEED DATA
INSERT INTO live_classes (title, instructor, time, students, status, room) VALUES
('Advanced Cloud Architecture', 'Dr. Sarah Jenkins', '11:30 AM', 42, 'live', 'Virtual Room 402-A'),
('Database Management Lab', 'Prof. James Kato', '2:00 PM', 31, 'scheduled', 'Lab 3');

INSERT INTO posts (author, content, likes, comments) VALUES
('Kofi Mensah', 'Late night jamming sessions at the GIIT Media Lab!', 248, 42);

INSERT INTO assessments (title, course, due, status) VALUES
('Network Infrastructure Case Study', 'Computing & IT', 'Today', 'pending');

SELECT 'GIIT Portal Schema Created Successfully!' as status;