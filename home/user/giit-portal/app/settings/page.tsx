"use client";

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser } from '@/lib/data-supabase';

export default function Settings() {
  const [user, setUser] = useState<any>(null);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    setUser(getCurrentUser());
  }, []);

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5">
          <h1 className="text-2xl font-semibold">Profile Settings</h1>
        </div>

        <div className="p-8 max-w-2xl">
          <div className="bg-white rounded-2xl p-8">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-purple-200 rounded-full flex items-center justify-center text-3xl font-bold text-purple-700">SN</div>
              <div>
                <div className="font-semibold text-xl">Sarah J. Namubiru</div>
                <div className="text-sm text-gray-500">Student ID: GIT-2024-883 • Level 300 IT</div>
                <button className="text-purple-700 text-sm mt-1">Change Profile Photo</button>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-sm text-gray-600">Full Name</label>
                <input type="text" defaultValue="Sarah J. Namubiru" className="input" />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-sm text-gray-600">Email</label>
                  <input type="email" defaultValue="sarah.namubiru@giit.ac.ug" className="input" />
                </div>
                <div>
                  <label className="text-sm text-gray-600">Phone</label>
                  <input type="tel" defaultValue="+256 702 945 602" className="input" />
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="font-medium mb-3">Notifications</div>
                <label className="flex items-center gap-3 text-sm cursor-pointer">
                  <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} className="w-4 h-4" /> 
                  Receive email and in-app notifications for new assignments and live classes
                </label>
              </div>

              <div className="pt-4">
                <button className="btn-primary px-8 py-3 rounded-xl">Save Changes</button>
                <button className="ml-3 text-sm text-red-500">Delete Account</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
