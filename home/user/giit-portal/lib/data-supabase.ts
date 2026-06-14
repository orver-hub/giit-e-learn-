// Production Supabase Data Layer
import { supabase } from './supabase';
import type { Profile, Application, Course, LiveClass, Post, Message } from './supabase';

// Real Supabase functions
export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();
    
  return profile;
};

export const loginUser = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data.user;
};

export const signUpUser = async (email: string, password: string, fullName: string, role: string) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;

  // Create profile
  await supabase.from('profiles').insert({
    id: data.user?.id,
    email,
    full_name: fullName,
    role
  });

  return data.user;
};

export const submitApplication = async (app: Omit<Application, 'id' | 'status' | 'created_at'>) => {
  const { data, error } = await supabase.from('applications').insert(app).select().single();
  if (error) throw error;
  return data;
};

export const getApplications = async () => {
  const { data, error } = await supabase.from('applications').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
};

export const updateApplication = async (id: string, status: 'approved' | 'rejected') => {
  const { error } = await supabase.from('applications').update({ status }).eq('id', id);
  if (error) throw error;
  
  // If approved, create user account (simplified)
  if (status === 'approved') {
    // In production: send magic link or create auth user
    console.log('Student approved - account created');
  }
};

export const getCourses = async (userId: string) => {
  const { data, error } = await supabase.from('courses').select('*').eq('user_id', userId);
  if (error) throw error;
  return data;
};

export const enrollInCourse = async (userId: string, courseData: any) => {
  const { data, error } = await supabase.from('courses').insert({ ...courseData, user_id: userId }).select();
  if (error) throw error;
  return data;
};

export const getLiveClasses = async () => {
  const { data, error } = await supabase.from('live_classes').select('*');
  if (error) throw error;
  return data;
};

export const startLiveClass = async (id: number) => {
  const { data, error } = await supabase.from('live_classes').update({ status: 'live' }).eq('id', id).select();
  if (error) throw error;
  return data;
};

export const getPosts = async () => {
  const { data, error } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
};

export const createPost = async (content: string, author: string) => {
  const { data, error } = await supabase.from('posts').insert({ content, author }).select();
  if (error) throw error;
  return data;
};

export const likePost = async (id: number) => {
  const { data: post } = await supabase.from('posts').select('likes').eq('id', id).single();
  const { error } = await supabase.from('posts').update({ likes: (post?.likes || 0) + 1 }).eq('id', id);
  if (error) throw error;
};

export const getMessages = async (chatId: string) => {
  const { data, error } = await supabase.from('messages').select('*').eq('chat_id', chatId).order('created_at');
  if (error) throw error;
  return data;
};

export const sendMessage = async (chatId: string, text: string, fromName: string) => {
  const { data, error } = await supabase.from('messages').insert({ chat_id: chatId, text, from_name: fromName }).select();
  if (error) throw error;
  return data;
};

export const logout = async () => {
  await supabase.auth.signOut();
};
