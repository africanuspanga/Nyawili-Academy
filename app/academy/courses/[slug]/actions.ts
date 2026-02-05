"use server";

import { createServerSupabaseClient } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";

export async function enrollCourse(courseId: string) {
  const supabase = await createServerSupabaseClient();

  // Get current user
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "You must be logged in to enroll" };
  }

  // Check if already enrolled
  const { data: existingEnrollment } = await supabase
    .from("enrollments")
    .select("id")
    .eq("course_id", courseId)
    .eq("student_id", user.id)
    .single();

  if (existingEnrollment) {
    return { success: true, message: "Already enrolled" };
  }

  // Create enrollment
  const { error } = await supabase.from("enrollments").insert({
    course_id: courseId,
    student_id: user.id,
    status: "active",
  });

  if (error) {
    console.error("Enrollment error:", error);
    return { success: false, error: "Failed to enroll. Please try again." };
  }

  revalidatePath("/learn");
  revalidatePath(`/academy/courses/${courseId}`);

  return { success: true, message: "Successfully enrolled" };
}
