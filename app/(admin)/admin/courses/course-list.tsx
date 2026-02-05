'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { setCourseStatus } from "../../actions";

interface Course {
  id: string;
  title: string;
  slug: string;
  status: 'draft' | 'published' | 'archived';
  teacher_name: string | null;
  lesson_count: number;
  enrollment_count: number;
  created_at: string;
}

interface CourseListProps {
  initialCourses: Course[];
}

export function CourseList({ initialCourses }: CourseListProps) {
  const [courses, setCourses] = useState(initialCourses);
  const [filter, setFilter] = useState<'all' | 'draft' | 'published' | 'archived'>('all');
  const [isPending, startTransition] = useTransition();

  const filteredCourses =
    filter === 'all' ? courses : courses.filter((c) => c.status === filter);

  async function updateStatus(courseId: string, status: 'draft' | 'published' | 'archived') {
    startTransition(async () => {
      try {
        await setCourseStatus({ courseId, status });
        
        setCourses((prev) =>
          prev.map((c) => (c.id === courseId ? { ...c, status } : c))
        );
      } catch (error) {
        console.error('Failed to update status:', error);
        alert('Failed to update course status. Please try again.');
      }
    });
  }

  function getStatusBadge(status: string) {
    const styles = {
      draft: 'bg-neutral-100 text-neutral-700',
      published: 'bg-green-100 text-green-700',
      archived: 'bg-red-100 text-red-700',
    };
    return (
      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {status}
      </span>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex gap-2">
        {(['all', 'draft', 'published', 'archived'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              filter === f
                ? 'bg-neutral-900 text-white'
                : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-50'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-3xl border border-neutral-200 bg-white overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Course</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Teacher</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Status</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Stats</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filteredCourses.map((course) => (
              <tr key={course.id} className="hover:bg-neutral-50">
                <td className="px-6 py-4">
                  <div>
                    <Link
                      href={`/admin/courses/${course.id}`}
                      className="font-medium hover:text-neutral-700"
                    >
                      {course.title}
                    </Link>
                    <p className="text-sm text-neutral-500">/{course.slug}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-neutral-600">
                  {course.teacher_name || 'Unknown'}
                </td>
                <td className="px-6 py-4">{getStatusBadge(course.status)}</td>
                <td className="px-6 py-4 text-sm text-neutral-600">
                  {course.lesson_count} lessons • {course.enrollment_count} enrolled
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Link
                      href={`/admin/courses/${course.id}`}
                      className="text-sm text-neutral-600 hover:text-neutral-900"
                    >
                      View
                    </Link>
                    {course.status !== 'published' && (
                      <button
                        onClick={() => updateStatus(course.id, 'published')}
                        disabled={isPending}
                        className="text-sm text-green-600 hover:text-green-700 disabled:opacity-50"
                      >
                        Publish
                      </button>
                    )}
                    {course.status === 'published' && (
                      <button
                        onClick={() => updateStatus(course.id, 'draft')}
                        disabled={isPending}
                        className="text-sm text-neutral-600 hover:text-neutral-900 disabled:opacity-50"
                      >
                        Unpublish
                      </button>
                    )}
                    {course.status !== 'archived' && (
                      <button
                        onClick={() => updateStatus(course.id, 'archived')}
                        disabled={isPending}
                        className="text-sm text-red-600 hover:text-red-700 disabled:opacity-50"
                      >
                        Archive
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredCourses.length === 0 && (
          <div className="text-center py-12 text-neutral-500">
            No courses found
          </div>
        )}
      </div>
    </div>
  );
}
