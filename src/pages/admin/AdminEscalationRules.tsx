import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getEscalationRules, createEscalationRule, getPropertyIdByOrganizationId } from '@/services/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Plus } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function AdminEscalationRules() {
  const { membership } = useAuth();
  const [rules, setRules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [minutes, setMinutes] = useState('');
  const [targetRole, setTargetRole] = useState('property_admin');

  useEffect(() => {
    if (!membership) return;
    load();
  }, [membership]);

  async function load() {
    try {
      const orgId = membership!.organization_id;
      const propertyId = await getPropertyIdByOrganizationId(orgId);
      const data = await getEscalationRules(propertyId ?? undefined);
      setRules(data ?? []);
    } catch {
      toast.error('Failed to load escalation rules');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd() {
    if (!membership || !minutes) return;
    try {
      const propertyId = await getPropertyIdByOrganizationId(membership.organization_id);
      if (!propertyId) throw new Error('No property found for this organization');
      await createEscalationRule({ property_id: propertyId, overdue_minutes: Number(minutes), target_role: targetRole });
      toast.success('Escalation rule added');
      setMinutes('');
      await load();
    } catch (e: any) {
      toast.error(e.message || 'Failed to add escalation rule');
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Escalation Rules</h1>
          <p className="text-slate-600">Configure automatic escalation for overdue complaints</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Add Escalation Rule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase">Overdue after (minutes)</label>
              <Input type="number" value={minutes} onChange={(e) => setMinutes(e.target.value)} />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-slate-500 uppercase">Escalate to</label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="h-10 rounded-md border border-slate-200 bg-white px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="property_admin">Property Admin</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
            <Button variant="primary" onClick={handleAdd} disabled={!minutes}>Add Rule</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Escalation Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {rules.map((r) => (
                <div key={r.id} className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-100 bg-slate-50">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <div>
                      <p className="text-sm text-slate-900">Escalate after {r.overdue_minutes} minutes overdue</p>
                      <p className="text-xs text-slate-500">Target: {r.target_role}</p>
                    </div>
                  </div>
                  <Badge status={r.is_active ? 'success' : 'default'}>{r.is_active ? 'Active' : 'Inactive'}</Badge>
                </div>
              ))}
              {rules.length === 0 && (
                <div className="p-6 text-center text-slate-500">No escalation rules found</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
