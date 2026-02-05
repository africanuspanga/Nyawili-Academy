'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { enrollCourse } from './actions';

export function EnrollButton({ courseId }: { courseId: string }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  async function handleEnroll() {
    setLoading(true);
    setMessage(null);

    const result = await enrollCourse(courseId);

    if (result.success) {
      setMessage(result.message ?? null);
      router.push('/learn');
    } else {
      setMessage(result.error ?? 'Failed to enroll');
    }

    setLoading(false);
  }

  return (
    <div>
      <button
        onClick={handleEnroll}
        disabled={loading}
        className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition disabled:opacity-50"
      >
        {loading ? 'Enrolling...' : 'Enroll Now'}
      </button>
      {message && (
        <p className={`mt-2 text-sm ${message.includes('Successfully') ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}
    </div>
  );
}
