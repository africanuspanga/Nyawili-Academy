import { createServerSupabaseClient } from "./supabase-server";

export async function hasRole(userId: string, role: string): Promise<boolean> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("user_roles")
    .select("id")
    .eq("user_id", userId)
    .eq("role", role)
    .eq("is_active", true)
    .single();
  return !!data;
}

export async function getUserRoles(userId: string): Promise<string[]> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("is_active", true);
  return data?.map((r) => r.role) || [];
}
