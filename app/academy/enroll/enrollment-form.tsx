'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { submitAcademyInterest } from './actions'

export function EnrollmentForm() {
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setError(null)
    setSuccess(false)
    setLoading(true)

    const result = await submitAcademyInterest(formData)

    if (result.success) {
      setSuccess(true)
    } else {
      setError(result.error || 'Something went wrong')
    }

    setLoading(false)
  }

  if (success) {
    return (
      <Alert className="bg-green-50 border-green-200">
        <AlertDescription className="text-green-800">
          Thank you for your interest! We will contact you soon with more information.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="fullName">Full Name *</Label>
        <Input
          id="fullName"
          name="fullName"
          placeholder="Your full name"
          required
          minLength={2}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+254..."
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="experienceLevel">Experience Level</Label>
        <select
          id="experienceLevel"
          name="experienceLevel"
          className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="">Select your level</option>
          <option value="beginner">Beginner - New to skincare</option>
          <option value="intermediate">Intermediate - Some knowledge</option>
          <option value="pro">Professional - Working in the industry</option>
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="goals">Your Goals</Label>
        <textarea
          id="goals"
          name="goals"
          rows={3}
          className="w-full px-3 py-2 border rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="What do you hope to achieve?"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="preferredStart">Preferred Start Date</Label>
        <Input
          id="preferredStart"
          name="preferredStart"
          type="text"
          placeholder="e.g., Next month, January 2026"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Register Interest'}
      </Button>
    </form>
  )
}
