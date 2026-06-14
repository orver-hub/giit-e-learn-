"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginUser } from '@/lib/data-supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'tutor' | 'admin'>('student');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const user = loginUser(email, role);
      
      if (role === 'admin') router.push('/admin');
      else if (role === 'tutor') router.push('/tutor');
      else router.push('/dashboard');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-11 h-11 bg-purple-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">G</span>
            </div>
            <div>
              <div className="font-bold text-2xl">GIIT Portal</div>
              <div className="text-xs text-gray-500">Makerere • Kampala</div>
            </div>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow p-8">
          <h1 className="text-2xl font-semibold mb-1">Welcome Back</h1>
          <p className="text-gray-600 mb-8">Sign in to access your portal</p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm mb-1.5 text-gray-600">Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600" 
                placeholder="you@giit.ac.ug" 
                required 
              />
            </div>

            <div>
              <label className="block text-sm mb-1.5 text-gray-600">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600" 
                placeholder="••••••••" 
                required 
              />
            </div>

            <div>
              <label className="block text-sm mb-1.5 text-gray-600">Login As</label>
              <select 
                value={role} 
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600"
              >
                <option value="student">Student</option>
                <option value="tutor">Tutor / Instructor</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? 'Signing in...' : 'Sign In to Portal'}
            </button>
          </form>

          <div className="text-center mt-6 text-sm text-gray-500">
            Don&apos;t have an account? <Link href="/signup" className="text-purple-700 font-medium">Apply Now</Link>
          </div>
        </div>

        <div className="text-center mt-6 text-xs text-gray-400">
          Demo mode • Any credentials work
        </div>
      </div>
    </div>
  );
}
