"use client";

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser, getAssessments, submitAssessment } from '@/lib/data-supabase';
import { toast } from 'sonner';
import FileUpload from '@/components/FileUpload';

export default function Assessments() {
  const [user, setUser] = useState<any>(null);
  const [assessments, setAssessments] = useState<any[]>([]);
  const [showUpload, setShowUpload] = useState<number | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setAssessments(getAssessments());
  }, []);

  const handleSubmit = (id: number) => {
    submitAssessment(id);
    setAssessments(getAssessments());
    setShowUpload(null);
    setUploadedFiles([]);
    toast.success('Assignment submitted successfully with files!');
  };

  const openUpload = (id: number) => {
    setShowUpload(id);
    setUploadedFiles([]);
  };

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5">
          <h1 className="text-2xl font-semibold">Assessments &amp; Quizzes</h1>
        </div>

        <div className="p-8">
          <div className="mb-8">
            <div className="flex justify-between mb-4">
              <div className="font-semibold">Pending Assessments</div>
              <div className="text-orange-600 text-sm">3 Urgent Deadlines</div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl border-l-4 border-red-500">
                <div className="flex justify-between">
                  <div>
                    <div className="font-semibold">Network Infrastructure Case Study</div>
                    <div className="text-sm text-gray-500">Computing &amp; IT (Level 4)</div>
                  </div>
                  <div className="text-xs text-red-600 font-medium">Expires in 4h 12m</div>
                </div>
                <div className="mt-4 flex items-center gap-3 text-sm">
                  <button onClick={() => openUpload(1)} className="px-5 py-2 bg-purple-700 text-white rounded-xl text-sm">Submit Assignment</button>
                  <div className="text-xs text-gray-500">Brief.pdf (2.4MB)</div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border-l-4 border-orange-500">
                <div className="flex justify-between">
                  <div>
                    <div className="font-semibold">Advanced Financial Modelling</div>
                    <div className="text-sm text-gray-500">Business Management</div>
                  </div>
                  <div className="text-xs text-orange-600 font-medium">2 Days Remaining</div>
                </div>
                <button className="mt-4 px-5 py-2 bg-purple-700 text-white rounded-xl text-sm">Submit Assignment</button>
              </div>
            </div>
          </div>

          <div>
            <div className="font-semibold mb-4">Completed Quizzes &amp; Feedback</div>
            <div className="bg-white rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr className="border-b text-left">
                    <th className="py-3 px-6 font-medium">Assessment</th>
                    <th className="py-3 px-6 font-medium">Due</th>
                    <th className="py-3 px-6 font-medium">Status</th>
                    <th className="py-3 px-6"></th>
                  </tr>
                </thead>
                <tbody>
                  {assessments.length > 0 ? assessments.map((a, idx) => (
                    <tr key={idx} className="border-b last:border-0">
                      <td className="py-4 px-6">{a.title}</td>
                      <td className="py-4 px-6 text-gray-600">{a.due}</td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-0.5 text-xs rounded-full ${a.status === 'graded' ? 'bg-green-100 text-green-700' : a.status === 'submitted' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                          {a.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {a.status === 'pending' && (
                          <button onClick={() => openUpload(a.id)} className="text-sm px-4 py-1 bg-purple-700 text-white rounded">Submit</button>
                        )}
                      </td>
                    </tr>
                  )) : <tr><td colSpan={4} className="py-8 text-center text-gray-400">No assessments</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          {/* File Upload Modal */}
          {showUpload && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white rounded-2xl p-8 w-full max-w-lg modal">
                <div className="flex justify-between mb-6">
                  <div className="font-semibold text-xl">Upload Assignment</div>
                  <button onClick={() => setShowUpload(null)} className="text-gray-400">✕</button>
                </div>

                <FileUpload 
                  onFilesSelected={setUploadedFiles} 
                  accept={{ 'application/pdf': ['.pdf'], 'application/zip': ['.zip'], 'image/*': [] }}
                />

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setShowUpload(null)} className="flex-1 py-3 border rounded-xl">Cancel</button>
                  <button 
                    onClick={() => handleSubmit(showUpload)} 
                    className="flex-1 py-3 bg-purple-700 text-white rounded-xl"
                  >
                    Submit {uploadedFiles.length > 0 ? `(${uploadedFiles.length} files)` : ''}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
