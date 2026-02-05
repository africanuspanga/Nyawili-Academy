'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase';

interface LessonFormProps {
  courseId: string;
  sections: { id: string; title: string }[];
}

export function LessonForm({ courseId, sections }: LessonFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const supabase = createBrowserSupabaseClient();

    const sectionId = formData.get('section_id') as string;

    const { data, error: insertError } = await supabase
      .from('lessons')
      .insert({
        course_id: courseId,
        section_id: sectionId || null,
        title: formData.get('title') as string,
        type: formData.get('type') as string,
        content: formData.get('content') as string,
        duration_seconds: parseInt(formData.get('duration_seconds') as string) || null,
        is_free_preview: formData.get('is_free_preview') === 'on',
        upload_status: 'none',
      })
      .select()
      .single();

    if (insertError) {
      setError(insertError.message);
      setLoading(false);
      return;
    }

    router.push(`/teach/lessons/${data.id}/video`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-2">Lesson Title</label>
        <input
          name="title"
          type="text"
          required
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
          placeholder="e.g., Understanding Skin Types"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Section (optional)</label>
        <select
          name="section_id"
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
        >
          <option value="">No section</option>
          {sections.map((section) => (
            <option key={section.id} value={section.id}>
              {section.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Lesson Type</label>
        <select
          name="type"
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
        >
          <option value="video">Video</option>
          <option value="text">Text</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Content / Notes</label>
        <textarea
          name="content"
          rows={4}
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
          placeholder="Lesson notes, transcript, or text content..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Duration (seconds) - for video lessons</label>
        <input
          name="duration_seconds"
          type="number"
          min="0"
          className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:border-neutral-900 focus:outline-none"
          placeholder="e.g., 600 for 10 minutes"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          name="is_free_preview"
          type="checkbox"
          id="is_free_preview"
          className="h-4 w-4 rounded border-neutral-300"
        />
        <label htmlFor="is_free_preview" className="text-sm font-medium">
          Make this lesson a free preview
        </label>
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Lesson & Add Video'}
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
