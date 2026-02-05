'use client';

import { useState, useTransition } from 'react';
import { setUserRole } from '../actions';

interface User {
  id: string;
  full_name: string | null;
  email: string | null;
  roles: string[];
  created_at: string;
}

interface UserListProps {
  initialUsers: User[];
  currentUserId: string;
}

export function UserList({ initialUsers, currentUserId }: UserListProps) {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [isPending, startTransition] = useTransition();

  const filteredUsers = users.filter(
    (u) =>
      u.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  async function toggleRole(userId: string, role: string, currentRoles: string[]) {
    const hasRole = currentRoles.includes(role);
    
    startTransition(async () => {
      try {
        await setUserRole({ userId, role, enabled: !hasRole });
        
        // Update local state
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId
              ? {
                  ...u,
                  roles: hasRole
                    ? u.roles.filter((r) => r !== role)
                    : [...u.roles, role],
                }
              : u
          )
        );
      } catch (error) {
        console.error('Failed to update role:', error);
        alert('Failed to update role. Please try again.');
      }
    });
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-xl border border-neutral-300 px-4 py-2 focus:border-neutral-900 focus:outline-none"
        />
      </div>

      {/* Table */}
      <div className="rounded-3xl border border-neutral-200 bg-white overflow-hidden">
        <table className="w-full">
          <thead className="bg-neutral-50 border-b border-neutral-200">
            <tr>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">User</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Roles</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Joined</th>
              <th className="text-left text-sm font-medium text-neutral-600 px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="hover:bg-neutral-50">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium">{user.full_name || 'No name'}</p>
                    <p className="text-sm text-neutral-500">{user.email}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {user.roles.length === 0 && (
                      <span className="text-sm text-neutral-400">No roles</span>
                    )}
                    {user.roles.map((role) => (
                      <span
                        key={role}
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          role === 'admin'
                            ? 'bg-red-100 text-red-700'
                            : role === 'teacher'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                        }`}
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-neutral-600">
                  {new Date(user.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {!user.roles.includes('teacher') && (
                      <button
                        onClick={() => toggleRole(user.id, 'teacher', user.roles)}
                        disabled={isPending || user.id === currentUserId}
                        className="text-xs rounded-lg bg-blue-100 text-blue-700 px-3 py-1.5 hover:bg-blue-200 disabled:opacity-50"
                      >
                        Make Teacher
                      </button>
                    )}
                    {user.roles.includes('teacher') && (
                      <button
                        onClick={() => toggleRole(user.id, 'teacher', user.roles)}
                        disabled={isPending || user.id === currentUserId}
                        className="text-xs rounded-lg bg-neutral-100 text-neutral-700 px-3 py-1.5 hover:bg-neutral-200 disabled:opacity-50"
                      >
                        Remove Teacher
                      </button>
                    )}
                    {!user.roles.includes('admin') && (
                      <button
                        onClick={() => toggleRole(user.id, 'admin', user.roles)}
                        disabled={isPending || user.id === currentUserId}
                        className="text-xs rounded-lg bg-red-100 text-red-700 px-3 py-1.5 hover:bg-red-200 disabled:opacity-50"
                      >
                        Make Admin
                      </button>
                    )}
                    {user.roles.includes('admin') && user.id !== currentUserId && (
                      <button
                        onClick={() => toggleRole(user.id, 'admin', user.roles)}
                        disabled={isPending}
                        className="text-xs rounded-lg bg-neutral-100 text-neutral-700 px-3 py-1.5 hover:bg-neutral-200 disabled:opacity-50"
                      >
                        Remove Admin
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && (
          <div className="text-center py-12 text-neutral-500">
            No users found matching &quot;{search}&quot;
          </div>
        )}
      </div>
    </div>
  );
}
