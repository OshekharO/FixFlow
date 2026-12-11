import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { getComplaintById } from '@/services/complaints';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { User, Ticket, Clock, AlertCircle, HardHat } from 'lucide-react';
import { toast } from '@/components/ui/toast';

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

export default function AdminComplaintDetail() {
  const { id } = useParams();
  const { profile, membership } = useAuth();
  const [complaint, setComplaint] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [assignLoading, setAssignLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    load(id!);
  }, [id]);

  async function load(complaintId: string) {
    try {
      const c = await getComplaintById(complaintId);
      setComplaint(c);
    } catch {
      toast.error('Failed to load complaint');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;
  if (!complaint) return <div className="p-8">Complaint not found</div>;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Complaint #{complaint.ticket_number}</h1>
          <p className="text-slate-600">{complaint.title}</p>
        </div>
        <Button variant="outline" asChild>
          <Link to="/admin/complaints">Back to list</Link>
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Complaint details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Status</p>
                  <Badge status={STATUS_MAP[complaint.status]?.variant ?? 'default'}>
                    {STATUS_MAP[complaint.status]?.label}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Priority</p>
                  <Badge status={complaint.priority === 'critical' ? 'error' : 'default'}>
                    {complaint.priority}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">Category</p>
                  <p className="text-sm text-slate-700">{complaint.categories?.name ?? '—'}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase">SLA due</p>
                  <p className="text-sm text-slate-700">
                    {complaint.due_at ? new Date(complaint.due_at).toLocaleDateString() : '—'}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase mb-1">Description</p>
                <p className="text-slate-700">{complaint.description}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase mb-1">Location</p>
                <p className="text-slate-700">{complaint.location_description ?? 'Not specified'}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Technician assignment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <p className="text-sm text-slate-600">Current assignment:</p>
                <div className="flex items-center gap-3">
                  {complaint.assignments?.[0] ? (
                    <>
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                        <HardHat className="w-4 h-4 text-slate-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-900">{complaint.assignments[0].profiles?.full_name ?? 'Technician'}</p>
                        <p className="text-xs text-slate-500">{complaint.assignments[0].assignment_status}</p>
                      </div>
                    </>
                  ) : (
                    <span className="text-slate-400">Not assigned</span>
                  )}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <label className="block text-xs font-medium text-slate-500 uppercase mb-2">Assign technician</label>
                <p className="text-xs text-slate-400">Technician assignment via the rule-based engine (Phase 5).</p>
                <Button variant="primary" size="sm" disabled>Assign</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Work logs</CardTitle>
            </CardHeader>
            <CardContent>
              {complaint.work_logs?.length ? (
                <div className="space-y-3">
                  {complaint.work_logs.map((w: any) => (
                    <div key={w.id} className="flex items-start gap-3 p-3 rounded bg-slate-50 border border-slate-100">
                      <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0">
                        <HardHat className="w-3 h-3" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-slate-900">{w.action}</p>
                        <p className="text-xs text-slate-500">{w.remarks ?? 'No remarks'}</p>
                        <p className="text-[10px] text-slate-400 mt-1">{new Date(w.created_at).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500 text-center py-4">No work logs yet</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Status history</CardTitle>
            </CardHeader>
            <CardContent>
              {complaint.complaint_status_history?.map((h: any) => (
                <div key={h.id} className="py-2 border-b border-slate-100 last:border-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">{h.new_status}</span>
                    <span className="text-xs text-slate-400">{new Date(h.created_at).toLocaleDateString()}</span>
                  </div>
                  {h.remarks && <p className="text-xs text-slate-500 mt-1">{h.remarks}</p>}
                </div>
              ))}
            </CardContent>
          </Card>

          {complaint.complaint_attachments?.filter((a: any) => a.attachment_type === 'issue_photo').length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> Issue photos
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2 grid grid-cols-2 gap-2">
                {complaint.complaint_attachments.filter((a: any) => a.attachment_type === 'issue_photo').map((img: any) => (
                  <div key={img.id} className="aspect-square rounded-lg overflow-hidden border border-slate-200 bg-slate-100" />
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
