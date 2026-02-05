import { Metadata } from "next";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Course } from "@/lib/database.types";

export const metadata: Metadata = {
  title: "Courses  -  Nyawili Tips Academy",
  description: "Browse our skincare courses and start learning today.",
};

async function getPublishedCourses(): Promise<Course[]> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("courses")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching courses:", error);
    return [];
  }

  return data || [];
}

function CourseCard({ course }: { course: Course }) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex flex-wrap gap-2 mb-3">
            {course.level && (
              <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                {course.level}
              </span>
            )}
            {course.language && (
              <span className="inline-flex items-center rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                {course.language}
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold">{course.title}</h3>
          <p className="mt-2 text-sm text-neutral-600 line-clamp-2">{course.description}</p>
        </div>
        {course.thumbnail_url ? (
          <img
            src={course.thumbnail_url}
            alt={course.title}
            className="h-20 w-20 rounded-2xl object-cover ring-1 ring-neutral-200"
          />
        ) : (
          <div className="h-20 w-20 rounded-2xl bg-[var(--brand-yellow)] ring-1 ring-black/10" />
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-neutral-600">
          {course.price_tsh ? (
            <span className="font-semibold text-neutral-900">{course.price_tsh.toLocaleString()} TSH</span>
          ) : (
            <span className="text-neutral-500">Free</span>
          )}
        </div>
        <Link
          href={`/academy/courses/${course.slug}`}
          className="inline-flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition"
        >
          View Course
        </Link>
      </div>
    </div>
  );
}

export default async function CoursesPage() {
  const courses = await getPublishedCourses();

  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="absolute inset-0">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--brand-yellow)] blur-3xl opacity-70" />
          <div className="absolute -bottom-28 -left-28 h-96 w-96 rounded-full bg-neutral-200 blur-3xl opacity-60" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
              <span className="h-2 w-2 rounded-full bg-[var(--brand-yellow)] ring-1 ring-black/20" />
              Course Catalog
            </div>

            <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight">
              Learn skincare from the experts
            </h1>

            <p className="mt-4 text-base sm:text-lg text-neutral-700">
              Browse our collection of courses designed to take you from beginner to professional.
            </p>
          </div>
        </div>
      </section>

      {/* COURSES GRID */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        {courses.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-2xl font-semibold text-neutral-900">No courses yet</div>
            <p className="mt-2 text-neutral-600">Check back soon for new courses.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
