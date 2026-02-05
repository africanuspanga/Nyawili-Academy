'use client';

import { useState } from 'react';
import { createBrowserSupabaseClient } from '@/lib/supabase';
import type { CourseSection } from '@/lib/database.types';

interface SectionListProps {
  courseId: string;
  sections: CourseSection[];
}

export function SectionList({ courseId, sections: initialSections }: SectionListProps) {
  const [sections, setSections] = useState(initialSections);
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [loading, setLoading] = useState(false);

  async function addSection(e: React.FormEvent) {
    e.preventDefault();
    if (!newSectionTitle.trim()) return;

    setLoading(true);
    const supabase = createBrowserSupabaseClient();

    const { data, error } = await supabase
      .from('course_sections')
      .insert({
        course_id: courseId,
        title: newSectionTitle,
        position: sections.length,
      })
      .select()
      .single();

    if (data) {
      setSections([...sections, data]);
      setNewSectionTitle('');
    }

    setLoading(false);
  }

  return (
    <div className="space-y-4">
      <form onSubmit={addSection} className="flex gap-2">
        <input
          type="text"
          value={newSectionTitle}
          onChange={(e) => setNewSectionTitle(e.target.value)}
          placeholder="New section title..."
          className="flex-1 rounded-xl border border-neutral-300 px-4 py-2 focus:border-neutral-900 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95 disabled:opacity-50"
        >
          Add Section
        </button>
      </form>

      <div className="space-y-2">
        {sections.map((section, index) => (
          <div
            key={section.id}
            className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-4"
          >
            <div className="flex items-center gap-3">
              <span className="text-sm text-neutral-500">{index + 1}.</span>
              <span className="font-medium">{section.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
