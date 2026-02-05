import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export default async function TeachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/teach");
  }

  // Check teacher/admin role
  const { data: roles } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .eq("is_active", true);

  const isTeacher = roles?.some((r) => r.role === "teacher" || r.role === "admin");

  if (!isTeacher) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Teacher Header */}
      <header className="border-b border-neutral-200 bg-white sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/teach" className="text-xl font-bold">
                Teacher Portal
              </Link>
              <nav className="hidden sm:flex gap-6">
                <Link
                  href="/teach"
                  className="text-sm font-medium text-neutral-600 hover:text-neutral-900"
                >
                  Dashboard
                </Link>
                <Link
                  href="/teach/courses"
                  className="text-sm font-medium text-neutral-600 hover:text-neutral-900"
                >
                  My Courses
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/learn"
                className="text-sm text-neutral-600 hover:text-neutral-900"
              >
                Student View
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  );
}
