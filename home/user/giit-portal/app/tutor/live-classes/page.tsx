"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser, getLiveClasses, startLiveClass } from '@/lib/data';
import { toast } from 'sonner';

export default function LiveClasses() {
  const [user, setUser] = useState<any>(null);
  const [classes, setClasses] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setClasses(getLiveClasses());
  }, []);

  const handleStart = (id: number) => {
    startLiveClass(id);
    setClasses(getLiveClasses());
    toast.success('Live class started! Students notified.');
  };

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="tutor" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5 flex justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Live Classes</h1>
          </div>
          <button className="btn-orange px-5 py-2 text-sm rounded-xl">+ Start New Class</button>
        </div>

        <div className="p-8">
          <div className="bg-white rounded-2xl p-7">
            <div className="font-semibold mb-5">Scheduled Sessions</div>
            <div className="space-y-4">
              {[
                { course: "Advanced Cloud Architecture", time: "Today 11:30 AM", students: 42, status: "Ready" },
                { course: "Database Management Lab", time: "Tomorrow 09:00 AM", students: 31, status: "Scheduled" }
              ].map((c, i) => (
                <div key={i} className="flex items-center justify-between border rounded-xl px-5 py-4">
                  <div>
                    <div className="font-medium">{c.course}</div>
                    <div className="text-sm text-gray-500">{c.time} • {c.students} registered</div>
                  </div>
                  <div>
                    <button className="px-5 py-2 bg-purple-700 text-white rounded-xl text-sm">Start Class</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
