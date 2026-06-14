"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser } from '@/lib/data';
import { toast } from 'sonner';

export default function TutorAssessments() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []);

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  const pending = [
    { id: 1, student: "Amina Okoro", title: "Cloud Architecture Project", course: "Advanced Cloud", submitted: "Oct 12" },
    { id: 2, student: "Brian Kizito", title: "Database Schema Design", course: "DB Systems", submitted: "Oct 11" },
  ];

  const grade = (id: number) => {
    toast.success(`Assignment #${id} graded successfully!`);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="tutor" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5">
          <h1 className="text-2xl font-semibold">Grade Assessments</h1>
        </div>

        <div className="p-8">
          <div className="bg-white rounded-2xl p-7">
            <div className="font-semibold mb-5">Pending Submissions ({pending.length})</div>
            
            <div className="space-y-4">
              {pending.map(item => (
                <div key={item.id} className="flex items-center justify-between border p-5 rounded-xl">
                  <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-gray-600">{item.student} • {item.course} • {item.submitted}</div>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 text-sm border rounded-xl">View Submission</button>
                    <button onClick={() => grade(item.id)} className="px-5 py-2 text-sm bg-purple-700 text-white rounded-xl">Grade &amp; Return</button>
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
