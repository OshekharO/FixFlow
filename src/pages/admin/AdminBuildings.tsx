import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getBuildings, createBuilding, getPropertyIdByOrganizationId } from '@/services/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, Plus } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function AdminBuildings() {
  const { membership } = useAuth();
  const [buildings, setBuildings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');

  useEffect(() => {
    if (!membership) return;
    load();
  }, [membership]);

  async function load() {
    try {
      const propertyId = await getPropertyIdByOrganizationId(membership!.organization_id);
      const data = await getBuildings(propertyId ?? undefined);
      setBuildings(data ?? []);
    } catch {
      toast.error('Failed to load buildings');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!name || !membership) return;
    try {
      const propertyId = await getPropertyIdByOrganizationId(membership!.organization_id);
      if (!propertyId) throw new Error('No property found for this organization');
      await createBuilding({ property_id: propertyId, name });
      toast.success('Building added');
      setName('');
      await load();
    } catch (e: any) {
      toast.error(e.message || 'Failed to add building');
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Building Management</h1>
          <p className="text-slate-600">Manage buildings in your property</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Add Building
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <Input placeholder="Building name (e.g. Tower A)" value={name} onChange={(e) => setName(e.target.value)} className="flex-1" />
            <Button variant="primary" onClick={handleAdd}>Add</Button>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
              <th className="pb-3 font-medium text-slate-900">Name</th>
            </tr>
          </thead>
          <tbody>
            {buildings.map((b) => (
              <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-3 text-sm text-slate-700">{b.name}</td>
              </tr>
            ))}
            {buildings.length === 0 && (
              <tr><td className="p-8 text-center text-slate-500">No buildings found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
