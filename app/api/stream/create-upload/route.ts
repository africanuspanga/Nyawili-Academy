import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase-server";

const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const CLOUDFLARE_STREAM_API_TOKEN = process.env.CLOUDFLARE_STREAM_API_TOKEN;

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();

    // Check authentication
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check teacher/admin role
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("is_active", true);

    const isTeacher = roles?.some((r) => r.role === "teacher" || r.role === "admin");
    if (!isTeacher) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Get lesson ID from query
    const { searchParams } = new URL(request.url);
    const lessonId = searchParams.get("lessonId");

    if (!lessonId) {
      return NextResponse.json({ error: "lessonId required" }, { status: 400 });
    }

    // Verify lesson belongs to this teacher
    const { data: lesson } = await supabase
      .from("lessons")
      .select("id, course_id, courses!inner(teacher_id)")
      .eq("id", lessonId)
      .single();

    if (!lesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }

    // @ts-expect-error - nested join type
    const teacherId = lesson.courses?.teacher_id;
    const isAdmin = roles?.some((r) => r.role === "admin");

    if (teacherId !== user.id && !isAdmin) {
      return NextResponse.json({ error: "Not your lesson" }, { status: 403 });
    }

    // Create Cloudflare direct upload
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/stream/direct_upload`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${CLOUDFLARE_STREAM_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          maxDurationSeconds: 3600, // 1 hour max
          meta: {
            lessonId: lessonId,
            teacherId: user.id,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("Cloudflare upload creation failed:", error);
      return NextResponse.json(
        { error: "Failed to create upload" },
        { status: 500 }
      );
    }

    const data = await response.json();

    // Update lesson with upload status
    await supabase
      .from("lessons")
      .update({ upload_status: "uploading" })
      .eq("id", lessonId);

    return NextResponse.json({
      uploadURL: data.result.uploadURL,
      uid: data.result.uid,
    });
  } catch (error) {
    console.error("Create upload error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
