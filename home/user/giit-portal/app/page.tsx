"use client";

import React, { useState } from 'react';
import { 
  Users, Award, Calendar, BookOpen, Play, ArrowRight, 
  CheckCircle, Star, MapPin, Phone, Mail 
} from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const [showApplyModal, setShowApplyModal] = useState(false);

  const programs = [
    { name: "Information Technology", duration: "2 Years", type: "Diploma", popular: true },
    { name: "Software Engineering", duration: "2 Years", type: "Diploma", popular: false },
    { name: "Business Administration", duration: "2 Years", type: "Diploma", popular: true },
    { name: "Cyber Security", duration: "2 Years", type: "Diploma", popular: false },
    { name: "Journalism & Mass Comm", duration: "2 Years", type: "Diploma", popular: true },
    { name: "Procurement & Supply Chain", duration: "2 Years", type: "Diploma", popular: false },
  ];

  const testimonials = [
    {
      name: "Christine Katongole",
      role: "Class of 2024 - Digital Marketing Manager",
      quote: "The training was not only intellectually rich but incredibly hands-on—exactly what the real world demands.",
      image: "/uploads/screen (1).png"
    },
    {
      name: "Aloysius Okanya",
      role: "Class of 2020 - CEO, GenX IT",
      quote: "Thanks to Global’s partial scholarship for bright students, I was given a lifeline—and I grabbed it.",
      image: "/uploads/screen (2).png"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <div>
              <div className="font-bold text-xl text-gray-900">GIIT Portal</div>
              <div className="text-xs text-gray-500">Global Institute of IT &amp; Business</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#programs" className="text-gray-600 hover:text-purple-700">Programs</a>
            <a href="#about" className="text-gray-600 hover:text-purple-700">About</a>
            <a href="#admissions" className="text-gray-600 hover:text-purple-700">Admissions</a>
            <Link href="/login" className="text-gray-600 hover:text-purple-700">Sign In</Link>
            <Link href="/signup" className="px-5 py-2 bg-purple-700 text-white rounded-lg text-sm font-medium hover:bg-purple-800">
              Apply Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 text-white">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full mb-6 text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                Admissions Open for 2026
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-tight mb-6">
                Building Skilled Talent for the <span className="text-orange-400">Global Future</span>.
              </h1>
              
              <p className="text-xl text-purple-200 mb-8 max-w-lg">
                Gi-IT is Kampala’s leading tertiary institution, equipping individuals with hands-on skills, entrepreneurial thinking, and modern adaptability.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/signup" className="btn-orange px-8 py-3.5 rounded-xl font-semibold flex items-center gap-2 text-lg">
                  Student Sign Up <ArrowRight size={20} />
                </Link>
                <Link href="/login" className="px-8 py-3.5 border border-white/30 hover:bg-white/10 rounded-xl font-semibold flex items-center gap-2 text-lg">
                  Sign In
                </Link>
              </div>

              <div className="flex items-center gap-8 mt-10 text-sm">
                <div>
                  <div className="font-semibold text-3xl">1,200+</div>
                  <div className="text-purple-300">Graduates Trained</div>
                </div>
                <div>
                  <div className="font-semibold text-3xl">15+</div>
                  <div className="text-purple-300">Years of Excellence</div>
                </div>
                <div className="px-3 py-1 bg-white/10 rounded text-xs">NCHE Accredited</div>
              </div>
            </div>

            <div className="relative hidden md:block">
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
                <img 
                  src="/uploads/screen (4).png" 
                  alt="Students collaborating" 
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b py-6">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-purple-700">30+</div>
            <div className="text-gray-600">Practical Courses</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-700">98%</div>
            <div className="text-gray-600">Satisfaction Rate</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-700">24/7</div>
            <div className="text-gray-600">Student Support</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-700">10k+</div>
            <div className="text-gray-600">Alumni Network</div>
          </div>
        </div>
      </div>

      {/* Programs Section */}
      <div id="programs" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <div className="text-purple-600 font-semibold mb-2">EXPLORE OUR PROGRAMS</div>
          <h2 className="text-4xl font-bold">Career-Focused Programs</h2>
          <p className="text-gray-600 mt-3 max-w-md mx-auto">Hands-on, industry-relevant courses designed for today’s competitive job market.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <div key={index} className="card p-6 border hover:border-purple-200 group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="font-semibold text-xl">{program.name}</div>
                  <div className="text-sm text-gray-500 mt-1">{program.type} • {program.duration}</div>
                </div>
                {program.popular && <div className="text-xs px-3 py-1 bg-orange-100 text-orange-700 rounded-full">Most Popular</div>}
              </div>
              <Link href="/signup" className="text-purple-700 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                Apply Now <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/signup" className="btn-primary px-8 py-3 rounded-xl inline-flex items-center gap-2">
            Browse Full Catalog <BookOpen size={18} />
          </Link>
        </div>
      </div>

      {/* About Section */}
      <div id="about" className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-12 items-center">
            <div className="md:col-span-3">
              <div className="text-purple-600 font-semibold mb-3">KAMPALA &amp; UGANDA’S LEADING TERTIARY INSTITUTION</div>
              <h2 className="text-4xl font-bold leading-tight mb-6">Get ready for the future!</h2>
              <p className="text-lg text-gray-700 mb-8">
                At GIIT Makerere, we don’t just prepare you for a job — we equip you for lifelong success. Our certificate, diploma, and joint degree programs combine hands-on skills, entrepreneurial thinking, and modern adaptability.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm"><CheckCircle className="text-green-600" /> NCHE Accredited</div>
                <div className="flex items-center gap-2 text-sm"><CheckCircle className="text-green-600" /> UBTEB &amp; DIT Examined</div>
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="bg-white rounded-2xl shadow p-8">
                <div className="font-semibold mb-4">Our Campuses</div>
                <div className="space-y-4 text-sm">
                  <div className="flex gap-3">
                    <MapPin className="text-purple-700 mt-0.5 flex-shrink-0" />
                    <div><strong>Kampala Campus:</strong> Haruna Towers, Wandegeya</div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin className="text-purple-700 mt-0.5 flex-shrink-0" />
                    <div><strong>Jinja City Campus:</strong> Light Arcade, Plot 80, Main Street</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-10">
          <div className="font-semibold text-purple-600">VOICES OF SUCCESS</div>
          <h3 className="text-3xl font-bold mt-2">What our students say</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="card p-8">
              <div className="flex gap-4">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
              </div>
              <div className="mt-6 text-gray-700 leading-relaxed">“{t.quote}”</div>
              <div className="flex mt-6">
                {Array.from({length: 5}).map((_, idx) => <Star key={idx} className="text-yellow-400 w-4 h-4" />)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="bg-purple-950 text-white py-14">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-purple-300 mb-8">Join thousands of students building successful careers at GIIT.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="btn-orange px-10 py-3.5 rounded-xl font-semibold text-lg">
              Apply for 2026 Intake
            </Link>
            <a href="https://giit.ac.ug" target="_blank" className="px-10 py-3.5 border border-white/30 rounded-xl font-semibold text-lg hover:bg-white/10">
              Visit Main Website
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-y-10 text-sm">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-purple-700 rounded flex items-center justify-center text-white font-bold">G</div>
              <span className="font-bold text-xl">GIIT Portal</span>
            </div>
            <div className="text-gray-600">Empowering future tech leaders through excellence.</div>
          </div>
          
          <div>
            <div className="font-semibold mb-4">Quick Links</div>
            <div className="space-y-2 text-gray-600">
              <div>Programs</div>
              <div>Admissions</div>
              <div>Scholarships</div>
            </div>
          </div>
          
          <div>
            <div className="font-semibold mb-4">Contact</div>
            <div className="space-y-2 text-gray-600">
              <div className="flex items-center gap-2"><Phone size={15} /> +256 702 945 602</div>
              <div className="flex items-center gap-2"><Mail size={15} /> info@giit.ac.ug</div>
              <div>Kampala, Uganda</div>
            </div>
          </div>
          
          <div>
            <div className="font-semibold mb-4">Connect</div>
            <div className="text-xs bg-gray-100 p-3 rounded">© 2024 GIIT. All rights reserved.<br />Makerere, Kampala</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
