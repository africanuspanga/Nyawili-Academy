import { redirect } from "next/navigation";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { hasRole } from "@/lib/roles";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/admin");
  }

  const isAdmin = await hasRole(user.id, "admin");

  if (!isAdmin) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Admin Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/admin" className="text-lg font-semibold text-neutral-900">
                Admin Panel
              </Link>
              <div className="hidden sm:flex items-center gap-6">
                <Link
                  href="/admin/users"
                  className="text-sm text-neutral-600 hover:text-neutral-900"
                >
                  Users
                </Link>
                <Link
                  href="/admin/courses"
                  className="text-sm text-neutral-600 hover:text-neutral-900"
                >
                  Courses
                </Link>
                <Link
                  href="/admin/enrollments"
                  className="text-sm text-neutral-600 hover:text-neutral-900"
                >
                  Enrollments
                </Link>
                <Link
                  href="/admin/analytics"
                  className="text-sm text-neutral-600 hover:text-neutral-900"
                >
                  Analytics
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="text-sm text-neutral-600 hover:text-neutral-900"
              >
                Back to Site
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>
    </div>
  );
}
