"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, BookOpen, Calendar, Users, 
  Award, FileText, MessageCircle, Settings, LogOut,
  PlayCircle, FolderOpen
} from 'lucide-react';

interface SidebarProps {
  role: 'student' | 'tutor' | 'admin';
  userName?: string;
}

export default function Sidebar({ role, userName }: SidebarProps) {
  const pathname = usePathname();

  const studentLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/my-courses', label: 'My Courses', icon: BookOpen },
    { href: '/schedule', label: 'Schedule', icon: Calendar },
    { href: '/course-store', label: 'Course Store', icon: FolderOpen },
    { href: '/assessments', label: 'Assessments', icon: FileText },
    { href: '/resources', label: 'Resources', icon: PlayCircle },
    { href: '/feeds', label: 'Campus Feeds', icon: MessageCircle },
  ];

  const tutorLinks = [
    { href: '/tutor', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/tutor/live-classes', label: 'Live Classes', icon: PlayCircle },
    { href: '/tutor/assessments', label: 'Assessments', icon: FileText },
    { href: '/tutor/recordings', label: 'Recordings', icon: PlayCircle },
  ];

  const adminLinks = [
    { href: '/admin', label: 'Control Center', icon: LayoutDashboard },
    { href: '/admin/students', label: 'Student Approvals', icon: Users },
    { href: '/admin/tutors', label: 'Tutor Assignments', icon: Award },
    { href: '/admin/courses', label: 'Manage Courses', icon: BookOpen },
  ];

  const links = role === 'admin' ? adminLinks : role === 'tutor' ? tutorLinks : studentLinks;

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div className="sidebar w-72 text-white flex flex-col h-screen fixed left-0 top-0 z-40">
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
            <span className="font-bold text-xl">G</span>
          </div>
          <div>
            <div className="font-semibold text-lg">GIIT Portal</div>
            <div className="text-xs text-purple-200">Makerere Campus</div>
          </div>
        </div>
      </div>

      <div className="px-3 py-4 flex-1 overflow-y-auto">
        <div className="px-3 mb-2 text-xs uppercase tracking-wider text-purple-200">Main Menu</div>
        
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-sm transition-all ${isActive ? 'bg-white/15 font-medium' : 'hover:bg-white/10'}`}
            >
              <Icon size={19} />
              {link.label}
            </Link>
          );
        })}

        {role === 'student' && (
          <>
            <div className="px-3 mt-6 mb-2 text-xs uppercase tracking-wider text-purple-200">More</div>
            <Link href="/communication" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 text-sm">
              <MessageCircle size={19} /> Communication
            </Link>
            <Link href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 text-sm">
              <Settings size={19} /> Settings
            </Link>
          </>
        )}
      </div>

      <div className="p-4 border-t border-white/20 mt-auto">
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/10 mb-3">
          <div className="w-9 h-9 bg-white/30 rounded-full flex items-center justify-center text-sm font-semibold">
            {userName?.[0] || 'S'}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm truncate">{userName}</div>
            <div className="text-xs text-purple-200 capitalize">{role}</div>
          </div>
        </div>
        
        <button 
          onClick={handleLogout} 
          className="flex w-full items-center justify-center gap-2 text-sm py-2.5 hover:bg-white/10 rounded-xl text-purple-200 hover:text-white transition-colors"
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </div>
  );
}
