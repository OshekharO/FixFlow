import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getTechnicians, createTechnician, updateMembershipRole } from '@/services/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, HardHat, Plus } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function AdminTechnicians() {
  const { membership } = useAuth();
  const [technicians, setTechnicians] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newUserId, setNewUserId] = useState('');

  useEffect(() => {
    if (!membership) return;
    load();
  }, [membership]);

  async function load() {
    try {
      const orgId = membership!.organization_id;
      const data = await getTechnicians(orgId);
      setTechnicians(data ?? []);
    } catch {
      toast.error('Failed to load technicians');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!membership || !newUserId) return;
    try {
      await createTechnician({ user_id: newUserId, organization_id: membership.organization_id });
      toast.success('Technician added');
      setNewUserId('');
      await load();
    } catch (e: any) {
      toast.error(e.message || 'Failed to add technician');
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Technician Management</h1>
          <p className="text-slate-600">Manage maintenance technicians</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Technician
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <Input
              placeholder="Auth user ID (e.g. auth.users id)"
              value={newUserId}
              onChange={(e) => setNewUserId(e.target.value)}
              className="flex-1"
            />
            <Button variant="primary" onClick={handleAdd}>Add</Button>
          </div>
          <p className="text-xs text-slate-500">Enter the Supabase Auth user ID of the technician. The user must already be registered.</p>
        </CardContent>
      </Card>

      <div className="mt-6">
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
            {technicians.map((t) => (
              <tr key={t.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-3 text-sm text-slate-700">
                  <div className="flex items-center gap-2">
                    <HardHat className="w-4 h-4 text-slate-400" />
                    {t.profiles?.full_name ?? '—'}
                  </div>
                </td>
                <td className="py-3 text-sm text-slate-700">{t.profiles?.email ?? '—'}</td>
                <td className="py-3 text-sm">
                  <Badge status="primary">{t.role}</Badge>
                </td>
                <td className="py-3 text-right">
                  <select
                    value={t.role}
                    onChange={(e) => updateMembershipRole(t.id, e.target.value).then(() => toast.success('Role updated')).catch(() => toast.error('Failed'))}
                    className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="technician">Technician</option>
                    <option value="resident">Resident</option>
                    <option value="property_admin">Property Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {technicians.length === 0 && (
          <div className="p-8 text-center text-slate-500">No technicians found</div>
        )}
      </div>
    </div>
  );
}
