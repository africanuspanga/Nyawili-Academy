import { createServerSupabaseClient } from "@/lib/supabase-server";
import { CourseList } from "./course-list";

async function getCourses() {
  const supabase = await createServerSupabaseClient();
  
  const { data: courses, error } = await supabase
    .from("courses")
    .select(`
      *,
      profiles:teacher_id(full_name),
      lessons:lessons(count),
      enrollments:enrollments(count)
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching courses:", error);
    return [];
  }

  return courses.map((c) => ({
    ...c,
    teacher_name: c.profiles?.full_name,
    lesson_count: c.lessons?.[0]?.count || 0,
    enrollment_count: c.enrollments?.[0]?.count || 0,
  }));
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">Course Moderation</h1>
        <p className="text-neutral-600 mt-1">
          Manage course visibility and review content
        </p>
      </div>

      <CourseList initialCourses={courses} />
    </div>
  );
}
