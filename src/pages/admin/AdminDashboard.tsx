import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getComplaints } from '@/services/complaints';
import { getAnalytics, getProperties, getTechnicians, getPropertyIdByOrganizationId } from '@/services/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Ticket, Clock, CheckCircle2, AlertCircle, Users, HardHat, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const STATUS_MAP: Record<string, { variant: string; label: string }> = {
  submitted: { variant: 'primary', label: 'Submitted' },
  assigned: { variant: 'primary', label: 'Assigned' },
  accepted: { variant: 'primary', label: 'Accepted' },
  'in progress': { variant: 'warning', label: 'In Progress' },
  resolved: { variant: 'success', label: 'Resolved' },
  closed: { variant: 'slate', label: 'Closed' },
  rejected: { variant: 'error', label: 'Rejected' },
  reopened: { variant: 'warning', label: 'Reopened' },
};

export default function AdminDashboard() {
  const { profile, membership } = useAuth();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [overdueCount, setOverdueCount] = useState(0);
  const [slaCompliance, setSlaCompliance] = useState(0);

  useEffect(() => {
    if (!membership) return;
    load();
  }, [membership]);

  async function load() {
    try {
      const orgId = membership!.organization_id;
      const propertyId = await getPropertyIdByOrganizationId(orgId);
      const [comps, analytics] = await Promise.all([
        getComplaints({ property_id: propertyId ?? undefined }),
        getAnalytics(propertyId ?? undefined),
      ]);
      setComplaints(comps ?? []);
      const analyticsList = (analytics ?? []) as any[];
      const total = analyticsList.length ?? 0;
      const resolved = analyticsList.filter((a: any) => a.status === 'resolved' || a.status === 'closed').length;
      setSlaCompliance(total > 0 ? Math.round((resolved / total) * 100) : 0);
      const now = new Date();
      setOverdueCount(analyticsList.filter((a: any) => a.status !== 'resolved' && a.status !== 'closed' && new Date(a.due_at ?? 0) < now).length);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }

  const total = complaints.length;
  const newCount = complaints.filter((c) => c.status === 'submitted').length;
  const assigned = complaints.filter((c) => c.status === 'assigned').length;
  const inProgress = complaints.filter((c) => c.status === 'in progress' || c.status === 'accepted').length;
  const resolved = complaints.filter((c) => c.status === 'resolved' || c.status === 'closed').length;

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-600">Maintenance operations overview</p>
        </div>
        <Button variant="primary" asChild>
          <Link to="/admin/complaints">Manage complaints</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total Complaints" value={total} icon={Ticket} />
        <StatCard title="New" value={newCount} icon={Ticket} />
        <StatCard title="Assigned" value={assigned} icon={HardHat} />
        <StatCard title="Overdue" value={overdueCount} variant="error" icon={AlertCircle} />
        <StatCard title="In Progress" value={inProgress} icon={Clock} />
        <StatCard title="Resolved" value={resolved} icon={CheckCircle2} />
        <StatCard title="SLA Compliance" value={`${slaCompliance}%`} icon={CheckCircle2} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent complaints</CardTitle>
            </CardHeader>
            <CardContent>
              {complaints.length === 0 ? (
                <div className="p-8 text-center text-slate-500">No complaints</div>
              ) : (
                <div className="space-y-3">
                  {complaints.slice(0, 8).map((c) => (
                    <div key={c.id} className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-100 bg-slate-50">
                      <div className="flex items-center gap-3">
                        <div className="text-xs font-mono text-slate-500">{c.ticket_number}</div>
                        <div className="text-sm text-slate-700">{c.title}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge status={STATUS_MAP[c.status]?.variant ?? 'default'}>
                          {STATUS_MAP[c.status]?.label}
                        </Badge>
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/admin/complaints/${c.id}`}>View</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Quick actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full" asChild>
                <Link to="/admin/complaints">All complaints</Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/admin/technicians">Manage technicians</Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/admin/sla-rules">Configure SLA</Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/admin/recurring-issues">Recurring issues</Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/admin/analytics">Analytics</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, variant }: { title: string; value: number | string; icon: any; variant?: string }) {
  const border = variant === 'error' ? 'border-red-200' : 'border-slate-100';
  const text = variant === 'error' ? 'text-red-600' : 'text-slate-600';
  const iconBg = variant === 'error' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600';
  return (
    <Card className={`overflow-hidden ${border}`}>
      <CardContent className="pt-5">
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-xs font-medium uppercase tracking-wider ${text}`}>{title}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
          </div>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center {iconBg}">
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
