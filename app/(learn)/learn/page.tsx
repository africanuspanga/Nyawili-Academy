import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Course, Enrollment } from "@/lib/database.types";

export const metadata: Metadata = {
  title: "My Learning  -  Nyawili Tips Academy",
  description: "Continue your skincare learning journey.",
};

async function getMyCourses(): Promise<(Enrollment & { course: Course })[]> {
  const supabase = await createServerSupabaseClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("enrollments")
    .select("*, course:courses(*)")
    .eq("student_id", user.id)
    .eq("status", "active")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching enrollments:", error);
    return [];
  }

  return data || [];
}

function CourseProgressCard({ enrollment }: { enrollment: Enrollment & { course: Course } }) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex flex-wrap gap-2 mb-2">
            {enrollment.course.level && (
              <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                {enrollment.course.level}
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold">{enrollment.course.title}</h3>
          <p className="mt-1 text-sm text-neutral-600 line-clamp-2">{enrollment.course.description}</p>
        </div>
        {enrollment.course.thumbnail_url ? (
          <img
            src={enrollment.course.thumbnail_url}
            alt={enrollment.course.title}
            className="h-16 w-16 rounded-xl object-cover ring-1 ring-neutral-200"
          />
        ) : (
          <div className="h-16 w-16 rounded-xl bg-[var(--brand-yellow)] ring-1 ring-black/10" />
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm text-neutral-500">
          Enrolled {new Date(enrollment.created_at).toLocaleDateString()}
        </span>
        <Link
          href={`/learn/courses/${enrollment.course.slug}`}
          className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-5 py-2.5 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
        >
          Continue
        </Link>
      </div>
    </div>
  );
}

export default async function LearnPage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/learn");
  }

  const enrollments = await getMyCourses();

  return (
    <div className="bg-white min-h-screen">
      {/* HEADER */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200 mb-4">
            <span className="h-2 w-2 rounded-full bg-[var(--brand-yellow)] ring-1 ring-black/20" />
            My Learning
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-neutral-600">Continue where you left off.</p>
        </div>
      </section>

      {/* COURSES */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        {enrollments.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-2xl font-semibold text-neutral-900">No courses yet</div>
            <p className="mt-2 text-neutral-600 mb-6">Browse our courses and start learning today.</p>
            <Link
              href="/academy/courses"
              className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
            >
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {enrollments.map((enrollment) => (
              <CourseProgressCard key={enrollment.id} enrollment={enrollment} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
