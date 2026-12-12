import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getComplaints } from '@/services/complaints';
import { getPropertyIdByOrganizationId } from '@/services/admin';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Ticket, Clock, User, AlertCircle, HardHat } from 'lucide-react';
import { Input } from '@/components/ui/input';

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

export default function AdminComplaints() {
  const { membership } = useAuth();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!membership) return;
    load();
  }, [membership, statusFilter, search]);

  async function load() {
    setLoading(true);
    try {
      const orgId = membership!.organization_id;
      const propertyId = await getPropertyIdByOrganizationId(orgId);
      const data = await getComplaints({
        property_id: propertyId ?? undefined,
        status: statusFilter === 'all' ? undefined : statusFilter,
        search: search || undefined,
      });
      setComplaints(data ?? []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Complaint Management</h1>
          <p className="text-slate-600">View and manage all complaints</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1 md:w-96">
          <Ticket className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search complaints..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-md border border-slate-200 bg-white px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All statuses</option>
          <option value="submitted">Submitted</option>
          <option value="assigned">Assigned</option>
          <option value="in progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
              <th className="pb-3 font-medium text-slate-900">Ticket</th>
              <th className="pb-3 font-medium text-slate-900">Title</th>
              <th className="pb-3 font-medium text-slate-900">Resident</th>
              <th className="pb-3 font-medium text-slate-900">Priority</th>
              <th className="pb-3 font-medium text-slate-900">Status</th>
              <th className="pb-3 font-medium text-slate-900">Technician</th>
              <th className="pb-3 font-medium text-slate-900 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="p-8 text-center text-slate-500">Loading...</td></tr>
            ) : complaints.length === 0 ? (
              <tr><td colSpan={7} className="p-8 text-center text-slate-500">No complaints found</td></tr>
            ) : (
              complaints.map((c) => (
                <tr key={c.id} className="border-b border-slate-100 hover:bg-slate-50 group">
                  <td className="py-3 text-xs font-mono text-slate-500">{c.ticket_number}</td>
                  <td className="py-3 text-sm text-slate-700">{c.title}</td>
                  <td className="py-3 text-sm text-slate-700">{c.profiles?.full_name ?? '—'}</td>
                  <td className="py-3 text-sm">
                    <Badge status={c.priority === 'critical' ? 'error' : c.priority === 'high' ? 'warning' : 'default'}>
                      {c.priority.charAt(0).toUpperCase() + c.priority.slice(1)}
                    </Badge>
                  </td>
                  <td className="py-3 text-sm">
                    <Badge status={STATUS_MAP[c.status]?.variant ?? 'default'}>
                      {STATUS_MAP[c.status]?.label}
                    </Badge>
                  </td>
                  <td className="py-3 text-sm text-slate-700">
                    {c.assignments?.[0]?.profiles?.full_name ?? <span className="text-slate-400">Unassigned</span>}
                  </td>
                  <td className="py-3 text-right">
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/admin/complaints/${c.id}`}>View</Link>
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
