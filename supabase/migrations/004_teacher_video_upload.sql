-- Phase 4: Video Upload + Teacher Course Builder
-- Add upload tracking fields to lessons

-- Add upload status tracking
alter table public.lessons
add column if not exists upload_status text not null default 'none'
  check (upload_status in ('none','uploading','ready','failed')),
add column if not exists thumbnail_url text,
add column if not exists playback_url text;

-- Add submitted_at for admin approval workflow
alter table public.courses
add column if not exists submitted_at timestamptz;

-- Update RLS policies to allow teachers to update upload_status
-- (Teachers already have full access to their own lessons via existing policies)
