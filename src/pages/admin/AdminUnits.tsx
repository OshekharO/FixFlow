import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getBuildings, getUnits, createUnit, getPropertyIdByOrganizationId } from '@/services/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function AdminUnits() {
  const { membership } = useAuth();
  const [buildings, setBuildings] = useState<any[]>([]);
  const [units, setUnits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBuilding, setSelectedBuilding] = useState<string>('');
  const [unitNumber, setUnitNumber] = useState('');

  useEffect(() => {
    if (!membership) return;
    loadBuildings();
  }, [membership]);

  async function loadBuildings() {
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

  async function loadUnits() {
    if (!selectedBuilding) return;
    try {
      const data = await getUnits(selectedBuilding);
      setUnits(data ?? []);
    } catch {
      toast.error('Failed to load units');
    }
  }

  async function handleAdd() {
    if (!selectedBuilding || !unitNumber) return;
    try {
      await createUnit({ building_id: selectedBuilding, unit_number: unitNumber });
      toast.success('Unit added');
      setUnitNumber('');
      await loadUnits();
    } catch (e: any) {
      toast.error(e.message || 'Failed to add unit');
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Unit Management</h1>
          <p className="text-slate-600">Manage units in buildings</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Unit
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <select
              value={selectedBuilding}
              onChange={(e) => {
                setSelectedBuilding(e.target.value);
                loadUnits();
              }}
              className="h-10 w-full rounded-md border border-slate-200 bg-white px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Select building</option>
              {buildings.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
            <Input placeholder="Unit number (e.g. 301)" value={unitNumber} onChange={(e) => setUnitNumber(e.target.value)} />
            <Button variant="primary" onClick={handleAdd} disabled={!selectedBuilding || !unitNumber}>
              Add Unit
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Units</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="pb-3 font-medium text-slate-900">Unit number</th>
                </tr>
              </thead>
              <tbody>
                {units.map((u) => (
                  <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 text-sm text-slate-700">{u.unit_number}</td>
                  </tr>
                ))}
                {units.length === 0 && (
                  <tr><td className="p-6 text-center text-slate-500">No units in this building</td></tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
