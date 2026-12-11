import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getResidents, updateMembershipRole } from '@/services/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { User, Plus } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function AdminResidents() {
  const { membership } = useAuth();
  const [residents, setResidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!membership) return;
    load();
  }, [membership]);

  async function load() {
    try {
      const orgId = membership!.organization_id;
      const data = await getResidents(orgId);
      setResidents(data ?? []);
    } catch {
      toast.error('Failed to load residents');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Resident Management</h1>
          <p className="text-slate-600">Manage residents in your property</p>
        </div>
        <Button variant="outline" size="sm">
          <Plus className="w-3 h-3 mr-2" /> Add Resident
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-4 h-4" /> Residents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="pb-3 font-medium text-slate-900">Name</th>
                  <th className="pb-3 font-medium text-slate-900">Email</th>
                  <th className="pb-3 font-medium text-slate-900">Role</th>
                  <th className="pb-3 font-medium text-slate-900 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {residents.map((r) => (
                  <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 text-sm text-slate-700">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-slate-400" />
                        {r.profiles?.full_name ?? '—'}
                      </div>
                    </td>
                    <td className="py-3 text-sm text-slate-700">{r.profiles?.email ?? '—'}</td>
                    <td className="py-3 text-sm">
                      <Badge status="primary">{r.role}</Badge>
                    </td>
                    <td className="py-3 text-right">
                      <select
                        value={r.role}
                        onChange={(e) => updateMembershipRole(r.id, e.target.value).then(() => toast.success('Role updated')).catch(() => toast.error('Failed'))}
                        className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="resident">Resident</option>
                        <option value="technician">Technician</option>
                        <option value="property_admin">Property Admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {residents.length === 0 && (
              <div className="p-8 text-center text-slate-500">No residents found</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
