export type UserRole = 'student' | 'teacher' | 'admin'

export interface Profile {
  id: string
  full_name: string | null
  email: string | null
  phone: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface UserRoleRecord {
  user_id: string
  role: UserRole
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ProfileWithRoles extends Profile {
  roles: UserRole[]
}

export interface Lead {
  id: string
  full_name: string
  email: string | null
  phone: string | null
  message: string
  source: 'contact' | 'academy' | 'consultation'
  created_at: string
}

export interface AcademyInterest {
  id: string
  full_name: string
  phone: string
  email: string | null
  experience_level: 'beginner' | 'intermediate' | 'pro' | null
  goals: string | null
  preferred_start: string | null
  created_at: string
}

export type CourseStatus = 'draft' | 'published' | 'archived'
export type LessonType = 'video' | 'text'
export type EnrollmentStatus = 'active' | 'cancelled' | 'refunded'

export interface Course {
  id: string
  teacher_id: string
  title: string
  slug: string
  description: string
  level: string | null
  language: string | null
  price_tsh: number | null
  thumbnail_url: string | null
  status: CourseStatus
  submitted_at: string | null
  published_at: string | null
  archived_at: string | null
  created_at: string
  updated_at: string
}

export interface CourseSection {
  id: string
  course_id: string
  title: string
  position: number
}

export type UploadStatus = 'none' | 'uploading' | 'ready' | 'failed'

export interface Lesson {
  id: string
  course_id: string
  section_id: string | null
  title: string
  position: number
  type: LessonType
  stream_uid: string | null
  content: string | null
  duration_seconds: number | null
  is_free_preview: boolean
  upload_status: UploadStatus
  thumbnail_url: string | null
  playback_url: string | null
  created_at: string
}

export interface Enrollment {
  id: string
  course_id: string
  student_id: string
  status: EnrollmentStatus
  created_at: string
}

export interface LessonProgress {
  id: string
  lesson_id: string
  course_id: string
  student_id: string
  watched_seconds: number
  completed: boolean
  updated_at: string
}

export interface AuditLog {
  id: string
  actor_id: string | null
  action: string
  entity_type: string
  entity_id: string | null
  metadata: Record<string, unknown>
  created_at: string
}
