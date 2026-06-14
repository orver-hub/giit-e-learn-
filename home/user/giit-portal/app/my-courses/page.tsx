"use client";

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser, getCourses } from '@/lib/data-supabase';

export default function MyCourses() {
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');
  const [user, setUser] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setCourses(getCourses());
  }, []);

  const activeCourses = courses;
  const completedCourses = []; // Can be extended later

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">My Courses</h1>
            <p className="text-sm text-gray-600">Manage your academic journey and track your progress.</p>
          </div>
          <button className="btn-primary px-5 py-2 text-sm rounded-xl">Enroll New Course</button>
        </div>

        <div className="p-8">
          <div className="flex border-b mb-6">
            <button 
              onClick={() => setActiveTab('active')}
              className={`px-6 py-3 font-medium border-b-2 ${activeTab === 'active' ? 'border-purple-700 text-purple-700' : 'text-gray-500'}`}
            >
              Active Learning
            </button>
            <button 
              onClick={() => setActiveTab('completed')}
              className={`px-6 py-3 font-medium border-b-2 ${activeTab === 'completed' ? 'border-purple-700 text-purple-700' : 'text-gray-500'}`}
            >
              Completed
            </button>
          </div>

          {activeTab === 'active' && (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {activeCourses.map(course => (
                <div key={course.id} className="card p-6">
                  <div className="flex justify-between mb-4">
                    <div className="px-3 py-0.5 text-xs bg-purple-100 text-purple-700 rounded">{course.type}</div>
                    <div className="text-xs text-gray-500">{course.modules}</div>
                  </div>
                  
                  <div className="font-semibold text-xl mb-1">{course.title}</div>
                  
                  <div className="mb-5">
                    <div className="text-xs text-gray-500 mb-1.5">COURSE PROGRESS</div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-200 h-2 rounded-full">
                        <div className="progress-bar h-2 bg-orange-500 rounded-full" style={{width: `${course.progress}%`}}></div>
                      </div>
                      <span className="font-semibold text-sm">{course.progress}%</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-xl mb-5 text-sm">
                    <div className="text-xs text-gray-500">CURRENT LESSON</div>
                    <div className="font-medium">{course.currentLesson}</div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 py-2.5 text-sm border border-gray-200 hover:bg-gray-50 rounded-xl">Recordings</button>
                    <button className="flex-1 py-2.5 text-sm bg-purple-700 text-white rounded-xl">Continue Learning</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'completed' && (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {completedCourses.map(course => (
                <div key={course.id} className="card p-6">
                  <div className="flex justify-between mb-4">
                    <div className="px-3 py-0.5 text-xs bg-purple-100 text-purple-700 rounded">{course.type}</div>
                    <div className="text-xs px-3 py-0.5 bg-green-100 text-green-700 rounded">Completed</div>
                  </div>
                  <div className="font-semibold text-xl mb-1">{course.title}</div>
                  
                  <div className="text-sm text-green-600 font-medium mb-4 flex items-center gap-1.5">
                    ✓ {course.status}
                  </div>
                  
                  <button className="w-full py-2.5 text-sm border border-purple-700 text-purple-700 rounded-xl hover:bg-purple-50">View Final Grade</button>
                  <button className="w-full mt-2 py-2.5 text-sm bg-purple-700 text-white rounded-xl">Download Certificate</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
