import { notFound } from "next/navigation";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import { VideoUpload } from "./video-upload";

interface VideoPageProps {
  params: Promise<{ lessonId: string }>;
}

async function getLesson(lessonId: string) {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("lessons")
    .select("*, courses!inner(id, title)")
    .eq("id", lessonId)
    .single();
  return data;
}

export default async function VideoPage({ params }: VideoPageProps) {
  const { lessonId } = await params;
  const lesson = await getLesson(lessonId);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <Link
          href={`/teach/courses/${lesson.course_id}/edit`}
          className="text-sm text-neutral-600 hover:text-neutral-900"
        >
          ← Back to Course
        </Link>
        <h1 className="text-2xl font-semibold mt-4">Upload Video</h1>
        <p className="text-neutral-600 mt-1">Lesson: {lesson.title}</p>
      </div>

      <div className="max-w-2xl rounded-3xl border border-neutral-200 bg-white p-8">
        <VideoUpload lessonId={lessonId} initialStreamUid={lesson.stream_uid} />
      </div>
    </div>
  );
}
