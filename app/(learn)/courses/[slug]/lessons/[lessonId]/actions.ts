'use server';

import { createServerSupabaseClient } from "@/lib/supabase-server";

interface ProgressData {
  lessonId: string;
  courseId: string;
  watchedSeconds: number;
  completed: boolean;
}

export async function upsertProgress(data: ProgressData) {
  const supabase = await createServerSupabaseClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Not authenticated" };
  }

  const { error } = await supabase
    .from("lesson_progress")
    .upsert(
      {
        lesson_id: data.lessonId,
        course_id: data.courseId,
        student_id: user.id,
        watched_seconds: data.watchedSeconds,
        completed: data.completed,
      },
      {
        onConflict: "lesson_id,student_id",
      }
    );

  if (error) {
    console.error("Progress upsert error:", error);
    return { success: false, error: "Failed to save progress" };
  }

  return { success: true };
}
