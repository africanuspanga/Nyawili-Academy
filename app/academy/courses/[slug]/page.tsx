import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Course, CourseSection, Lesson } from "@/lib/database.types";
import { EnrollButton } from "./enroll-button";

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function getCourseWithContent(slug: string): Promise<{
  course: Course;
  sections: CourseSection[];
  lessons: Lesson[];
  isEnrolled: boolean;
} | null> {
  const supabase = await createServerSupabaseClient();

  // Get course
  const { data: course } = await supabase
    .from("courses")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!course) return null;

  // Get sections
  const { data: sections } = await supabase
    .from("course_sections")
    .select("*")
    .eq("course_id", course.id)
    .order("position", { ascending: true });

  // Get lessons
  const { data: lessons } = await supabase
    .from("lessons")
    .select("*")
    .eq("course_id", course.id)
    .order("position", { ascending: true });

  // Check enrollment
  const { data: { user } } = await supabase.auth.getUser();
  let isEnrolled = false;

  if (user) {
    const { data: enrollment } = await supabase
      .from("enrollments")
      .select("id")
      .eq("course_id", course.id)
      .eq("student_id", user.id)
      .single();
    isEnrolled = !!enrollment;
  }

  return {
    course,
    sections: sections || [],
    lessons: lessons || [],
    isEnrolled,
  };
}

export async function generateMetadata({ params }: CourseDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCourseWithContent(slug);
  if (!data) return { title: "Course Not Found" };
  return {
    title: `${data.course.title}  -  Nyawili Tips Academy`,
    description: data.course.description,
  };
}

function LessonItem({
  lesson,
  isEnrolled,
  courseSlug,
}: {
  lesson: Lesson;
  isEnrolled: boolean;
  courseSlug: string;
}) {
  const canAccess = isEnrolled || lesson.is_free_preview;

  return (
    <div className="flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-neutral-50 transition">
      <div className="flex-shrink-0">
        {lesson.is_free_preview ? (
          <span className="inline-flex items-center rounded-full bg-[var(--brand-yellow)]/20 px-2 py-1 text-xs text-neutral-800">
            Preview
          </span>
        ) : canAccess ? (
          <span className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-green-600" />
          </span>
        ) : (
          <span className="h-5 w-5 rounded-full bg-neutral-200 flex items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-neutral-400" />
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm truncate ${canAccess ? "text-neutral-900" : "text-neutral-500"}`}>
          {lesson.title}
        </p>
        {lesson.duration_seconds && (
          <p className="text-xs text-neutral-500">
            {Math.floor(lesson.duration_seconds / 60)}:{String(lesson.duration_seconds % 60).padStart(2, "0")}
          </p>
        )}
      </div>
      {canAccess && (
        <Link
          href={`/learn/courses/${courseSlug}/lessons/${lesson.id}`}
          className="text-sm font-medium text-neutral-900 hover:text-neutral-700"
        >
          {isEnrolled ? "Start" : "Preview"}
        </Link>
      )}
    </div>
  );
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const data = await getCourseWithContent(slug);

  if (!data) {
    notFound();
  }

  const { course, sections, lessons, isEnrolled } = data;

  // Group lessons by section
  const lessonsBySection = new Map<string | null, Lesson[]>();
  lessons.forEach((lesson) => {
    const sectionId = lesson.section_id;
    if (!lessonsBySection.has(sectionId)) {
      lessonsBySection.set(sectionId, []);
    }
    lessonsBySection.get(sectionId)!.push(lesson);
  });

  const freePreviewLessons = lessons.filter((l) => l.is_free_preview);

  return (
    <div className="bg-white min-h-screen">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200 bg-neutral-50">
        <div className="absolute inset-0">
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--brand-yellow)] blur-3xl opacity-70" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                {course.level && (
                  <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                    {course.level}
                  </span>
                )}
                {course.language && (
                  <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
                    {course.language}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{course.title}</h1>
              <p className="mt-4 text-lg text-neutral-600">{course.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {isEnrolled ? (
                  <Link
                    href={`/learn/courses/${course.slug}`}
                    className="inline-flex items-center justify-center rounded-2xl bg-[var(--brand-yellow)] px-6 py-3 text-sm font-semibold text-black ring-1 ring-black/10 hover:brightness-95 transition"
                  >
                    Continue Learning
                  </Link>
                ) : (
                  <EnrollButton courseId={course.id} />
                )}
                <Link
                  href="https://wa.me/255749408094"
                  target="_blank"
                  className="inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold text-neutral-900 ring-1 ring-neutral-300 hover:bg-white transition"
                >
                  Questions? WhatsApp
                </Link>
              </div>
            </div>

            {/* COURSE CARD */}
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm h-fit">
              {course.thumbnail_url ? (
                <img
                  src={course.thumbnail_url}
                  alt={course.title}
                  className="w-full h-40 rounded-2xl object-cover ring-1 ring-neutral-200 mb-4"
                />
              ) : (
                <div className="w-full h-40 rounded-2xl bg-[var(--brand-yellow)] ring-1 ring-black/10 mb-4" />
              )}

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-600">Price</span>
                  <span className="font-semibold">
                    {course.price_tsh ? `${course.price_tsh.toLocaleString()} TSH` : "Free"}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-600">Lessons</span>
                  <span className="font-semibold">{lessons.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-600">Free Previews</span>
                  <span className="font-semibold">{freePreviewLessons.length}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-neutral-200">
                <p className="text-sm font-semibold mb-2">What you will learn</p>
                <ul className="space-y-2 text-sm text-neutral-600">
                  <li className="flex gap-2">
                    <span className="text-[var(--brand-yellow)]">✓</span>
                    Professional skincare techniques
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[var(--brand-yellow)]">✓</span>
                    Product ingredient knowledge
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[var(--brand-yellow)]">✓</span>
                    Client consultation skills
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COURSE CONTENT */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Course Content</h2>

        {sections.length === 0 ? (
          // No sections - show lessons flat
          <div className="rounded-2xl border border-neutral-200 bg-white">
            {lessons.map((lesson) => (
              <LessonItem
                key={lesson.id}
                lesson={lesson}
                isEnrolled={isEnrolled}
                courseSlug={course.slug}
              />
            ))}
          </div>
        ) : (
          // Show lessons grouped by section
          <div className="space-y-6">
            {sections.map((section) => (
              <div key={section.id} className="rounded-2xl border border-neutral-200 bg-white overflow-hidden">
                <div className="px-4 py-3 bg-neutral-50 border-b border-neutral-200">
                  <h3 className="font-semibold">{section.title}</h3>
                </div>
                <div>
                  {(lessonsBySection.get(section.id) || []).map((lesson) => (
                    <LessonItem
                      key={lesson.id}
                      lesson={lesson}
                      isEnrolled={isEnrolled}
                      courseSlug={course.slug}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
