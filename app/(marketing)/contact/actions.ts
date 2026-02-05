'use server'

import { createServerSupabaseClient } from '@/lib/supabase-server'
import { z } from 'zod'

const contactSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  source: z.enum(['contact', 'academy', 'consultation']).default('contact'),
})

export async function submitContactForm(formData: FormData) {
  const data = {
    fullName: formData.get('fullName') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    message: formData.get('message') as string,
    source: formData.get('source') as 'contact' | 'academy' | 'consultation',
  }

  const result = contactSchema.safeParse(data)
  
  if (!result.success) {
    return { success: false, error: result.error.issues[0].message }
  }

  try {
    const supabase = await createServerSupabaseClient()
    
    const { error } = await supabase.from('leads').insert({
      full_name: data.fullName,
      email: data.email || null,
      phone: data.phone || null,
      message: data.message,
      source: data.source,
    })

    if (error) {
      console.error('Error submitting contact form:', error)
      return { success: false, error: 'Failed to submit form. Please try again.' }
    }

    return { success: true }
  } catch (err) {
    console.error('Unexpected error:', err)
    return { success: false, error: 'An unexpected error occurred.' }
  }
}
