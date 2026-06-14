"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { submitApplication } from '@/lib/data-supabase';

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const programs = [
    "Diploma in Information Technology",
    "Diploma in Software Engineering", 
    "Diploma in Business Administration",
    "Diploma in Cyber Security",
    "Diploma in Journalism & Mass Communication",
    "Diploma in Procurement & Supply Chain"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      submitApplication({
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        program: formData.program
      });
      
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow p-10">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold mb-2">Application Submitted!</h2>
            <p className="text-gray-600 mb-6">Thank you. Your application is now under review by our Admissions team. You will receive an email within 48 hours.</p>
            
            <Link href="/login" className="btn-primary inline-block px-8 py-3 rounded-xl font-medium">
              Return to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-700 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <span className="font-bold text-2xl">GIIT Portal</span>
          </Link>
          <h1 className="mt-6 text-3xl font-semibold">Create Your Student Account</h1>
          <p className="text-gray-600 mt-2">Join thousands of future-ready graduates</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5">
              <div>
                <label className="text-sm text-gray-600">Full Name</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="input" placeholder="John Doe" required />
              </div>
              <div>
                <label className="text-sm text-gray-600">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className="input" placeholder="john@example.com" required />
              </div>
              <div>
                <label className="text-sm text-gray-600">Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input" placeholder="+256 700 000 000" required />
              </div>
              <div>
                <label className="text-sm text-gray-600">Preferred Program</label>
                <select name="program" value={formData.program} onChange={handleChange} className="input" required>
                  <option value="">Select a program</option>
                  {programs.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-sm text-gray-600">Password</label>
                  <input type="password" name="password" value={formData.password} onChange={handleChange} className="input" required />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Confirm Password</label>
                  <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="input" required />
                </div>
              </div>
            </div>

            <div className="pt-3">
              <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 rounded-xl font-semibold disabled:opacity-70">
                {loading ? "Submitting Application..." : "Submit Application"}
              </button>
            </div>
          </form>

          <p className="text-center text-sm mt-6 text-gray-500">
            Already applied? <Link href="/login" className="text-purple-700 font-medium">Sign in</Link>
          </p>
        </div>
        
        <p className="text-center mt-6 text-xs text-gray-400">Admissions are reviewed within 48 hours • NCHE Accredited</p>
      </div>
    </div>
  );
}
