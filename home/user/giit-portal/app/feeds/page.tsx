"use client";

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { getCurrentUser, getPosts, createPost, likePost } from '@/lib/data-supabase';

export default function Feeds() {
  const [postText, setPostText] = useState('');
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setPosts(getPosts());
  }, []);

  const handlePost = () => {
    if (!postText.trim()) return;
    createPost(postText);
    setPosts(getPosts());
    setPostText('');
  };

  const handleLike = (id: number) => {
    likePost(id);
    setPosts(getPosts());
  };

  if (!user) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="student" userName={user.name} />
      
      <div className="flex-1 ml-72">
        <div className="bg-white border-b px-8 py-5">
          <h1 className="text-2xl font-semibold">Campus Social</h1>
        </div>

        <div className="p-8 max-w-4xl">
          {/* Create Post */}
          <div className="bg-white rounded-2xl p-6 mb-8">
            <textarea 
              value={postText} 
              onChange={(e) => setPostText(e.target.value)}
              placeholder="Share what's happening on campus..." 
              className="w-full border border-gray-200 rounded-xl p-4 h-24 resize-none text-sm"
            />
            <div className="flex justify-between mt-4">
              <div className="flex gap-4 text-sm text-purple-700">
                <button>📷 Photo/Video</button>
                <button>📅 Event</button>
                <button>📊 Poll</button>
              </div>
              <button onClick={handlePost} className="btn-primary px-6 py-1.5 text-sm rounded-xl">Post</button>
            </div>
          </div>

          {/* Posts */}
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-2xl shadow-sm mb-6 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-purple-200 rounded-full"></div>
                  <div>
                    <div className="font-medium">{post.author}</div>
                    <div className="text-xs text-gray-500">{post.time}</div>
                  </div>
                </div>
                
                <div className="mt-4 text-sm leading-relaxed">{post.content}</div>
                
                {post.image && (
                  <img src={post.image} className="mt-4 rounded-xl w-full max-h-[360px] object-cover" alt="" />
                )}
              </div>

              <div className="px-6 py-4 border-t flex items-center gap-6 text-sm text-gray-600">
                <button onClick={() => handleLike(post.id)} className="flex items-center gap-2">👍 {post.likes} Likes</button>
                <button className="flex items-center gap-2">💬 {post.comments} Comments</button>
                <button>↗ Share</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
