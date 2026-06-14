"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser } from '@/lib/data';

export default function Notifications() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  const notifications = [
    { id: 1, title: "New Live Class", message: "Advanced Cloud Architecture starts in 30 minutes", time: "Just now", type: "live" },
    { id: 2, title: "Assignment Graded", message: "Your Database quiz received 94/100", time: "2 hours ago", type: "grade" },
    { id: 3, title: "New Announcement", message: "Semester exam schedule has been published", time: "Yesterday", type: "announce" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5">
          <h1 className="text-2xl font-semibold">Notifications &amp; Announcements</h1>
        </div>

        <div className="p-8 max-w-3xl">
          <div className="space-y-3">
            {notifications.map(notif => (
              <div key={notif.id} className="bg-white p-5 rounded-2xl flex gap-4 border-l-4 border-purple-600">
                <div className="flex-1">
                  <div className="font-semibold">{notif.title}</div>
                  <div className="text-sm text-gray-600 mt-0.5">{notif.message}</div>
                </div>
                <div className="text-xs text-gray-400 whitespace-nowrap pt-1">{notif.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
