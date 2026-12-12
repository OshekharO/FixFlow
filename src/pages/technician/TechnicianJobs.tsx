import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getComplaints } from '@/services/complaints';
import { getPropertyIdByOrganizationId } from '@/services/admin';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Ticket, Clock, User, AlertCircle } from 'lucide-react';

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

export default function TechnicianJobs() {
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
      const data = await getComplaints({ property_id: propertyId ?? undefined });
      setJobs(data ?? []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }

  const myJobs = jobs.filter((j) => j.assignments?.some((a: any) => a.technician_id === profile!.id));

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Jobs</h1>
          <p className="text-slate-600">Jobs assigned to you</p>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="p-8">Loading...</div>
        ) : myJobs.length === 0 ? (
          <EmptyState title="No assigned jobs" description="You haven't been assigned any maintenance jobs yet." />
        ) : (
          <div className="grid md:grid-cols-3 gap-4">
            {myJobs.map((j) => (
              <Card key={j.id} className="overflow-hidden hover:shadow-md transition">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="text-xs font-mono text-slate-500">{j.ticket_number}</div>
                    <Badge status={STATUS_MAP[j.status]?.variant ?? 'default'}>
                      {STATUS_MAP[j.status]?.label}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">{j.title}</h3>
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2">{j.description}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(j.due_at ?? 0).toLocaleDateString()} SLA</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3 h-3" />
                      <span>{j.assignments?.[0]?.profiles?.full_name ?? '—'}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/technician/jobs/${j.id}`}>View</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
