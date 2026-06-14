"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser } from '@/lib/data-supabase';

export default function Resources() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5">
          <h1 className="text-2xl font-semibold">Academic Knowledge Hub</h1>
          <p className="text-sm text-gray-600">Access recordings, study guides, and support in one place.</p>
        </div>

        <div className="p-8">
          <div className="bg-purple-700 text-white p-8 rounded-2xl mb-8">
            <div className="font-bold text-3xl mb-1">Welcome to the Hub</div>
            <div className="text-purple-200">Everything you need to succeed is here.</div>
            <div className="mt-6 flex gap-3">
              <button className="btn-orange px-6 py-2 rounded-xl">View All Recordings</button>
              <button className="px-6 py-2 border border-white/30 rounded-xl">Open Help Desk</button>
            </div>
          </div>

          <div>
            <div className="font-semibold mb-4">Recent Materials</div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { title: "Advanced UI/UX Architecture", type: "Recording", size: "1h 24m" },
                { title: "Q4 Business Strategy Slides", type: "PDF", size: "4.2 MB" },
                { title: "Project Starter Kit v2", type: "ZIP", size: "128 MB" }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl">
                  <div className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 inline rounded mb-3">{item.type}</div>
                  <div className="font-semibold">{item.title}</div>
                  <div className="text-xs text-gray-500 mt-1">{item.size}</div>
                  <button className="mt-4 text-sm text-purple-700">Download ↓</button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <div className="font-semibold mb-3">Message Support</div>
            <div className="bg-white p-6 rounded-2xl max-w-md">
              <div className="space-y-4">
                <input type="text" placeholder="Subject" className="input" />
                <textarea placeholder="Describe your issue..." className="input h-24"></textarea>
                <button className="btn-primary w-full py-3 rounded-xl">Send Message</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
