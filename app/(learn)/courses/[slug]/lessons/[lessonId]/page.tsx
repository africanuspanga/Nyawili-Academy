import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Course, CourseSection, Lesson, LessonProgress } from "@/lib/database.types";
import { VideoPlayer } from "./video-player";

interface LessonPageProps {
  params: Promise<{ slug: string; lessonId: string }>;
}

async function getLessonData(
  slug: string,
  lessonId: string
): Promise<{
  course: Course;
  sections: CourseSection[];
  lessons: Lesson[];
  currentLesson: Lesson;
  progress: LessonProgress | null;
} | null> {
  const supabase = await createServerSupabaseClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  // Get course
  const { data: course } = await supabase
    .from("courses")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!course) return null;

  // Check enrollment
  const { data: enrollment } = await supabase
    .from("enrollments")
    .select("id")
    .eq("course_id", course.id)
    .eq("student_id", user.id)
    .eq("status", "active")
    .single();

  if (!enrollment) return null;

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

  // Get current lesson
  const { data: currentLesson } = await supabase
    .from("lessons")
    .select("*")
    .eq("id", lessonId)
    .eq("course_id", course.id)
    .single();

  if (!currentLesson) return null;

  // Get progress
  const { data: progress } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("lesson_id", lessonId)
    .eq("student_id", user.id)
    .single();

  return {
    course,
    sections: sections || [],
    lessons: lessons || [],
    currentLesson,
    progress,
  };
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { slug, lessonId } = await params;
  const data = await getLessonData(slug, lessonId);
  if (!data) return { title: "Lesson Not Found" };
  return {
    title: `${data.currentLesson.title}  -  ${data.course.title}`,
  };
}

function LessonSidebar({
  course,
  sections,
  lessons,
  currentLessonId,
}: {
  course: Course;
  sections: CourseSection[];
  lessons: Lesson[];
  currentLessonId: string;
}) {
  const lessonsBySection = new Map<string | null, Lesson[]>();
  lessons.forEach((lesson) => {
    const sectionId = lesson.section_id;
    if (!lessonsBySection.has(sectionId)) {
      lessonsBySection.set(sectionId, []);
    }
    lessonsBySection.get(sectionId)!.push(lesson);
  });

  const renderLessonList = (sectionLessons: Lesson[]) =>
    sectionLessons.map((lesson) => {
      const isActive = lesson.id === currentLessonId;
      return (
        <Link
          key={lesson.id}
          href={`/learn/courses/${course.slug}/lessons/${lesson.id}`}
          className={`block py-2 px-3 text-sm rounded-lg transition ${
            isActive
              ? "bg-[var(--brand-yellow)]/20 text-neutral-900 font-medium"
              : "text-neutral-600 hover:bg-neutral-100"
          }`}
        >
          <div className="flex items-center gap-2">
            {lesson.is_free_preview ? (
              <span className="h-2 w-2 rounded-full bg-green-500" />
            ) : (
              <span className="h-2 w-2 rounded-full bg-neutral-300" />
            )}
            <span className="truncate">{lesson.title}</span>
          </div>
        </Link>
      );
    });

  return (
    <div className="w-full lg:w-80 border-r border-neutral-200 bg-white h-full overflow-y-auto">
      <div className="p-4 border-b border-neutral-200">
        <Link href="/learn" className="text-sm text-neutral-600 hover:text-neutral-900">
          ← Back to My Learning
        </Link>
        <h2 className="mt-2 font-semibold truncate">{course.title}</h2>
      </div>

      <div className="p-4">
        {sections.length === 0 ? (
          <div className="space-y-1">
            {renderLessonList(lessons)}
          </div>
        ) : (
          <div className="space-y-4">
            {sections.map((section) => (
              <div key={section.id}>
                <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2 px-3">
                  {section.title}
                </h3>
                <div className="space-y-1">
                  {renderLessonList(lessonsBySection.get(section.id) || [])}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function LessonContent({
  lesson,
  courseId,
  progress,
}: {
  lesson: Lesson;
  courseId: string;
  progress: LessonProgress | null;
}) {
  return (
    <div className="flex-1 p-6 lg:p-8">
      <h1 className="text-2xl font-semibold mb-6">{lesson.title}</h1>

      {lesson.type === 'video' ? (
        <VideoPlayer
          lessonId={lesson.id}
          courseId={courseId}
          streamUid={lesson.stream_uid}
          initialProgress={progress?.watched_seconds || 0}
          durationSeconds={lesson.duration_seconds}
        />
      ) : (
        <div className="prose max-w-none">
          <div
            className="bg-white p-6 rounded-2xl border border-neutral-200"
            dangerouslySetInnerHTML={{ __html: lesson.content || '<p>No content yet.</p>' }}
          />
        </div>
      )}

      {lesson.content && lesson.type === 'video' && (
        <div className="mt-8 bg-neutral-50 p-6 rounded-2xl border border-neutral-200">
          <h3 className="font-semibold mb-2">Lesson Notes</h3>
          <div
            className="prose prose-sm max-w-none text-neutral-600"
            dangerouslySetInnerHTML={{ __html: lesson.content }}
          />
        </div>
      )}
    </div>
  );
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug, lessonId } = await params;
  const data = await getLessonData(slug, lessonId);

  if (!data) {
    redirect("/academy/courses/" + slug);
  }

  const { course, sections, lessons, currentLesson, progress } = data;

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      <LessonSidebar
        course={course}
        sections={sections}
        lessons={lessons}
        currentLessonId={lessonId}
      />
      <LessonContent
        lesson={currentLesson}
        courseId={course.id}
        progress={progress}
      />
    </div>
  );
}
