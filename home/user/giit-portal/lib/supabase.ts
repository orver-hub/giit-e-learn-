import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: 'student' | 'tutor' | 'admin';
  phone?: string;
  program?: string;
  avatar_url?: string;
}

export interface Application {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  program: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface Course {
  id: number;
  title: string;
  progress: number;
  current_lesson: string;
  type: string;
  modules: string;
  user_id: string;
}

export interface LiveClass {
  id: number;
  title: string;
  instructor: string;
  time: string;
  students: number;
  status: 'scheduled' | 'live' | 'ended';
  room?: string;
}

export interface Post {
  id: number;
  author: string;
  content: string;
  created_at: string;
  likes: number;
  comments: number;
  image_url?: string;
}

export interface Message {
  id: number;
  from_name: string;
  text: string;
  created_at: string;
  chat_id: string;
}
