-- ============================================
-- Phase 2: Lead Capture Tables
-- Nyawili Tips Academy
-- ============================================

-- ============================================
-- 1. LEADS TABLE
-- General contact form submissions
-- ============================================
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    message TEXT NOT NULL,
    source TEXT NOT NULL, -- 'contact', 'academy', 'consultation'
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "public can insert leads"
    ON public.leads
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

CREATE POLICY "admin can read leads"
    ON public.leads
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.user_roles ur
            WHERE ur.user_id = auth.uid() 
            AND ur.role = 'admin' 
            AND ur.is_active = true
        )
    );

-- ============================================
-- 2. ACADEMY_INTEREST TABLE
-- Academy enrollment/waitlist submissions
-- ============================================
CREATE TABLE IF NOT EXISTS public.academy_interest (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    experience_level TEXT, -- 'beginner', 'intermediate', 'pro'
    goals TEXT,
    preferred_start TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.academy_interest ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "public can insert academy_interest"
    ON public.academy_interest
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

CREATE POLICY "admin can read academy_interest"
    ON public.academy_interest
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.user_roles ur
            WHERE ur.user_id = auth.uid() 
            AND ur.role = 'admin' 
            AND ur.is_active = true
        )
    );
