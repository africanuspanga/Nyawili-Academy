import { createServerSupabaseClient } from "@/lib/supabase-server";

async function getAnalytics() {
  const supabase = await createServerSupabaseClient();

  const [
    { count: totalUsers },
    { count: totalCourses },
    { count: totalEnrollments },
    { count: totalLessons },
    { data: recentEnrollments },
    { data: topCourses },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("courses").select("*", { count: "exact", head: true }),
    supabase.from("enrollments").select("*", { count: "exact", head: true }),
    supabase.from("lessons").select("*", { count: "exact", head: true }),
    supabase
      .from("enrollments")
      .select("created_at")
      .gte("created_at", new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString())
      .order("created_at", { ascending: false }),
    supabase
      .from("courses")
      .select("title, enrollments:enrollments(count)")
      .eq("status", "published")
      .limit(5),
  ]);

  // Calculate completion rate estimate
  const { data: progressData } = await supabase
    .from("lesson_progress")
    .select("completed")
    .eq("completed", true);

  const completedLessons = progressData?.length || 0;

  return {
    totalUsers: totalUsers || 0,
    totalCourses: totalCourses || 0,
    totalEnrollments: totalEnrollments || 0,
    totalLessons: totalLessons || 0,
    recentEnrollments: recentEnrollments?.length || 0,
    topCourses: topCourses || [],
    completedLessons,
  };
}

export default async function AnalyticsPage() {
  const analytics = await getAnalytics();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Analytics Dashboard</h1>
        <p className="text-neutral-600 mt-1">
          Overview of academy performance and engagement
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <MetricCard
          title="Total Students"
          value={analytics.totalUsers}
          subtitle="Registered users"
        />
        <MetricCard
          title="Total Courses"
          value={analytics.totalCourses}
          subtitle="All courses"
        />
        <MetricCard
          title="Total Enrollments"
          value={analytics.totalEnrollments}
          subtitle="Course signups"
        />
        <MetricCard
          title="Lessons Completed"
          value={analytics.completedLessons}
          subtitle="Across all students"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Top Courses */}
        <div className="rounded-3xl border border-neutral-200 bg-white p-6">
          <h2 className="text-lg font-semibold mb-4">Top Courses by Enrollment</h2>
          {analytics.topCourses.length === 0 ? (
            <p className="text-neutral-600 text-center py-8">No published courses yet</p>
          ) : (
            <div className="space-y-4">
              {analytics.topCourses.map((course: { title: string; enrollments: { count: number }[] }) => (
                <div
                  key={course.title}
                  className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-0"
                >
                  <p className="font-medium">{course.title}</p>
                  <span className="text-sm text-neutral-600">
                    {course.enrollments?.[0]?.count || 0} students
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="rounded-3xl border border-neutral-200 bg-white p-6">
          <h2 className="text-lg font-semibold mb-4">Last 30 Days</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <span className="text-neutral-600">New Enrollments</span>
              <span className="font-semibold text-2xl">{analytics.recentEnrollments}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-neutral-600">Avg Enrollments / Course</span>
              <span className="font-semibold text-2xl">
                {analytics.totalCourses > 0
                  ? Math.round(analytics.totalEnrollments / analytics.totalCourses)
                  : 0}
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-neutral-600">Completion Rate (Est.)</span>
              <span className="font-semibold text-2xl">
                {analytics.totalEnrollments > 0 && analytics.totalLessons > 0
                  ? Math.round(
                      (analytics.completedLessons /
                        (analytics.totalEnrollments * analytics.totalLessons)) *
                        100
                    ) + '%'
                  : 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: number;
  subtitle: string;
}) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6">
      <p className="text-sm text-neutral-600">{title}</p>
      <p className="text-3xl font-semibold mt-2">{value.toLocaleString()}</p>
      <p className="text-xs text-neutral-500 mt-1">{subtitle}</p>
    </div>
  );
}
