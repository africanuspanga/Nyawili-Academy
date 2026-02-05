-- Phase 5: Admin & Operations
-- Run this in Supabase SQL Editor

-- 1) Add email to profiles for admin user management
alter table public.profiles
add column if not exists email text;

-- Update existing profiles with email from auth.users
update public.profiles p
set email = u.email
from auth.users u
where p.id = u.id and p.email is null;

-- 2) Add course moderation timestamps
alter table public.courses
add column if not exists published_at timestamptz,
add column if not exists archived_at timestamptz;

-- 3) Audit logs for admin actions
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Indexes for audit log queries
create index if not exists audit_logs_actor_idx on public.audit_logs(actor_id);
create index if not exists audit_logs_entity_idx on public.audit_logs(entity_type, entity_id);
create index if not exists audit_logs_created_at_idx on public.audit_logs(created_at desc);

-- Enable RLS on audit_logs
alter table public.audit_logs enable row level security;

-- Only admins can read audit logs
create policy "admin can read audit logs"
on public.audit_logs
for select
to authenticated
using (exists (
  select 1 from public.user_roles ur
  where ur.user_id = auth.uid() and ur.role = 'admin' and ur.is_active = true
));

-- Only admins can insert audit logs (server-side)
create policy "admin can insert audit logs"
on public.audit_logs
for insert
to authenticated
with check (exists (
  select 1 from public.user_roles ur
  where ur.user_id = auth.uid() and ur.role = 'admin' and ur.is_active = true
));

-- 4) Helper function to check if user is admin
drop function if exists public.is_admin(uuid);

create or replace function public.is_admin(user_id uuid)
returns boolean as $$
begin
  return exists (
    select 1 from public.user_roles ur
    where ur.user_id = user_id 
    and ur.role = 'admin' 
    and ur.is_active = true
  );
end;
$$ language plpgsql security definer;

-- 5) Helper function to get user roles as array
drop function if exists public.get_user_roles(uuid);

create or replace function public.get_user_roles(user_id uuid)
returns text[] as $$
begin
  return array(
    select ur.role 
    from public.user_roles ur
    where ur.user_id = user_id 
    and ur.is_active = true
  );
end;
$$ language plpgsql security definer;

-- 6) Admin view for users with roles
create or replace view public.admin_users_view as
select 
  p.id,
  p.full_name,
  p.email,
  p.avatar_url,
  p.created_at,
  p.updated_at,
  public.get_user_roles(p.id) as roles
from public.profiles p
order by p.created_at desc;

-- 7) RLS for admin view - only admins can access
create policy "admin can view admin_users_view"
on public.profiles
for select
to authenticated
using (public.is_admin(auth.uid()));

-- 8) Admin courses view with counts
create or replace view public.admin_courses_view as
select 
  c.*,
  p.full_name as teacher_name,
  p.email as teacher_email,
  (select count(*) from public.lessons l where l.course_id = c.id) as lesson_count,
  (select count(*) from public.enrollments e where e.course_id = c.id) as enrollment_count
from public.courses c
join public.profiles p on p.id = c.teacher_id;

comment on table public.audit_logs is 'Audit trail for all admin actions';
comment on column public.audit_logs.action is 'The action performed (e.g., publish_course, promote_teacher)';
comment on column public.audit_logs.entity_type is 'The type of entity affected (course, user, enrollment)';
comment on column public.audit_logs.metadata is 'Additional context as JSON';
