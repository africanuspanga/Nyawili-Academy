import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Course } from "@/lib/database.types";

async function getTeacherCourses(): Promise<Course[]> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return [];

  const { data } = await supabase
    .from("courses")
    .select("*")
    .eq("teacher_id", user.id)
    .order("created_at", { ascending: false });

  return data || [];
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    draft: "bg-neutral-100 text-neutral-700",
    published: "bg-green-100 text-green-700",
    archived: "bg-red-100 text-red-700",
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${styles[status as keyof typeof styles] || styles.draft}`}>
      {status}
    </span>
  );
}

export default async function TeachCoursesPage() {
  const courses = await getTeacherCourses();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">My Courses</h1>
        <Link
          href="/teach/courses/new"
          className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-5 py-2.5 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
        >
          + New Course
        </Link>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-20 rounded-3xl border border-neutral-200 bg-white">
          <h3 className="text-xl font-semibold mb-2">No courses yet</h3>
          <p className="text-neutral-600 mb-6">Create your first course to get started</p>
          <Link
            href="/teach/courses/new"
            className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:opacity-95 transition"
          >
            Create Course
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition"
            >
              {course.thumbnail_url ? (
                <img
                  src={course.thumbnail_url}
                  alt={course.title}
                  className="w-full h-40 rounded-2xl object-cover ring-1 ring-neutral-200 mb-4"
                />
              ) : (
                <div className="w-full h-40 rounded-2xl bg-[var(--brand-yellow)] ring-1 ring-black/10 mb-4" />
              )}

              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold line-clamp-1">{course.title}</h3>
                <StatusBadge status={course.status} />
              </div>

              <p className="text-sm text-neutral-600 line-clamp-2 mb-4">
                {course.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-500">
                  {new Date(course.created_at).toLocaleDateString()}
                </span>
                <Link
                  href={`/teach/courses/${course.id}/edit`}
                  className="text-sm font-medium text-neutral-900 hover:text-neutral-700"
                >
                  Manage →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
