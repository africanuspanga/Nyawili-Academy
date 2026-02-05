import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";

async function getStats() {
  const supabase = await createServerSupabaseClient();

  const [
    { count: usersCount },
    { count: coursesCount },
    { count: enrollmentsCount },
    { count: lessonsCount },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("courses").select("*", { count: "exact", head: true }),
    supabase.from("enrollments").select("*", { count: "exact", head: true }),
    supabase.from("lessons").select("*", { count: "exact", head: true }),
  ]);

  return {
    users: usersCount || 0,
    courses: coursesCount || 0,
    enrollments: enrollmentsCount || 0,
    lessons: lessonsCount || 0,
  };
}

async function getRecentActivity() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("audit_logs")
    .select("*, profiles:actor_id(full_name)")
    .order("created_at", { ascending: false })
    .limit(10);
  return data || [];
}

export default async function AdminDashboardPage() {
  const stats = await getStats();
  const activity = await getRecentActivity();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-neutral-600 mt-1">Overview of your academy</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard title="Total Users" value={stats.users} href="/admin/users" />
        <StatCard title="Courses" value={stats.courses} href="/admin/courses" />
        <StatCard title="Enrollments" value={stats.enrollments} href="/admin/enrollments" />
        <StatCard title="Lessons" value={stats.lessons} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <QuickLinkCard
          title="Manage Users"
          description="Assign roles and view user accounts"
          href="/admin/users"
        />
        <QuickLinkCard
          title="Moderate Courses"
          description="Publish, unpublish, or archive courses"
          href="/admin/courses"
        />
        <QuickLinkCard
          title="View Analytics"
          description="Enrollment trends and completion rates"
          href="/admin/analytics"
        />
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        {activity.length === 0 ? (
          <p className="text-neutral-600 text-center py-8">No admin activity yet</p>
        ) : (
          <div className="space-y-3">
            {activity.map((item) => (
              <div key={item.id} className="rounded-2xl border border-neutral-200 p-4">
                <div className="text-sm text-neutral-600">
                  <span className="font-semibold text-neutral-900">
                    {item.profiles?.full_name || "Admin"}
                  </span>{" "}
                  {item.action.replace(/_/g, " ")}
                </div>
                <div className="text-xs text-neutral-500 mt-1">
                  {new Date(item.created_at).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, href }: { title: string; value: number; href?: string }) {
  const content = (
    <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="text-sm text-neutral-500">{title}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}

function QuickLinkCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={href} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition">
      <div className="text-lg font-semibold">{title}</div>
      <p className="mt-2 text-sm text-neutral-600">{description}</p>
    </Link>
  );
}
