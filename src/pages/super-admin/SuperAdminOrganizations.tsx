import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrganizations, getProperties, getMemberships, createOrganization } from '@/services/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, Plus } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function SuperAdminOrganizations() {
  const [orgs, setOrgs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newStatus, setNewStatus] = useState('active');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const [o, p, m] = await Promise.all([getOrganizations(), getProperties(), getMemberships()]);
      const propsByOrg: Record<string, number> = {};
      for (const prop of p) {
        propsByOrg[prop.organization_id] = (propsByOrg[prop.organization_id] ?? 0) + 1;
      }
      const usersByOrg: Record<string, number> = {};
      for (const mem of m) {
        usersByOrg[mem.organization_id] = (usersByOrg[mem.organization_id] ?? 0) + 1;
      }
      setOrgs(
        o.map((o) => ({
          id: o.id,
          name: o.name,
          slug: o.slug,
          status: o.status,
          properties: propsByOrg[o.id] ?? 0,
          users: usersByOrg[o.id] ?? 0,
        })),
      );
    } catch {
      // leave empty
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!newName || !newSlug) return;
    try {
      await createOrganization({ name: newName, slug: newSlug, status: newStatus });
      toast.success('Organisation created');
      setNewName('');
      setNewSlug('');
      setNewStatus('active');
      setShowForm(false);
      await load();
    } catch (e: any) {
      toast.error(e.message || 'Failed to create organisation');
    }
  }

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Organisations</h1>
          <p className="text-slate-600">Manage platform organisations</p>
        </div>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          <Plus className="w-3 h-3 mr-2" /> Add Organisation
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">New Organisation</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4 items-end">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-700">Name</label>
              <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. GreenView Property Management" className="border rounded-md px-3 py-2 text-sm" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-700">Slug</label>
              <input value={newSlug} onChange={(e) => setNewSlug(e.target.value)} placeholder="e.g. greenview" className="border rounded-md px-3 py-2 text-sm" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-slate-700">Status</label>
              <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} className="border rounded-md px-3 py-2 text-sm">
                <option value="active">active</option>
                <option value="inactive">inactive</option>
              </select>
            </div>
            <Button variant="primary" onClick={handleAdd}>Create</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Organisations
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
                    <th className="pb-3 font-medium text-slate-900">Slug</th>
                    <th className="pb-3 font-medium text-slate-900">Properties</th>
                    <th className="pb-3 font-medium text-slate-900">Users</th>
                    <th className="pb-3 font-medium text-slate-900">Status</th>
                    <th className="pb-3 font-medium text-slate-900 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orgs.map((o) => (
                    <tr key={o.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 text-sm text-slate-700">{o.name}</td>
                      <td className="py-3 text-sm text-slate-700">{o.slug}</td>
                      <td className="py-3 text-sm text-slate-700">{o.properties}</td>
                      <td className="py-3 text-sm text-slate-700">{o.users}</td>
                      <td className="py-3 text-sm">
                        <Badge status={o.status === 'active' ? 'success' : 'error'}>{o.status}</Badge>
                      </td>
                      <td className="py-3 text-right">
                        <Link to="/admin/properties" className="text-sm text-primary-600 hover:underline">Manage</Link>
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
