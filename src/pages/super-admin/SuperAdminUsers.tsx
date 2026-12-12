import { useEffect, useState } from 'react';
import { getAllUsers } from '@/services/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User } from 'lucide-react';

export default function SuperAdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await getAllUsers();
      setUsers(data ?? []);
    } catch {
      // leave empty
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-px mx-auto py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Platform Users</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-4 h-4" /> Users
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-8 text-slate-500">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                    <th className="pb-3 font-medium text-slate-900">Name</th>
                    <th className="pb-3 font-medium text-slate-900">Email</th>
                    <th className="pb-3 font-medium text-slate-900">Role</th>
                    <th className="pb-3 font-medium text-slate-900">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 text-sm text-slate-700">{u.full_name}</td>
                      <td className="py-3 text-sm text-slate-700">{u.email}</td>
                      <td className="py-3 text-sm">
                        <Badge status="primary">{u.role}</Badge>
                      </td>
                      <td className="py-3 text-sm">
                        <Badge status={u.is_active ? 'success' : 'error'}>{u.is_active ? 'active' : 'inactive'}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
