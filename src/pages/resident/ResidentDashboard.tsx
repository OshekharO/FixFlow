import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Ticket, Clock, CheckCircle2, AlertCircle, Bell, Image } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { useToast } from '@/components/ui/toast';
import { getComplaints, getNotifications } from '@/services/complaints';
import { getPropertyIdByOrganizationId } from '@/services/admin';

type StatusBadge = { variant: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'slate'; label: string };

const STATUS_MAP: Record<string, StatusBadge> = {
  submitted: { variant: 'primary', label: 'Submitted' },
  assigned: { variant: 'primary', label: 'Assigned' },
  accepted: { variant: 'primary', label: 'Accepted' },
  'in progress': { variant: 'warning', label: 'In Progress' },
  resolved: { variant: 'success', label: 'Resolved' },
  closed: { variant: 'slate', label: 'Closed' },
  rejected: { variant: 'error', label: 'Rejected' },
  reopened: { variant: 'warning', label: 'Reopened' },
};

export default function ResidentDashboard() {
  const { profile, membership } = useAuth();
  const { toast, success, error } = useToast();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!membership || !profile) return;
    loadData();
  }, [membership]);

  async function loadData() {
    try {
      const orgId = membership!.organization_id;
      const propertyId = await getPropertyIdByOrganizationId(orgId);
      const [cRes, nRes] = await Promise.all([
        getComplaints({ property_id: propertyId ?? undefined, reported_by: profile?.id }),
        getNotifications(profile?.id ?? ''),
      ]);
      setComplaints(cRes ?? []);
      setNotifications(nRes ?? []);
    } catch (e) {
      error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }

  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === 'submitted').length;
  const inProgress = complaints.filter((c) => c.status === 'in progress' || c.status === 'accepted').length;
  const resolved = complaints.filter((c) => c.status === 'resolved' || c.status === 'closed').length;
  const unread = notifications.filter((n) => !n.is_read).length;

  if (loading) return <div className="p-8 animate-pulse">Loading dashboard...</div>;

  return (
    <div className="container-px mx-auto py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600">Welcome back, {profile?.full_name ?? 'Resident'}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="primary" asChild>
            <Link to="/resident/complaints/new">+ New Complaint</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Total Complaints" value={total} icon={Ticket} />
        <StatCard title="Pending" value={pending} icon={Clock} />
        <StatCard title="In Progress" value={inProgress} icon={Image} />
        <StatCard title="Resolved" value={resolved} icon={CheckCircle2} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent complaints</CardTitle>
            </CardHeader>
            <CardContent>
              {complaints.length === 0 ? (
                <EmptyState
                  title="No complaints yet"
                  description="You haven't submitted any maintenance complaints."
                  action={<Button asChild><Link to="/resident/complaints/new">Submit your first complaint</Link></Button>}
                />
              ) : (
                <div className="space-y-3">
                  {complaints.slice(0, 5).map((c) => (
                    <div key={c.id} className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-100 bg-slate-50">
                      <div className="flex items-center gap-3">
                        <div className="text-xs font-mono text-slate-500">{c.ticket_number}</div>
                        <div className="text-sm text-slate-700">{c.title}</div>
                      </div>
                      <Badge status={STATUS_MAP[c.status]?.variant ?? 'default'}>
                        {STATUS_MAP[c.status]?.label}
                      </Badge>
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
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-4 h-4" /> Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <span className="text-sm font-medium text-slate-900">Unread</span>
                <span className={`text-xs font-bold ${unread ? 'text-error' : 'text-success'}`}>
                  {unread}
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {notifications.slice(0, 5).length === 0 ? (
                  <div className="px-4 py-4 text-sm text-slate-500 text-center">No notifications</div>
                ) : (
                  notifications.slice(0, 5).map((n) => (
                    <div key={n.id} className="px-4 py-3 text-sm">
                      <div className="font-medium text-slate-900">{n.title}</div>
                      <div className="text-xs text-slate-500">{n.message}</div>
                      <div className="text-[10px] text-slate-400 mt-1">{new Date(n.created_at).toLocaleDateString()}</div>
                    </div>
                  ))
                )}
              </div>
              <div className="border-t border-slate-100 px-4 py-3">
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link to="/resident/notifications">View all notifications</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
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
