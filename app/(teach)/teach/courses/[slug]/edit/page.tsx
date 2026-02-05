import { notFound } from "next/navigation";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { SectionList } from "../sections/section-list";

interface CourseEditPageProps {
  params: Promise<{ slug: string }>;
}

async function getCourse(courseId: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("courses")
    .select("*")
    .eq("id", courseId)
    .single();
  return data;
}

async function getSections(courseId: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("course_sections")
    .select("*")
    .eq("course_id", courseId)
    .order("position", { ascending: true });
  return data || [];
}

async function getLessons(courseId: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("lessons")
    .select("*")
    .eq("course_id", courseId)
    .order("position", { ascending: true });
  return data || [];
}

export default async function CourseEditPage({ params }: CourseEditPageProps) {
  const { slug } = await params;
  const course = await getCourse(slug);

  if (!course) {
    notFound();
  }

  const sections = await getSections(slug);
  const lessons = await getLessons(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/teach/courses" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← Back to Courses
        </Link>
        <div className="flex items-start justify-between mt-4">
          <div>
            <h1 className="text-2xl font-semibold">{course.title}</h1>
            <p className="text-neutral-600 mt-1">Manage course content and settings</p>
          </div>
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
            course.status === 'published' 
              ? 'bg-green-100 text-green-700' 
              : 'bg-neutral-100 text-neutral-700'
          }`}>
            {course.status}
          </span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Sections */}
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-semibold mb-4">Course Sections</h2>
            <SectionList courseId={slug} sections={sections} />
          </div>

          {/* Lessons */}
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Lessons ({lessons.length})</h2>
              <Link
                href={`/teach/courses/${slug}/lessons/new`}
                className="inline-flex items-center justify-center rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:opacity-95"
              >
                + Add Lesson
              </Link>
            </div>

            {lessons.length === 0 ? (
              <p className="text-neutral-600 text-center py-8">No lessons yet. Add your first lesson above.</p>
            ) : (
              <div className="space-y-2">
                {lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between rounded-xl border border-neutral-200 p-4 hover:bg-neutral-50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-neutral-500">{index + 1}.</span>
                      <div>
                        <p className="font-medium">{lesson.title}</p>
                        <p className="text-xs text-neutral-500">
                          {lesson.type} • {lesson.upload_status}
                          {lesson.is_free_preview && ' • Preview'}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        href={`/teach/lessons/${lesson.id}/video`}
                        className="text-sm text-neutral-600 hover:text-neutral-900"
                      >
                        {lesson.stream_uid ? 'Video ✓' : 'Add Video'}
                      </Link>
                      <Link
                        href={`/teach/lessons/${lesson.id}/edit`}
                        className="text-sm font-medium text-neutral-900 hover:text-neutral-700"
                      >
                        Edit
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="font-semibold mb-4">Course Settings</h3>
            <div className="space-y-3">
              <Link
                href={`/academy/courses/${course.slug}`}
                target="_blank"
                className="block w-full text-center rounded-xl border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50"
              >
                Preview Course
              </Link>
              {course.status === 'draft' && (
                <button className="block w-full rounded-xl bg-[var(--brand-yellow)] px-4 py-2 text-sm font-medium text-black ring-1 ring-black/10 hover:brightness-95">
                  Submit for Review
                </button>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="font-semibold mb-2">Quick Stats</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-600">Sections</span>
                <span className="font-medium">{sections.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Lessons</span>
                <span className="font-medium">{lessons.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Videos Ready</span>
                <span className="font-medium">
                  {lessons.filter(l => l.upload_status === 'ready').length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
