'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase';

export function CourseForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const supabase = createBrowserSupabaseClient();

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError('Not authenticated');
      setLoading(false);
      return;
    }

    const slug = (formData.get('slug') as string).toLowerCase().replace(/\s+/g, '-');

    const { data, error: insertError } = await supabase
      .from('courses')
      .insert({
        teacher_id: user.id,
        title: formData.get('title') as string,
        slug,
        description: formData.get('description') as string,
        level: formData.get('level') as string,
        language: formData.get('language') as string,
        price_tsh: parseInt(formData.get('price_tsh') as string) || null,
        status: 'draft',
      })
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    router.push(`/teach/courses/${data.id}/edit`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-2">Course Title</label>
        <input
          name="title"
          type="text"
          required
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
          placeholder="e.g., Introduction to Skincare"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Slug (URL-friendly)</label>
        <input
          name="slug"
          type="text"
          required
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
          placeholder="e.g., intro-skincare"
        />
        <p className="text-xs text-neutral-500 mt-1">This will be the URL: /academy/courses/your-slug</p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Description</label>
        <textarea
          name="description"
          required
          rows={4}
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
          placeholder="Describe what students will learn..."
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium mb-2">Level</label>
          <select
            name="level"
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
          >
            <option value="">Select level</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Language</label>
          <select
            name="language"
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
          >
            <option value="">Select language</option>
            <option value="English">English</option>
            <option value="Swahili">Swahili</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Price (TSH) - leave empty for free</label>
        <input
          name="price_tsh"
          type="number"
          min="0"
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
          placeholder="e.g., 50000"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Course'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-neutral-50 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
