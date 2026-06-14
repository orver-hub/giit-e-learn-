"use client";

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser, getMessages, sendMessage } from '@/lib/data-supabase';

export default function Communication() {
  const [activeChat, setActiveChat] = useState('CS101');
  const [user, setUser] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setMessages(getMessages(activeChat));
  }, [activeChat]);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    sendMessage(activeChat, newMessage);
    setMessages(getMessages(activeChat));
    setNewMessage('');
  };

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72 flex">
        {/* Chat List */}
        <div className="w-72 border-r bg-white p-5">
          <div className="font-semibold mb-4">Messages &amp; Groups</div>
          {chats.map(chat => (
            <div 
              key={chat.id} 
              onClick={() => setActiveChat(chat.id)}
              className={`p-3 rounded-xl mb-1 cursor-pointer ${activeChat === chat.id ? 'bg-purple-100' : 'hover:bg-gray-100'}`}
            >
              <div className="font-medium">{chat.name}</div>
              <div className="text-xs text-gray-500">{chat.members} members • {chat.last}</div>
            </div>
          ))}
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col">
          <div className="bg-white border-b p-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">Data Structures &amp; Algorithms</div>
              <div className="text-xs text-green-600">34 online</div>
            </div>
            <div className="text-sm px-4 py-1 bg-gray-100 rounded">Course Group</div>
          </div>

          <div className="flex-1 p-6 overflow-auto space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.from === 'You' ? 'justify-end' : ''}`}>
                <div className={`max-w-[70%] p-3.5 rounded-2xl text-sm ${msg.from === 'You' ? 'bg-purple-700 text-white' : 'bg-white border'}`}>
                  {msg.from !== 'You' && <div className="font-medium text-xs mb-0.5 text-purple-700">{msg.from}</div>}
                  {msg.text}
                  <div className="text-[10px] mt-1 opacity-60 text-right">{msg.time}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t bg-white">
            <div className="flex gap-3">
              <input 
                type="text" 
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a message..." 
                className="flex-1 border rounded-full px-5 py-3 text-sm" 
              />
              <button onClick={handleSend} className="btn-primary px-8 rounded-full">Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
