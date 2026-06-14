"use client";

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser, getLiveClasses } from '@/lib/data-supabase';

export default function Schedule() {
  const [currentMonth] = useState('October 2024');
  const [user, setUser] = useState<any>(null);
  const [liveClasses, setLiveClasses] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setLiveClasses(getLiveClasses());
  }, []);

  const events = [
    { day: 1, title: "Math Lab", color: "bg-blue-100 text-blue-700" },
    { day: 2, title: "Cloud Arch", color: "bg-orange-100 text-orange-700" },
    { day: 3, title: "SQL Exam", color: "bg-red-100 text-red-700" },
    { day: 7, title: "Business Comm", color: "bg-blue-100 text-blue-700" },
    { day: 9, title: "Data Structures", color: "bg-blue-100 text-blue-700" },
  ];

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5">
          <h1 className="text-2xl font-semibold">Academic Schedule</h1>
          <p className="text-sm text-gray-600">Stay updated with your live sessions and upcoming exams.</p>
        </div>

        <div className="p-8">
          {/* Live Session Banner */}
          <div className="bg-gradient-to-r from-purple-700 to-purple-800 text-white rounded-2xl p-6 mb-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex-shrink-0"></div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-orange-500 text-xs px-2 py-0.5 rounded font-medium">LIVE NOW</span>
                </div>
                <div className="font-semibold text-xl">Advanced Cloud Architecture</div>
                <div className="text-purple-200 text-sm">Dr. Sarah Jenkins • Room 402-A (Virtual)</div>
              </div>
            </div>
            <button className="px-6 py-2 bg-orange-500 hover:bg-orange-600 rounded-xl font-semibold">Join Session</button>
          </div>

          {/* Calendar */}
          <div className="bg-white rounded-2xl shadow-sm p-7">
            <div className="flex justify-between items-center mb-6">
              <div className="font-semibold text-xl">{currentMonth}</div>
              <div className="flex gap-2 text-sm">
                <button className="px-4 py-1.5 border rounded-lg">Week</button>
                <button className="px-4 py-1.5 bg-purple-700 text-white rounded-lg">Month</button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-px bg-gray-100 rounded-xl overflow-hidden text-sm">
              {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((day, i) => (
                <div key={i} className="bg-white text-center py-2 text-xs text-gray-500 font-medium">{day}</div>
              ))}
              
              {Array.from({ length: 31 }).map((_, index) => {
                const day = index + 1;
                const event = events.find(e => e.day === day);
                return (
                  <div key={index} className="bg-white min-h-[92px] p-2 border-r border-b text-sm">
                    <div className="font-medium text-gray-400 mb-1">{day}</div>
                    {event && (
                      <div className={`text-xs px-2 py-0.5 rounded ${event.color}`}>
                        {event.title}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Daily Agenda */}
          <div className="mt-8 bg-white rounded-2xl p-7">
            <div className="font-semibold mb-4">Daily Agenda • Oct 2, 2024</div>
            <div className="space-y-4">
              {[
                { time: "09:00 AM", title: "Digital Marketing", desc: "Module 4: SEO Basics" },
                { time: "11:30 AM", title: "Cloud Architecture", desc: "In Progress", live: true },
                { time: "02:00 PM", title: "Web Development", desc: "Frontend Frameworks" }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-5 items-start border-l-4 border-purple-600 pl-4">
                  <div className="text-xs font-mono text-gray-500 pt-px">{item.time}</div>
                  <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-gray-600">{item.desc}</div>
                  </div>
                  {item.live && <div className="text-xs px-2 py-px bg-green-100 text-green-700 rounded ml-auto">In Progress</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
