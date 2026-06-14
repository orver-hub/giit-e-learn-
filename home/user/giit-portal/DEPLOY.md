# GIIT Portal - Production Deployment Guide

## 🚀 Deploy to Vercel (Recommended)

### 1. Prepare Your Project

```bash
cd giit-portal
git init
git add .
git commit -m "GIIT Portal - Production Ready"
git remote add origin https://github.com/yourusername/giit-portal
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repository
3. Vercel auto-detects Next.js
4. Add these Environment Variables:

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

5. Click **Deploy**

Your site will be live at `https://giit-portal.vercel.app`

---

## 🔄 Switch to Real Supabase Backend

### Step 1: Update Environment

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 2: Update Login Page

Replace `app/login/page.tsx` imports:

```tsx
import { loginUser } from '@/lib/data-supabase';
```

### Step 3: Update All Pages

Change every page that uses `getCurrentUser`, `getCourses`, etc. to import from `@/lib/data-supabase`.

### Step 4: Run Database Schema

Copy the SQL from `SUPABASE_SETUP.md` and run it in Supabase SQL Editor.

---

## 📱 Mobile PWA (Optional)

Add to `app/layout.tsx`:

```tsx
export const metadata = {
  ...,
  manifest: '/manifest.json',
}
```

Create `public/manifest.json`:

```json
{
  "name": "GIIT Portal",
  "short_name": "GIIT",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#6B21A8"
}
```

---

## 🛡️ Security Recommendations

1. Enable Row Level Security (already in schema)
2. Set up email verification in Supabase
3. Add rate limiting for login attempts
4. Use HTTPS only (automatic on Vercel)

---

## 📊 Monitoring

- Vercel Analytics (free)
- Supabase Dashboard (usage, errors)
- Add Sentry for error tracking (optional)

---

**Your GIIT Portal is now production-grade and ready for thousands of students.**
