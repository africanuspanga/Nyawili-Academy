import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Course } from "@/lib/database.types";

async function getTeacherCourses(): Promise<Course[]> {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .eq("teacher_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching courses:", error);
    return [];
  }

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

export default async function TeachPage() {
  const courses = await getTeacherCourses();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold">Teacher Dashboard</h1>
          <p className="text-neutral-600 mt-1">Manage your courses and content</p>
        </div>
        <Link
          href="/teach/courses/new"
          className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-5 py-2.5 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
        >
          + New Course
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="text-3xl font-bold">{courses.length}</div>
          <div className="text-sm text-neutral-600">Total Courses</div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="text-3xl font-bold">
            {courses.filter((c) => c.status === "published").length}
          </div>
          <div className="text-sm text-neutral-600">Published</div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="text-3xl font-bold">
            {courses.filter((c) => c.status === "draft").length}
          </div>
          <div className="text-sm text-neutral-600">Drafts</div>
        </div>
      </div>

      {/* Recent Courses */}
      <div className="rounded-3xl border border-neutral-200 bg-white p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Courses</h2>
        {courses.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-neutral-600">No courses yet</p>
            <Link
              href="/teach/courses/new"
              className="mt-4 inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 transition"
            >
              Create your first course
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-neutral-200">
            {courses.slice(0, 5).map((course) => (
              <div key={course.id} className="py-4 flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{course.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <StatusBadge status={course.status} />
                    <span className="text-sm text-neutral-500">
                      {new Date(course.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/teach/courses/${course.id}/edit`}
                  className="text-sm font-medium text-neutral-900 hover:text-neutral-700"
                >
                  Edit →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
