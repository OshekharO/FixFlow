import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getComplaints } from '@/services/complaints';
import { getPropertyIdByOrganizationId } from '@/services/admin';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Ticket, Clock, CheckCircle2, AlertCircle, HardHat } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';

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

export default function TechnicianDashboard() {
  const { profile, membership } = useAuth();
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!membership || !profile) return;
    load();
  }, [membership, profile]);

  async function load() {
    try {
      const orgId = membership!.organization_id;
      const propertyId = await getPropertyIdByOrganizationId(orgId);
      const data = await getComplaints({
        property_id: propertyId ?? undefined,
      });
      setJobs(data ?? []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }

  const myJobs = jobs.filter((j) => j.assignments?.some((a: any) => a.technician_id === profile!.id));
  const pending = myJobs.filter((j) => j.assignments?.[0]?.assignment_status === 'pending').length;
  const inProgress = myJobs.filter((j) => j.status === 'in progress' || j.status === 'accepted').length;
  const completed = myJobs.filter((j) => j.status === 'resolved').length;
  const overdue = myJobs.filter((j) => j.status !== 'resolved' && j.status !== 'closed' && new Date(j.due_at ?? 0) < new Date()).length;

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Technician Dashboard</h1>
          <p className="text-slate-600">Manage your assigned maintenance jobs</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="My Jobs" value={myJobs.length} icon={Ticket} />
        <StatCard title="Pending Acceptance" value={pending} icon={HardHat} />
        <StatCard title="In Progress" value={inProgress} icon={Clock} />
        <StatCard title="Completed" value={completed} icon={CheckCircle2} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> Overdue Jobs
            </CardTitle>
          </CardHeader>
          <CardContent>
            {overdue > 0 ? (
              <div className="text-error font-semibold text-sm">{overdue} job(s) overdue</div>
            ) : (
              <div className="text-success font-semibold text-sm">No overdue jobs</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> Recent Jobs
            </CardTitle>
          </CardHeader>
          <CardContent>
            {myJobs.length === 0 ? (
              <EmptyState title="No assigned jobs" description="You haven't been assigned any maintenance jobs yet." />
            ) : (
              <div className="space-y-3">
                {myJobs.slice(0, 5).map((j) => (
                  <div key={j.id} className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-100 bg-slate-50">
                    <div className="flex items-center gap-3">
                      <div className="text-xs font-mono text-slate-500">{j.ticket_number}</div>
                      <div className="text-sm text-slate-700">{j.title}</div>
                    </div>
                    <Badge status={STATUS_MAP[j.status]?.variant ?? 'default'}>
                      {STATUS_MAP[j.status]?.label}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon }: { title: string; value: number | string; icon: any }) {
  return (
    <Card>
      <CardContent className="pt-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 mb-1">{title}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
