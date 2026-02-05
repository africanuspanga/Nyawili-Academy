'use server'

import { createServerSupabaseClient } from '@/lib/supabase-server'
import { z } from 'zod'

const academyInterestSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(8, 'Phone number is required'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  experienceLevel: z.enum(['beginner', 'intermediate', 'pro']).optional(),
  goals: z.string().optional().or(z.literal('')),
  preferredStart: z.string().optional().or(z.literal('')),
})

export async function submitAcademyInterest(formData: FormData) {
  const data = {
    fullName: formData.get('fullName') as string,
    phone: formData.get('phone') as string,
    email: formData.get('email') as string,
    experienceLevel: formData.get('experienceLevel') as string,
    goals: formData.get('goals') as string,
    preferredStart: formData.get('preferredStart') as string,
  }

  const result = academyInterestSchema.safeParse(data)
  
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message }
  }

  try {
    const supabase = await createServerSupabaseClient()
    
    const { error } = await supabase.from('academy_interest').insert({
      full_name: data.fullName,
      phone: data.phone,
      email: data.email || null,
      experience_level: data.experienceLevel || null,
      goals: data.goals || null,
      preferred_start: data.preferredStart || null,
    })

    if (error) {
      console.error('Error submitting academy interest:', error)
      return { success: false, error: 'Failed to submit form. Please try again.' }
    }

    return { success: true }
  } catch (err) {
    console.error('Unexpected error:', err)
    return { success: false, error: 'An unexpected error occurred.' }
  }
}
