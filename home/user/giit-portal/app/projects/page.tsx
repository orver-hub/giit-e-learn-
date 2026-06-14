"use client";

import React from 'react';
import Sidebar from '@/components/Sidebar';

export default function Projects() {
  const user = { name: "Sarah Namubiru" };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5">
          <h1 className="text-2xl font-semibold">Projects</h1>
          <p className="text-sm text-gray-600">View and submit your course projects</p>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Cloud Infrastructure Design", course: "Advanced Cloud Architecture", due: "Oct 18", status: "In Progress" },
              { title: "E-commerce Web App", course: "Web Development", due: "Oct 25", status: "Submitted" },
              { title: "Database Optimization Report", course: "Database Systems", due: "Nov 2", status: "Not Started" }
            ].map((proj, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border">
                <div className="flex justify-between mb-3">
                  <div className="font-semibold">{proj.title}</div>
                  <span className="text-xs px-3 py-1 bg-orange-100 text-orange-700 rounded">{proj.status}</span>
                </div>
                <div className="text-sm text-gray-600 mb-4">{proj.course}</div>
                <div className="text-xs text-gray-500">Due: {proj.due}</div>
                <button className="mt-5 btn-primary w-full py-2.5 text-sm rounded-xl">View &amp; Submit</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
