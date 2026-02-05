import { createServerSupabaseClient } from "@/lib/supabase-server";
import { UserList } from "./user-list";

async function getUsers() {
  const supabase = await createServerSupabaseClient();
  
  // Get profiles with their roles
  const { data: profiles, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching users:", error);
    return [];
  }

  // Get roles for each user
  const { data: roles } = await supabase
    .from("user_roles")
    .select("user_id, role")
    .eq("is_active", true);

  const rolesByUser = new Map<string, string[]>();
  roles?.forEach((r) => {
    const existing = rolesByUser.get(r.user_id) || [];
    existing.push(r.role);
    rolesByUser.set(r.user_id, existing);
  });

  return profiles.map((p) => ({
    ...p,
    roles: rolesByUser.get(p.id) || [],
  }));
}

export default async function UsersPage() {
  const users = await getUsers();
  
  // Get current user for self-protection
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">User Management</h1>
        <p className="text-neutral-600 mt-1">
          Manage user roles and permissions
        </p>
      </div>

      <UserList initialUsers={users} currentUserId={user?.id || ''} />
    </div>
  );
}
