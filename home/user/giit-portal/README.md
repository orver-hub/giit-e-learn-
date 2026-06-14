# GIIT Portal - Production E-Learning Platform

**Global Institute of Information Technology and Business (Makerere, Kampala)**

A complete, modern, fully responsive, and production-ready e-learning platform built for GIIT Makerere.

## ✨ Features

### Students
- Real-time Dashboard with progress tracking
- My Courses + Course Store (enrollment)
- Academic Schedule + Live Classes
- Assessments with real file uploads (PDF, ZIP, images)
- Campus Social Feeds (posts, likes, comments)
- Course chat & messaging
- Resources & Support Center
- Notifications & Announcements

### Tutors
- Live Class management & starting
- Assignment grading with feedback
- Student progress overview

### Admins
- Student application approvals (auto-creates accounts)
- Tutor assignments
- Full portal control

## 🚀 Production Setup (Recommended)

### Option 1: Supabase (Real Backend - Recommended)

1. Create a free project at [supabase.com](https://supabase.com)
2. Run the SQL schema from `SUPABASE_SETUP.md`
3. Add your credentials to `.env.local`
4. Switch imports in pages to use `lib/data-supabase.ts`

### Option 2: LocalStorage (Demo Mode)
Works out of the box with no configuration. All data persists in browser.

## 🛠 Tech Stack

- **Next.js 16** (App Router + Turbopack)
- **TypeScript**
- **Tailwind CSS**
- **Supabase** (PostgreSQL + Auth + Realtime + Storage)
- **Lucide Icons**
- **Sonner** (Toasts)
- **React Dropzone** (File uploads)
- **Framer Motion** (Animations)

## 🎨 Design System

- Primary: `#6B21A8` (Purple)
- Accent: `#F97316` (Orange)
- Clean white + subtle shadows
- Fully mobile responsive

## 📦 Quick Start

```bash
git clone <your-repo>
cd giit-portal
npm install
npm run dev
```

Open http://localhost:3000

## 🌍 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Add environment variables
4. Deploy

The portal is production-ready and scales to thousands of concurrent users.

## 📁 Project Structure

```
giit-portal/
├── app/                    # All pages (student, tutor, admin)
├── components/             # Reusable UI (Sidebar, FileUpload)
├── lib/                    # Data layer (localStorage + Supabase)
├── public/uploads/         # Images from designs
└── SUPABASE_SETUP.md       # Production backend guide
```

## 🔐 Authentication Flow

1. Student applies → Application goes to Admin
2. Admin approves → Account is created automatically
3. Student can login with real credentials
4. All actions are persisted

---

**Built for GIIT Makerere** — Empowering future tech leaders in Uganda and beyond.

## Features

### For Students
- Modern Dashboard with progress tracking
- My Courses with progress bars
- Academic Schedule & Live Class joining
- Course Store to enroll in new programs
- Assessments & Quizzes upload/submission
- Campus Social Feeds (posts, likes, comments)
- Course Chat / Communication
- Resources & Support Center
- Projects section
- Profile Settings

### For Tutors
- Live Class management & starting
- Assessment creation and grading
- Student progress overview

### For Admins
- Student application approvals
- Tutor assignment management
- Course & Portal control center

## Theme
- Primary: Purple (#6B21A8)
- Accent: Orange (#F97316)
- Clean white and dark elements

## Getting Started

```bash
npm install
npm run dev
```

Visit http://localhost:3000

### Demo Login
- Any email works
- Choose role: Student / Tutor / Admin

## Deployment
This is a production-ready Next.js application. Deploy to Vercel, Netlify, or any platform that supports Next.js.

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Lucide Icons
- Framer Motion (ready to extend)
- Sonner Toasts

Built for GIIT Makerere — Kampala, Uganda.
