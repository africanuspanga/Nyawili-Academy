import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { LessonForm } from "../lesson-form";

interface NewLessonPageProps {
  params: Promise<{ slug: string }>;
}

async function getCourse(courseId: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("courses")
    .select("id, title, teacher_id")
    .eq("id", courseId)
    .single();
  return data;
}

async function getSections(courseId: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("course_sections")
    .select("id, title")
    .eq("course_id", courseId)
    .order("position", { ascending: true });
  return data || [];
}

export default async function NewLessonPage({ params }: NewLessonPageProps) {
  const { slug } = await params;
  const course = await getCourse(slug);

  if (!course) {
    notFound();
  }

  const sections = await getSections(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link
          href={`/teach/courses/${slug}/edit`}
          className="text-sm text-neutral-600 hover:text-neutral-900"
        >
          ← Back to Course
        </Link>
        <h1 className="text-2xl font-semibold mt-4">Add New Lesson</h1>
        <p className="text-neutral-600 mt-1">to {course.title}</p>
      </div>

      <div className="rounded-3xl border border-neutral-200 bg-white p-8">
        <LessonForm courseId={slug} sections={sections} />
      </div>
    </div>
  );
}
