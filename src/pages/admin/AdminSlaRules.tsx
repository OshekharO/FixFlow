import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getSlaRules, createSlaRule, getPropertyIdByOrganizationId } from '@/services/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Plus } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function AdminSlaRules() {
  const { membership } = useAuth();
  const [rules, setRules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [priority, setPriority] = useState('medium');
  const [minutes, setMinutes] = useState('');

  useEffect(() => {
    if (!membership) return;
    load();
  }, [membership]);

  async function load() {
    try {
      const orgId = membership!.organization_id;
      const propertyId = await getPropertyIdByOrganizationId(orgId);
      const data = await getSlaRules(propertyId ?? undefined);
      setRules(data ?? []);
    } catch {
      toast.error('Failed to load SLA rules');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!membership || !priority || !minutes) return;
    try {
      const propertyId = await getPropertyIdByOrganizationId(membership.organization_id);
      if (!propertyId) throw new Error('No property found for this organization');
      await createSlaRule({ property_id: propertyId, priority, resolution_minutes: Number(minutes) });
      toast.success('SLA rule added');
      setMinutes('');
      await load();
    } catch (e: any) {
      toast.error(e.message || 'Failed to add SLA rule');
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">SLA Rules</h1>
          <p className="text-slate-600">Configure resolution deadlines per priority</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-4 h-4" /> Add SLA Rule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="h-10 rounded-md border border-slate-200 bg-white px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase">Resolution time (minutes)</label>
              <Input type="number" value={minutes} onChange={(e) => setMinutes(e.target.value)} />
            </div>
            <Button variant="primary" onClick={handleAdd} disabled={!priority || !minutes}>Add Rule</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>SLA Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {rules.map((r) => (
                <div key={r.id} className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="text-sm text-slate-900">{r.priority}</p>
                      <p className="text-xs text-slate-500">{r.resolution_minutes} minutes</p>
                    </div>
                  </div>
                  <Badge status={r.is_active ? 'success' : 'default'}>{r.is_active ? 'Active' : 'Inactive'}</Badge>
                </div>
              ))}
              {rules.length === 0 && (
                <div className="p-6 text-center text-slate-500">No SLA rules found</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
