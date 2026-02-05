"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient, createAdminSupabaseClient } from "@/lib/supabase-server";
import { hasRole } from "@/lib/roles";

interface SetUserRoleParams {
  userId: string;
  role: string;
  enabled: boolean;
}

interface SetCourseStatusParams {
  courseId: string;
  status: "draft" | "published" | "archived";
}

interface LogAuditParams {
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
}

// Helper to verify admin and return actor id
async function verifyAdmin() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized: Not authenticated");
  }

  const isAdmin = await hasRole(user.id, "admin");
  if (!isAdmin) {
    throw new Error("Unauthorized: Admin access required");
  }

  return user.id;
}

export async function setUserRole(
  { userId, role, enabled }: SetUserRoleParams
) {
  const actorId = await verifyAdmin();

  const supabase = createAdminSupabaseClient();

  if (enabled) {
    // Add role
    const { error } = await supabase.from("user_roles").upsert(
      {
        user_id: userId,
        role,
        is_active: true,
      },
      { onConflict: "user_id,role" }
    );

    if (error) throw error;
  } else {
    // Remove role
    const { error } = await supabase
      .from("user_roles")
      .update({ is_active: false })
      .eq("user_id", userId)
      .eq("role", role);

    if (error) throw error;
  }

  // Log action
  await logAudit(actorId, {
    action: enabled ? "assign_role" : "revoke_role",
    entityType: "user",
    entityId: userId,
    metadata: { role, enabled },
  });

  revalidatePath("/admin/users");
  return { success: true };
}

export async function setCourseStatus(
  { courseId, status }: SetCourseStatusParams
) {
  const actorId = await verifyAdmin();

  const supabase = createAdminSupabaseClient();

  const updates: Record<string, unknown> = { status };

  if (status === "published") {
    updates.published_at = new Date().toISOString();
    updates.archived_at = null;
  } else if (status === "archived") {
    updates.archived_at = new Date().toISOString();
  } else if (status === "draft") {
    updates.published_at = null;
    updates.archived_at = null;
  }

  const { error } = await supabase
    .from("courses")
    .update(updates)
    .eq("id", courseId);

  if (error) throw error;

  await logAudit(actorId, {
    action: `set_course_${status}`,
    entityType: "course",
    entityId: courseId,
    metadata: { status },
  });

  revalidatePath("/admin/courses");
  revalidatePath(`/admin/courses/${courseId}`);
  revalidatePath("/academy/courses");
  return { success: true };
}

export async function logAudit(
  actorId: string,
  { action, entityType, entityId, metadata = {} }: LogAuditParams
) {
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase.from("audit_logs").insert({
    actor_id: actorId,
    action,
    entity_type: entityType,
    entity_id: entityId,
    metadata,
  });

  if (error) {
    console.error("Failed to log audit:", error);
  }
}

export async function getAuditLogs(limit = 100) {
  await verifyAdmin();

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("audit_logs")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data || [];
}
