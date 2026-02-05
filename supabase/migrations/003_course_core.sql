-- ============================================
-- Phase 3: Course Core Schema
-- Nyawili Tips Academy
-- ============================================

-- ============================================
-- 1. COURSES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    teacher_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    level TEXT NULL,
    language TEXT NULL,
    price_tsh INTEGER NULL,
    thumbnail_url TEXT NULL,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS courses_teacher_id_idx ON public.courses(teacher_id);
CREATE INDEX IF NOT EXISTS courses_status_idx ON public.courses(status);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

-- RLS Policies for courses
CREATE POLICY "public can read published courses"
    ON public.courses
    FOR SELECT
    TO anon, authenticated
    USING (status = 'published');

CREATE POLICY "teacher can read own courses"
    ON public.courses
    FOR SELECT
    TO authenticated
    USING (teacher_id = auth.uid());

CREATE POLICY "teacher can insert own courses"
    ON public.courses
    FOR INSERT
    TO authenticated
    WITH CHECK (teacher_id = auth.uid());

CREATE POLICY "teacher can update own courses"
    ON public.courses
    FOR UPDATE
    TO authenticated
    USING (teacher_id = auth.uid())
    WITH CHECK (teacher_id = auth.uid());

CREATE POLICY "admin full access courses"
    ON public.courses
    FOR ALL
    TO authenticated
    USING (EXISTS (
        SELECT 1 FROM public.user_roles ur
        WHERE ur.user_id = auth.uid() AND ur.role = 'admin' AND ur.is_active = true
    ))
    WITH CHECK (EXISTS (
        SELECT 1 FROM public.user_roles ur
        WHERE ur.user_id = auth.uid() AND ur.role = 'admin' AND ur.is_active = true
    ));

-- ============================================
-- 2. COURSE SECTIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.course_sections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS course_sections_course_id_idx ON public.course_sections(course_id);

ALTER TABLE public.course_sections ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 3. LESSONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    section_id UUID NULL REFERENCES public.course_sections(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0,
    type TEXT NOT NULL DEFAULT 'video' CHECK (type IN ('video', 'text')),
    stream_uid TEXT NULL,
    content TEXT NULL,
    duration_seconds INTEGER NULL,
    is_free_preview BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS lessons_course_id_idx ON public.lessons(course_id);
CREATE INDEX IF NOT EXISTS lessons_section_id_idx ON public.lessons(section_id);

ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 4. ENROLLMENTS TABLE (MUST BE BEFORE is_enrolled FUNCTION)
-- ============================================
CREATE TABLE IF NOT EXISTS public.enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'refunded')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (course_id, student_id)
);

CREATE INDEX IF NOT EXISTS enrollments_student_idx ON public.enrollments(student_id);
CREATE INDEX IF NOT EXISTS enrollments_course_idx ON public.enrollments(course_id);

ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 5. HELPER FUNCTION: is_enrolled (AFTER enrollments table)
-- ============================================
CREATE OR REPLACE FUNCTION public.is_enrolled(p_course_id UUID, p_user_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.enrollments e
        WHERE e.course_id = p_course_id
        AND e.student_id = p_user_id
        AND e.status = 'active'
    );
$$;

-- ============================================
-- 5. RLS POLICIES FOR SECTIONS
-- ============================================
CREATE POLICY "public can read sections of published courses"
    ON public.course_sections
    FOR SELECT
    TO anon, authenticated
    USING (
        EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.status = 'published')
    );

CREATE POLICY "teacher can manage sections for own courses"
    ON public.course_sections
    FOR ALL
    TO authenticated
    USING (
        EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.teacher_id = auth.uid())
    )
    WITH CHECK (
        EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.teacher_id = auth.uid())
    );

CREATE POLICY "admin full access sections"
    ON public.course_sections
    FOR ALL
    TO authenticated
    USING (EXISTS (
        SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin' AND ur.is_active = true
    ))
    WITH CHECK (EXISTS (
        SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin' AND ur.is_active = true
    ));

-- ============================================
-- 6. RLS POLICIES FOR LESSONS
-- ============================================
CREATE POLICY "public can read preview lessons in published courses"
    ON public.lessons
    FOR SELECT
    TO anon, authenticated
    USING (
        EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.status = 'published')
        AND is_free_preview = true
    );

CREATE POLICY "enrolled students can read lessons in published courses"
    ON public.lessons
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.status = 'published')
        AND public.is_enrolled(course_id, auth.uid())
    );

CREATE POLICY "teacher can manage lessons for own courses"
    ON public.lessons
    FOR ALL
    TO authenticated
    USING (
        EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.teacher_id = auth.uid())
    )
    WITH CHECK (
        EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.teacher_id = auth.uid())
    );

CREATE POLICY "admin full access lessons"
    ON public.lessons
    FOR ALL
    TO authenticated
    USING (EXISTS (
        SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin' AND ur.is_active = true
    ))
    WITH CHECK (EXISTS (
        SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin' AND ur.is_active = true
    ));

-- ============================================
-- 7. RLS POLICIES FOR ENROLLMENTS (Table created in step 4)
-- ============================================
CREATE POLICY "student can read own enrollments"
    ON public.enrollments
    FOR SELECT
    TO authenticated
    USING (student_id = auth.uid());

CREATE POLICY "student can insert own enrollments"
    ON public.enrollments
    FOR INSERT
    TO authenticated
    WITH CHECK (
        student_id = auth.uid()
        AND EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.status = 'published')
    );

CREATE POLICY "admin full access enrollments"
    ON public.enrollments
    FOR ALL
    TO authenticated
    USING (EXISTS (
        SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin' AND ur.is_active = true
    ))
    WITH CHECK (EXISTS (
        SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin' AND ur.is_active = true
    ));

-- ============================================
-- 8. LESSON PROGRESS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS public.lesson_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    watched_seconds INTEGER NOT NULL DEFAULT 0,
    completed BOOLEAN NOT NULL DEFAULT false,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (lesson_id, student_id)
);

CREATE INDEX IF NOT EXISTS lesson_progress_student_idx ON public.lesson_progress(student_id);
CREATE INDEX IF NOT EXISTS lesson_progress_lesson_idx ON public.lesson_progress(lesson_id);

ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;

-- RLS Policies for lesson_progress
CREATE POLICY "student can read own progress"
    ON public.lesson_progress
    FOR SELECT
    TO authenticated
    USING (student_id = auth.uid());

CREATE POLICY "student can upsert own progress if enrolled"
    ON public.lesson_progress
    FOR INSERT
    TO authenticated
    WITH CHECK (
        student_id = auth.uid()
        AND public.is_enrolled(course_id, auth.uid())
    );

CREATE POLICY "student can update own progress if enrolled"
    ON public.lesson_progress
    FOR UPDATE
    TO authenticated
    USING (
        student_id = auth.uid()
        AND public.is_enrolled(course_id, auth.uid())
    )
    WITH CHECK (
        student_id = auth.uid()
        AND public.is_enrolled(course_id, auth.uid())
    );

CREATE POLICY "admin read progress"
    ON public.lesson_progress
    FOR SELECT
    TO authenticated
    USING (EXISTS (
        SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin' AND ur.is_active = true
    ));

-- ============================================
-- 9. TRIGGERS FOR updated_at
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_courses_updated_at ON public.courses;
CREATE TRIGGER update_courses_updated_at
    BEFORE UPDATE ON public.courses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_lesson_progress_updated_at ON public.lesson_progress;
CREATE TRIGGER update_lesson_progress_updated_at
    BEFORE UPDATE ON public.lesson_progress
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
