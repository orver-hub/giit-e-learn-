"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser, getCourses, enrollInCourse } from '@/lib/data-supabase';
import { toast } from 'sonner';

export default function CourseStore() {
  const [user, setUser] = useState<any>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setEnrolledCourses(getCourses());
  }, []);

  const handleEnroll = (courseId: number, title: string) => {
    enrollInCourse(courseId);
    setEnrolledCourses(getCourses());
    toast.success(`Successfully enrolled in ${title}!`);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Course Store</h1>
            <p className="text-sm text-gray-600">Expand your skill set with industry-aligned career programs.</p>
          </div>
          <button className="btn-orange px-5 py-2 rounded-xl text-sm">Browse Full Catalog</button>
        </div>

        <div className="p-8">
          <div className="bg-purple-700 text-white rounded-2xl p-8 mb-8 flex items-center justify-between">
            <div>
              <div className="font-semibold text-2xl">Ready to expand your skills?</div>
              <div className="text-purple-200">From Cyber Security to Journalism — we have the path for your future success.</div>
            </div>
            <button className="px-6 py-2.5 bg-orange-500 rounded-xl">Browse Catalog</button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {storeCourses.map(course => (
              <div key={course.id} className="card p-6">
                <div className="text-xs px-3 py-1 inline-block bg-purple-100 text-purple-700 rounded mb-4">{course.level}</div>
                <div className="font-semibold text-xl mb-2">{course.title}</div>
                <p className="text-sm text-gray-600 mb-6 line-clamp-2">{course.desc}</p>
                
                <div className="flex justify-between items-center mt-auto">
                  <div>
                    <div className="text-xs text-gray-500">Price</div>
                    <div className="font-semibold">{course.price}</div>
                  </div>
                  <button 
                    onClick={() => handleEnroll(course.id, course.title)} 
                    className="px-4 py-2 bg-purple-700 hover:bg-purple-800 text-white text-sm rounded-lg"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
