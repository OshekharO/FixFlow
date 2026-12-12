import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getComplaints } from '@/services/complaints';
import { getPropertyIdByOrganizationId } from '@/services/admin';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Search, Filter, Clock, CheckCircle2, AlertCircle, Image } from 'lucide-react';
import { Input } from '@/components/ui/input';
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

export default function ResidentComplaints() {
  const { profile, membership } = useAuth();
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!membership || !profile) return;
    load();
  }, [membership, statusFilter, priorityFilter, search]);

  async function load() {
    setLoading(true);
    try {
      const orgId = membership!.organization_id;
      const propertyId = await getPropertyIdByOrganizationId(orgId);
      const data = await getComplaints({
        property_id: propertyId ?? undefined,
        reported_by: profile?.id,
        status: statusFilter === 'all' ? undefined : statusFilter,
        priority: priorityFilter === 'all' ? undefined : priorityFilter,
        search: search || undefined,
      });
      setComplaints(data ?? []);
    } catch {
      // handled by toast in service; keep silent here
    } finally {
      setLoading(false);
    }
  }

  const filtered = complaints;

  return (
    <div className="container-px mx-auto py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Complaints</h1>
          <p className="text-slate-600">Track all your maintenance requests</p>
        </div>
        <Button variant="primary" asChild>
          <Link to="/resident/complaints/new">+ New Complaint</Link>
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 md:w-80">
          <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <Input
            placeholder="Search complaints..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <SelectLabel>Status</SelectLabel>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-md border border-slate-200 bg-white px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All statuses</option>
          <option value="submitted">Submitted</option>
          <option value="assigned">Assigned</option>
          <option value="accepted">Accepted</option>
          <option value="in progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
          <option value="rejected">Rejected</option>
          <option value="reopened">Reopened</option>
        </select>
        <SelectLabel>Priority</SelectLabel>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="h-10 rounded-md border border-slate-200 bg-white px-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
              <th className="pb-3 font-medium text-slate-900">Ticket</th>
              <th className="pb-3 font-medium text-slate-900">Title</th>
              <th className="pb-3 font-medium text-slate-900">Category</th>
              <th className="pb-3 font-medium text-slate-900">Priority</th>
              <th className="pb-3 font-medium text-slate-900">Status</th>
              <th className="pb-3 font-medium text-slate-900">Updated</th>
              <th className="pb-3 font-medium text-slate-900 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="p-8 text-center text-slate-500">Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={7} className="p-8 text-center text-slate-500">No complaints found</td></tr>
            ) : (
              filtered.map((c) => (
                <tr key={c.id} className="border-b border-slate-100 hover:bg-slate-50 group">
                  <td className="py-3 text-xs font-mono text-slate-500">{c.ticket_number}</td>
                  <td className="py-3 text-sm text-slate-700">{c.title}</td>
                  <td className="py-3 text-sm text-slate-700">{c.categories?.name ?? '—'}</td>
                  <td className="py-3 text-sm">
                    <Badge status={c.priority}>{c.priority.charAt(0).toUpperCase() + c.priority.slice(1)}</Badge>
                  </td>
                  <td className="py-3 text-sm">
                    <Badge status={STATUS_MAP[c.status]?.variant ?? 'default'}>
                      {STATUS_MAP[c.status]?.label}
                    </Badge>
                  </td>
                  <td className="py-3 text-xs text-slate-500">{new Date(c.updated_at).toLocaleDateString()}</td>
                  <td className="py-3 text-right">
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/resident/complaints/${c.id}`}>View</Link>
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

function SelectLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-1 text-xs font-medium text-slate-500 mb-1">
      {children}
    </label>
  );
}
