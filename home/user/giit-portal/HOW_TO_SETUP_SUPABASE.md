# GIIT Portal - Supabase Setup Instructions

## ✅ Your Supabase Credentials Are Configured!

Your `.env.local` file is already created with your Supabase details.

---

## STEP 1: Run the Database Schema

1. Go to: **https://supabase.com/dashboard/project/mjnnfzmrsgunphnkskgf**
2. Click on **SQL Editor** in the left sidebar
3. Click **New query**
4. Open the file: `SUPABASE_SQL_SCHEMA.sql`
5. Copy **ALL** the content and paste it into the SQL Editor
6. Click **Run** (or press Ctrl/Cmd + Enter)

You should see: `GIIT Portal Schema Created Successfully!`

---

## STEP 2: Enable Authentication (Important!)

1. In Supabase Dashboard, go to **Authentication** → **Providers**
2. Make sure **Email** provider is enabled
3. Go to **Authentication** → **URL Configuration**
4. Add your site URL:
   - For local: `http://localhost:3000`
   - For production: `https://your-vercel-url.vercel.app`

---

## STEP 3: Switch to Supabase Mode

Open these files and change the import:

**app/login/page.tsx** (line 4):
```tsx
// Change from:
import { loginUser } from '@/lib/data';
// To:
import { loginUser } from '@/lib/data-supabase';
```

Do the same for these pages:
- `app/signup/page.tsx`
- `app/dashboard/page.tsx`
- `app/my-courses/page.tsx`
- `app/schedule/page.tsx`
- `app/feeds/page.tsx`
- `app/communication/page.tsx`
- `app/assessments/page.tsx`
- `app/course-store/page.tsx`
- `app/admin/page.tsx`
- `app/tutor/page.tsx`

---

## STEP 4: Test It

```bash
npm run dev
```

Now your portal uses **real PostgreSQL database** with:
- Persistent data
- Real authentication
- Works across devices
- Ready for production

---

## 🎉 You're Done!

Your GIIT Portal is now connected to a real backend and is production-ready.

All student applications, courses, live classes, posts, and messages will be saved in Supabase.