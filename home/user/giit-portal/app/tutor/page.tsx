"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser } from '@/lib/data-supabase';

export default function TutorDashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== 'tutor') {
      window.location.href = '/login';
      return;
    }
    setUser(currentUser);
  }, []);

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="tutor" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5">
          <h1 className="text-2xl font-semibold">Tutor Dashboard</h1>
          <p className="text-sm text-gray-600">Welcome, Dr. Sarah Jenkins • Advanced Cloud Architecture</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl">
              <div className="text-sm text-gray-500">Active Students</div>
              <div className="text-4xl font-bold mt-1">142</div>
              <div className="text-xs mt-3 text-green-600">↑ 18 this week</div>
            </div>
            <div className="bg-white p-6 rounded-2xl">
              <div className="text-sm text-gray-500">Upcoming Classes</div>
              <div className="text-4xl font-bold mt-1">5</div>
              <div className="mt-3 text-sm">Next: Today 2:00 PM</div>
            </div>
            <div className="bg-white p-6 rounded-2xl">
              <div className="text-sm text-gray-500">Pending Grades</div>
              <div className="text-4xl font-bold mt-1">19</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-7">
            <div className="font-semibold mb-4">Today&apos;s Live Classes</div>
            <div className="space-y-3">
              {[
                { time: "11:30 AM", title: "Cloud Architecture", students: 42 },
                { time: "2:00 PM", title: "Advanced Database Lab", students: 31 }
              ].map((cls, idx) => (
                <div key={idx} className="flex items-center justify-between border p-4 rounded-xl">
                  <div>
                    <div className="font-medium">{cls.title}</div>
                    <div className="text-xs text-gray-500">{cls.time} • {cls.students} attending</div>
                  </div>
                  <button className="btn-orange px-5 py-2 text-sm rounded-xl">Start Class</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
