import { createServerSupabaseClient } from "@/lib/supabase-server";

async function getEnrollments(courseId?: string) {
  const supabase = await createServerSupabaseClient();
  
  let query = supabase
    .from("enrollments")
    .select(`
      *,
      profiles:student_id(full_name, email),
      courses:course_id(title, slug)
    `)
    .order("created_at", { ascending: false });

  if (courseId) {
    query = query.eq("course_id", courseId);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching enrollments:", error);
    return [];
  }

  return data || [];
}

async function getCourses() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("courses")
    .select("id, title")
    .order("title");
  return data || [];
}

interface EnrollmentsPageProps {
  searchParams: Promise<{ course?: string }>;
}

export default async function EnrollmentsPage({ searchParams }: EnrollmentsPageProps) {
  const { course: courseFilter } = await searchParams;
  const [enrollments, courses] = await Promise.all([
    getEnrollments(courseFilter),
    getCourses(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Enrollments</h1>
        <p className="text-neutral-600 mt-1">
          View and manage student enrollments
        </p>
      </div>

      {/* Filter */}
      <div className="mb-6">
        <form className="flex gap-4 items-center">
          <select
            name="course"
            className="rounded-xl border border-neutral-300 px-4 py-2 focus:border-neutral-900 focus:outline-none"
            defaultValue={courseFilter || ""}
          >
            <option value="">All Courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95"
          >
            Filter
          </button>
          {courseFilter && (
            <a
              href="/admin/enrollments"
              className="text-sm text-neutral-600 hover:text-neutral-900"
            >
              Clear filter
            </a>
          )}
        </form>
      </div>

      {/* Table */}
      <div className="rounded-3xl border border-neutral-200 bg-white overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Student</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Course</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Status</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Enrolled</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {enrollments.map((enrollment) => (
              <tr key={enrollment.id} className="hover:bg-neutral-50">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium">{enrollment.profiles?.full_name || 'Unknown'}</p>
                    <p className="text-sm text-neutral-500">{enrollment.profiles?.email}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="font-medium">{enrollment.courses?.title}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    enrollment.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : enrollment.status === 'completed'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-neutral-100 text-neutral-700'
                  }`}>
                    {enrollment.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-neutral-600">
                  {new Date(enrollment.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {enrollments.length === 0 && (
          <div className="text-center py-12 text-neutral-500">
            No enrollments found
          </div>
        )}
      </div>
    </div>
  );
}
