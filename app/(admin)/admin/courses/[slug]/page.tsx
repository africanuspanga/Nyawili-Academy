import { notFound } from "next/navigation";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { setCourseStatus } from "../../../actions";

interface CourseDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function getCourse(courseId: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("courses")
    .select(`
      *,
      profiles:teacher_id(full_name, email),
      sections:course_sections(*, lessons:lessons(*)),
      enrollments:enrollments(count)
    `)
    .eq("id", courseId)
    .single();
  return data;
}

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { slug } = await params;
  const course = await getCourse(slug);

  if (!course) {
    notFound();
  }

  const allLessons = course.sections?.flatMap((s: { lessons?: unknown[] }) => s.lessons || []) || [];
  const videosReady = allLessons.filter((l: { upload_status: string }) => l.upload_status === 'ready').length;

  async function handlePublish() {
    'use server';
    await setCourseStatus({ courseId: slug, status: 'published' });
  }

  async function handleUnpublish() {
    'use server';
    await setCourseStatus({ courseId: slug, status: 'draft' });
  }

  async function handleArchive() {
    'use server';
    await setCourseStatus({ courseId: slug, status: 'archived' });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link href="/admin/courses" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← Back to Courses
        </Link>
        <div className="flex items-start justify-between mt-4">
          <div>
            <h1 className="text-2xl font-semibold">{course.title}</h1>
            <p className="text-neutral-600 mt-1">/{course.slug}</p>
          </div>
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
            course.status === 'published' 
              ? 'bg-green-100 text-green-700' 
              : course.status === 'archived'
              ? 'bg-red-100 text-red-700'
              : 'bg-neutral-100 text-neutral-700'
          }`}>
            {course.status}
          </span>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Info */}
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-semibold mb-4">Course Details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-neutral-500">Teacher</p>
                <p className="font-medium">{course.profiles?.full_name}</p>
                <p className="text-sm text-neutral-500">{course.profiles?.email}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-500">Level</p>
                <p className="font-medium">{course.level || 'Not set'}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-500">Language</p>
                <p className="font-medium">{course.language || 'Not set'}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-500">Price</p>
                <p className="font-medium">
                  {course.price_tsh ? `${course.price_tsh} TSH` : 'Free'}
                </p>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-neutral-500">Description</p>
              <p className="mt-1">{course.description}</p>
            </div>
          </div>

          {/* Sections & Lessons */}
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-semibold mb-4">Content</h2>
            {course.sections?.length === 0 ? (
              <p className="text-neutral-600">No sections created yet</p>
            ) : (
              <div className="space-y-4">
                {course.sections?.map((section: { id: string; title: string; lessons?: { id: string; title: string; type: string; upload_status: string; stream_uid: string | null }[] }) => (
                  <div key={section.id} className="border border-neutral-200 rounded-xl p-4">
                    <h3 className="font-medium mb-2">{section.title}</h3>
                    {section.lessons?.length === 0 ? (
                      <p className="text-sm text-neutral-500">No lessons</p>
                    ) : (
                      <ul className="space-y-2">
                        {section.lessons?.map((lesson) => (
                          <li key={lesson.id} className="flex items-center justify-between text-sm">
                            <span>{lesson.title}</span>
                            <span className="text-neutral-500">
                              {lesson.type} • {lesson.upload_status}
                              {lesson.stream_uid && ' ✓'}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="font-semibold mb-4">Stats</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-600">Sections</span>
                <span className="font-medium">{course.sections?.length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Lessons</span>
                <span className="font-medium">{allLessons.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Videos Ready</span>
                <span className="font-medium">{videosReady} / {allLessons.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Enrollments</span>
                <span className="font-medium">{course.enrollments?.[0]?.count || 0}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="font-semibold mb-4">Actions</h3>
            <div className="space-y-3">
              {course.status !== 'published' && (
                <form action={handlePublish}>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-green-100 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-200"
                  >
                    Publish Course
                  </button>
                </form>
              )}
              {course.status === 'published' && (
                <form action={handleUnpublish}>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-200"
                  >
                    Unpublish (Draft)
                  </button>
                </form>
              )}
              {course.status !== 'archived' && (
                <form action={handleArchive}>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-red-100 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                  >
                    Archive Course
                  </button>
                </form>
              )}
              <Link
                href={`/academy/courses/${course.slug}`}
                target="_blank"
                className="block w-full text-center rounded-xl border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50"
              >
                Preview Public Page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
