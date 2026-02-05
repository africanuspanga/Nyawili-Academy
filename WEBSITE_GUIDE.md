# Nyawili Tips Academy - Website Structure Documentation

## Overview

This is a full-stack Next.js application for **Nyawili Tips**, a Tanzanian skincare brand offering:
- **Public Marketing Pages** - Information about services
- **Academy Portal** - Course catalog and enrollment
- **Student Portal** - Learning dashboard and lesson player
- **Teacher Portal** - Course creation and management
- **Admin Panel** - User management, course moderation, analytics

---

## Route Structure & Flow

### 1. Public Marketing Routes (No Authentication Required)

| Route | File | Purpose |
|-------|------|---------|
| `/` | `app/page.tsx` | Homepage with hero, features, testimonials |
| `/about` | `app/about/page.tsx` | Brand story, values, founder info |
| `/services` | `app/services/page.tsx` | Service offerings (consultation, academy, corporate) |
| `/contact` | `app/contact/page.tsx` | Contact form, WhatsApp, social links |
| `/academy` | `app/academy/page.tsx` | Academy overview, course catalog |
| `/academy/courses` | `app/academy/courses/page.tsx` | List of all available courses |
| `/academy/courses/[slug]` | `app/academy/courses/[slug]/page.tsx` | Individual course detail page |
| `/academy/enroll` | `app/academy/enroll/page.tsx` | Registration interest form |
| `/login` | `app/login/page.tsx` | User authentication |

**How it works:**
- Visitors browse courses at `/academy/courses`
- Click course → view details at `/academy/courses/[slug]`
- Click "Enroll" → `/academy/enroll` form
- Form collects: name, email, phone (+255 format), location
- Data saved to `academy_interest` table

---

### 2. Student Portal (Requires Login + Enrollment)

| Route | File | Purpose |
|-------|------|---------|
| `/learn` | `app/(learn)/learn/page.tsx` | Student dashboard - shows enrolled courses |
| `/learn/courses/[slug]` | `app/(learn)/courses/[slug]/page.tsx` | Course content - sections & lessons list |
| `/learn/courses/[slug]/lessons/[lessonId]` | `app/(learn)/courses/[slug]/lessons/[lessonId]/page.tsx` | Lesson player with video & progress tracking |

**How it works:**
1. User logs in at `/login`
2. Gets redirected to `/learn` (student dashboard)
3. Dashboard shows only courses they're enrolled in
4. Click course → see sections & lessons
5. Click lesson → video player with Cloudflare Stream
6. Progress auto-saves to `lesson_progress` table

**Access Control:**
- Must be logged in
- Must have `enrollment.status = 'active'` for the course
- RLS policies enforce: students can only see their own enrollments

---

### 3. Teacher Portal (Requires Teacher Role)

| Route | File | Purpose |
|-------|------|---------|
| `/teach` | `app/(teach)/teach/page.tsx` | Teacher dashboard - stats, recent courses |
| `/teach/courses` | `app/(teach)/teach/courses/page.tsx` | List of teacher's courses |
| `/teach/courses/new` | `app/(teach)/teach/courses/new/page.tsx` | Create new course form |
| `/teach/courses/[slug]/edit` | `app/(teach)/teach/courses/[slug]/edit/page.tsx` | Edit course + manage sections |
| `/teach/courses/[slug]/lessons/new` | `app/(teach)/teach/courses/[slug]/lessons/new/page.tsx` | Create new lesson |
| `/teach/lessons/[lessonId]/video` | `app/(teach)/teach/lessons/[lessonId]/video/page.tsx` | Upload video to Cloudflare Stream |

**How it works:**
1. User with `user_roles.role = 'teacher'` logs in
2. Teacher dashboard shows their courses stats
3. Create course → fills form → saves to `courses` table
4. Add sections → saved to `course_sections`
5. Add lessons → saved to `lessons`
6. Upload video → Cloudflare Stream direct upload → saves `stream_uid` to lesson

**Access Control:**
- Must have `teacher` role in `user_roles` table
- Teachers can only edit their own courses (RLS: `teacher_id = auth.uid()`)
- Course status: `draft` → `published` (admin approval needed)

---

### 4. Admin Panel (Requires Admin Role)

| Route | File | Purpose |
|-------|------|---------|
| `/admin` | `app/(admin)/admin/page.tsx` | Admin dashboard - stats, recent activity |
| `/admin/users` | `app/(admin)/admin/users/page.tsx` | User management - assign teacher/admin roles |
| `/admin/courses` | `app/(admin)/admin/courses/page.tsx` | Course moderation - publish/unpublish/archive |
| `/admin/courses/[slug]` | `app/(admin)/admin/courses/[slug]/page.tsx` | Course detail - view content, change status |
| `/admin/enrollments` | `app/(admin)/admin/enrollments/page.tsx` | View all enrollments, filter by course |
| `/admin/analytics` | `app/(admin)/admin/analytics/page.tsx` | Platform stats - users, courses, completions |

**How it works:**
1. User with `user_roles.role = 'admin'` logs in
2. Can promote users to teacher/admin via `/admin/users`
3. Can publish courses (change status from `draft` to `published`)
4. Can archive courses (sets `archived_at` timestamp)
5. All admin actions logged to `audit_logs` table

**Access Control:**
- Must have `admin` role in `user_roles` table
- Uses helper function `is_admin(user_id)` for RLS policies
- All actions verified server-side in `app/(admin)/actions.ts`

---

## Database Schema Overview

### Core Tables

**profiles**
- `id` (uuid, PK) - matches auth.users.id
- `full_name`, `avatar_url`, `email`

**courses**
- `id`, `title`, `slug`, `description`, `teacher_id` (FK → profiles)
- `level`, `status` (draft/published/archived)
- `published_at`, `archived_at`

**course_sections**
- `id`, `course_id` (FK), `title`, `position`

**lessons**
- `id`, `course_id` (FK), `section_id` (FK), `title`, `content`
- `video_url`, `duration`, `position`, `is_free`
- `upload_status`, `stream_uid`, `thumbnail_url`, `playback_url`

**enrollments**
- `id`, `student_id` (FK → profiles), `course_id` (FK)
- `status` (active/completed/cancelled), `enrolled_at`

**lesson_progress**
- `id`, `enrollment_id` (FK), `lesson_id` (FK)
- `completed`, `completed_at`, `progress_percent`

**user_roles**
- `id`, `user_id` (FK), `role` (student/teacher/admin), `is_active`

**academy_interest**
- `id`, `name`, `email`, `phone`, `location`, `submitted_at`

**audit_logs**
- `id`, `admin_id`, `action`, `target_type`, `target_id`, `details`, `created_at`

---

## Role-Based Access Flow

```
User Registers/Logs In
    ↓
Check user_roles table
    ↓
├─ No role → Default student
│   └─ Can: Browse, Enroll, Learn
│
├─ Role: teacher
│   └─ Can: Student actions + Create/Manage courses
│
└─ Role: admin
    └─ Can: All + Moderate content, Manage users, View analytics
```

---

## Key Workflows

### Student Journey
1. Visit `/academy/courses` → Browse catalog
2. Click course → `/academy/courses/[slug]` → Read details
3. Click "Enroll" → `/academy/enroll` → Submit form
4. Admin processes enrollment (sets `enrollment.status = 'active'`)
5. Student gets notification
6. Student logs in → `/learn` → Sees enrolled course
7. Clicks course → Views lessons
8. Clicks lesson → Video player → Progress tracked

### Teacher Journey
1. User given `teacher` role by admin
2. Logs in → `/teach` → Dashboard
3. Clicks "New Course" → `/teach/courses/new`
4. Fills course info → Creates course
5. Adds sections → `/teach/courses/[slug]/edit`
6. Adds lessons → `/teach/courses/[slug]/lessons/new`
7. Uploads video → `/teach/lessons/[lessonId]/video`
8. Submits for review → Admin publishes

### Admin Journey
1. Logs in → `/admin` → Dashboard
2. Reviews `academy_interest` submissions
3. Creates enrollments for approved students
4. Promotes users to teacher: `/admin/users`
5. Publishes courses: `/admin/courses`
6. Monitors platform: `/admin/analytics`

---

## Video Upload Flow (Cloudflare Stream)

1. Teacher navigates to lesson video page
2. Client requests upload URL from `/api/stream/create-upload`
3. API creates direct upload token with Cloudflare
4. Client uploads video directly to Cloudflare (bypasses our server)
5. Cloudflare processes video → generates `stream_uid`
6. Client polls/waits for `ready` status
7. On ready, saves `stream_uid`, `thumbnail_url`, `playback_url` to lesson
8. Student sees embedded Cloudflare Stream player

---

## Navigation Structure

### Site Header (All Pages)
- Home (`/`)
- About (`/about`)
- Services (`/services`)
- Academy (`/academy`)
- Contact (`/contact`)
- Join Masterclass (`/academy/enroll`)
- Sign in (`/login`)

### Footer (All Pages)
- About, Services, Academy, Contact links
- WhatsApp: +255 749 408 094
- Instagram: @nyawilitipsacademy, @nyawilitips

### Teacher Portal Nav
- Dashboard (`/teach`)
- My Courses (`/teach/courses`)
- New Course (`/teach/courses/new`)

### Admin Portal Nav
- Dashboard (`/admin`)
- Users (`/admin/users`)
- Courses (`/admin/courses`)
- Enrollments (`/admin/enrollments`)
- Analytics (`/admin/analytics`)

---

## Environment Variables Required

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Cloudflare Stream
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_STREAM_API_TOKEN=

# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## Image Placeholders Guide

To add images later, place them in `/public/` folder:

```
/public/
  /images/
    hero-banner.jpg          → Homepage hero
    about-founder.jpg        → About page founder photo
    about-story.jpg          → About page story section
    services-consultation.jpg → Services cards
    services-academy.jpg
    services-corporate.jpg
    /testimonials/
      lucy-msuya.jpg
      salha-salum.jpg
      lightness-lazaro.jpg
      hanifa-mohammed.jpg
    /courses/
      course-1.jpg
      course-2.jpg
```

Reference in code:
```tsx
<img src="/images/hero-banner.jpg" alt="..." />
```

---

## Test Data (Tanzanian Context)

**Testimonials:**
- Lucy Msuya — Class of March 2025
- Salha Salum — Class of June 2025
- Lightness Lazaro — Class of September 2025
- Hanifa Mohammed — Class of January 2026

**Contact:**
- WhatsApp: +255 749 408 094
- Location: Dar es Salaam, Tanzania
- Instagram: @nyawilitipsacademy, @nyawilitips

---

## Next Steps / Phase 6 Ideas

- [ ] Mobile app responsive improvements
- [ ] Payment integration (M-Pesa, card)
- [ ] Live class scheduling
- [ ] Student community forum
- [ ] Certificate generation
- [ ] Email notifications
- [ ] SMS reminders
