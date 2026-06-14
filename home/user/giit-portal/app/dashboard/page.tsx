"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser, getCourses, getLiveClasses } from '@/lib/data-supabase';
import { Calendar, Award, Play, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function StudentDashboard() {
  const [user, setUser] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [liveClasses, setLiveClasses] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      window.location.href = '/login';
      return;
    }
    setUser(currentUser);
    setCourses(getCourses());
    setLiveClasses(getLiveClasses());
  }, []);

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        {/* Top Navbar */}
        <div className="bg-white border-b px-8 py-4 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h1 className="text-2xl font-semibold">Welcome back, {user.name}!</h1>
            <p className="text-sm text-gray-600">Here&apos;s your academic progress for the IT semester.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-1.5 bg-white border rounded-full text-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Student ID: {user.id}
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="flex justify-between">
                <div>
                  <div className="text-4xl font-semibold text-purple-700">18</div>
                  <div className="text-sm text-gray-500 mt-1">Lessons Attended</div>
                </div>
                <BookOpen className="text-purple-200 w-9 h-9" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="flex justify-between">
                <div>
                  <div className="text-4xl font-semibold text-red-600">02</div>
                  <div className="text-sm text-gray-500 mt-1">Absent Sessions</div>
                </div>
                <Calendar className="text-red-200 w-9 h-9" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="flex justify-between">
                <div>
                  <div className="text-4xl font-semibold text-green-600">4.8</div>
                  <div className="text-sm text-gray-500 mt-1">Avg. GPA</div>
                </div>
                <Award className="text-green-200 w-9 h-9" />
              </div>
            </div>
            <div className="bg-purple-700 text-white p-6 rounded-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-semibold">LIVE NOW</div>
                  <div className="text-2xl mt-1">{liveClasses[0]?.title || "Advanced Cloud Architecture"}</div>
                  <div className="text-sm text-purple-300 mt-1">{liveClasses[0]?.instructor || "Dr. Sarah Jenkins"} • {liveClasses[0]?.room || "Virtual"}</div>
                </div>
                <Link href="/schedule" className="mt-4 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl flex items-center gap-2 text-sm">
                  <Play size={16} /> Join Now
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Ongoing Courses */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-7">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="font-semibold text-lg">Ongoing Courses</div>
                  <div className="text-sm text-gray-500">You are ahead of schedule in 3 courses.</div>
                </div>
                <Link href="/my-courses" className="text-purple-700 text-sm font-medium">View All →</Link>
              </div>

              <div className="space-y-5">
                {courses.map((course, idx) => (
                  <div key={idx} className="flex items-center gap-5">
                    <div className="w-9 h-9 bg-purple-100 rounded-xl flex-shrink-0"></div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium">{course.title}</div>
                      <div className="text-sm text-gray-500">{course.modules}</div>
                      <div className="mt-2 bg-gray-100 h-2 rounded-full">
                        <div className="progress-bar h-2 bg-orange-500 rounded-full" style={{width: `${course.progress}%`}}></div>
                      </div>
                    </div>
                    <div className="text-right text-sm font-semibold text-purple-700 w-12">{course.progress}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Study Planner */}
            <div className="bg-white rounded-2xl shadow-sm p-7">
              <div className="flex items-center justify-between mb-6">
                <div className="font-semibold">Study Planner</div>
                <button className="text-purple-700 text-sm">+</button>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <div className="w-2 h-2 mt-2 bg-orange-500 rounded-full"></div>
                  <div>
                    <div>Review Audio Compression Lab</div>
                    <div className="text-xs text-gray-500">Today, 4:00 PM</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-2 h-2 mt-2 bg-purple-500 rounded-full"></div>
                  <div>
                    <div>Data Structures Quiz Prep</div>
                    <div className="text-xs text-gray-500">Tomorrow, 9:00 AM</div>
                  </div>
                </div>
                <div className="flex gap-3 opacity-60">
                  <div className="w-2 h-2 mt-2 bg-gray-400 rounded-full"></div>
                  <div>
                    <div>Install VS Code Extensions</div>
                    <div className="text-xs text-gray-500">Completed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Campus Updates */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-7 rounded-2xl shadow-sm">
              <div className="font-semibold mb-4">Campus Updates</div>
              <div className="text-sm text-gray-700">
                New Makerspace Lab opening in Block C next Monday. Register for a tour.
              </div>
            </div>
            
            <div className="bg-white p-7 rounded-2xl shadow-sm flex items-center justify-between">
              <div>
                <div className="font-semibold">Upcoming Exam</div>
                <div className="text-sm">SQL Mastery — Thursday, Oct 3 • 10:00 AM</div>
              </div>
              <Link href="/assessments" className="btn-primary px-4 py-2 text-sm rounded-xl">Prepare</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
