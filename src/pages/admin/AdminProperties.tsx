import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getProperties, createProperty, deleteProperty } from '@/services/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, Plus, Trash2 } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function AdminProperties() {
  const { membership } = useAuth();
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await getProperties();
      setProperties(data ?? []);
    } catch {
      toast.error('Failed to load properties');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!name) return;
    try {
      await createProperty({ name, address: address || undefined, organization_id: membership?.organization_id ?? '' });
      toast.success('Property added');
      setName('');
      setAddress('');
      await load();
    } catch (e: any) {
      toast.error(e.message || 'Failed to add property');
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Property Management</h1>
          <p className="text-slate-600">Manage properties in your organisation</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Add Property
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input placeholder="Property name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <Button variant="primary" onClick={handleAdd}>Add Property</Button>
        </CardContent>
      </Card>

      <div className="mt-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
              <th className="pb-3 font-medium text-slate-900">Name</th>
              <th className="pb-3 font-medium text-slate-900">Address</th>
              <th className="pb-3 font-medium text-slate-900 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((p) => (
              <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-3 text-sm text-slate-700">{p.name}</td>
                <td className="py-3 text-sm text-slate-700">{p.address ?? '—'}</td>
                <td className="py-3 text-right">
                  <Button variant="outline" size="sm" onClick={() => deleteProperty(p.id).then(() => { toast.success('Deleted'); load(); }).catch(() => toast.error('Failed'))}>
                    <Trash2 className="w-3 h-3 mr-1" /> Delete
                  </Button>
                </td>
              </tr>
            ))}
            {properties.length === 0 && (
              <tr><td colSpan={3} className="p-8 text-center text-slate-500">No properties found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
