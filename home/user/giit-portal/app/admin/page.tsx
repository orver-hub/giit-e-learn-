"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser, getApplications, updateApplication } from '@/lib/data-supabase';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setApplications(getApplications());
  }, []);

  const handleApprove = (id: string) => {
    updateApplication(id, 'approved');
    setApplications(getApplications());
    toast.success('Student approved and account created!');
  };

  const handleDecline = (id: string) => {
    updateApplication(id, 'rejected');
    setApplications(getApplications());
    toast.error('Application declined');
  };

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="admin" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold">Control Center</h1>
            <p className="text-sm text-gray-600">Portal Authority • GIIT Makerere</p>
          </div>
          <div className="flex gap-3 text-sm">
            <div className="px-4 py-2 bg-white border rounded-xl flex items-center gap-2">24 Pending Approvals <span className="text-green-600">↑12%</span></div>
          </div>
        </div>

        <div className="p-8">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6">
              <div className="text-sm text-gray-500">Pending Approvals</div>
              <div className="text-4xl font-bold mt-1">24 <span className="text-green-500 text-sm">↑12%</span></div>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <div className="text-sm text-gray-500">Live Classes Now</div>
              <div className="text-4xl font-bold mt-1">8</div>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <div className="text-sm text-gray-500">Tutors Online</div>
              <div className="text-4xl font-bold mt-1">142</div>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <div className="text-sm text-gray-500">Critical Alerts</div>
              <div className="text-4xl font-bold mt-1 text-red-600">3</div>
            </div>
          </div>

          {/* Student Approvals */}
          <div className="bg-white rounded-2xl p-7 mb-8">
            <div className="flex justify-between mb-5">
              <div className="font-semibold">Student Approvals</div>
              <button className="text-sm text-purple-700">View All →</button>
            </div>
            
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="py-3 text-left">Candidate</th>
                  <th className="py-3 text-left">Program</th>
                  <th className="py-3 text-left">Date</th>
                  <th className="py-3"></th>
                </tr>
              </thead>
              <tbody>
                {applications.length > 0 ? applications.map((app: any) => (
                  <tr key={app.id} className="border-b last:border-0">
                    <td className="py-3">{app.fullName}</td>
                    <td className="py-3 text-gray-600">{app.program}</td>
                    <td className="py-3 text-gray-600">{new Date(app.date).toLocaleDateString()}</td>
                    <td className="py-3 text-right">
                      {app.status === 'pending' ? (
                        <>
                          <button onClick={() => handleApprove(app.id)} className="px-3 py-1 text-xs bg-green-600 text-white rounded mr-1">Approve</button>
                          <button onClick={() => handleDecline(app.id)} className="px-3 py-1 text-xs border border-red-400 text-red-500 rounded">Decline</button>
                        </>
                      ) : (
                        <span className={`px-3 py-1 text-xs rounded ${app.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {app.status}
                        </span>
                      )}
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan={4} className="py-6 text-center text-gray-400">No applications yet</td></tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Tutor Assignments */}
          <div className="bg-white rounded-2xl p-7">
            <div className="font-semibold mb-4">Tutor Assignments</div>
            <div className="grid md:grid-cols-3 gap-5">
              {["Machine Learning Theory", "Digital Marketing 101", "Database Management"].map((course, idx) => (
                <div key={idx} className="border p-4 rounded-xl">
                  <div className="font-medium mb-2">{course}</div>
                  <div className="text-xs text-gray-500">Lead Tutor</div>
                  <select className="input mt-1 text-sm">
                    <option>Dr. Alan Turing</option>
                    <option>Prof. David Ogilvy</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
