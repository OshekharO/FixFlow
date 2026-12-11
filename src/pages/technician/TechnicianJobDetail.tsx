import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { getComplaintById } from '@/services/complaints';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Clock, User, Image, AlertCircle, CheckCircle2, HardHat, Ticket, MapPin } from 'lucide-react';
import { toast } from '@/components/ui/toast';
import { formatDateTime } from '@/lib/utils';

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

export default function TechnicianJobDetail() {
  const { id } = useParams();
  const { profile, membership } = useAuth();
  const [complaint, setComplaint] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [workLogAction, setWorkLogAction] = useState('');
  const [workLogRemark, setWorkLogRemark] = useState('');

  useEffect(() => {
    if (!id) return;
    load(id!);
  }, [id]);

  async function load(complaintId: string) {
    try {
      const c = await getComplaintById(complaintId);
      setComplaint(c);
    } catch {
      toast.error('Failed to load job');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;
  if (!complaint) return <div className="p-8">Job not found</div>;

  const myAssignment = complaint.assignments?.find((a: any) => a.technician_id === profile?.id);
  const isAssignedToMe = !!myAssignment;
  const status = complaint.status;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Job #{complaint.ticket_number}</h1>
          <p className="text-slate-600">{complaint.title}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to="/technician/jobs">Back to jobs</Link>
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Job details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <GridRow icon={Ticket} label="Ticket" value={complaint.ticket_number} />
              <GridRow icon={MapPin} label="Location" value={complaint.location_description ?? 'Not specified'} />
              <GridRow icon={Clock} label="SLA due" value={formatDateTime(complaint.due_at ?? complaint.created_at)} />
              <GridRow icon={User} label="Reported by" value={complaint.profiles?.full_name ?? '—'} />
              <GridRow icon={AlertCircle} label="Priority" value={complaint.priority.charAt(0).toUpperCase() + complaint.priority.slice(1)} />
              <GridRow icon={User} label="Category" value={complaint.categories?.name ?? '—'} />
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Description</p>
                <p className="text-slate-700">{complaint.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Issue photos */}
          {complaint.complaint_attachments?.filter((a: any) => a.attachment_type === 'issue_photo').length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Image className="w-4 h-4" /> Issue photos
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2">
                <div className="grid grid-cols-2 gap-2">
                  {complaint.complaint_attachments
                    .filter((a: any) => a.attachment_type === 'issue_photo')
                    .map((img: any) => (
                      <div key={img.id} className="aspect-square rounded-lg overflow-hidden border border-slate-200">
                        <img src="#" alt="Issue" className="w-full h-full object-cover bg-slate-100" />
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Assignment actions */}
          <Card>
            <CardHeader>
              <CardTitle>Assignment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {status === 'assigned' && isAssignedToMe && (
                <>
                  <p className="text-sm text-slate-600">You've been assigned this job. Accept or decline.</p>
                  <div className="flex gap-2">
                    <Button variant="success" onClick={() => handleAssignment('accepted')} className="flex-1">Accept</Button>
                    <Button variant="outline" onClick={() => handleAssignment('declined')} className="flex-1">Decline</Button>
                  </div>
                </>
              )}
              {status === 'accepted' && isAssignedToMe && !complaint.work_logs?.some((w: any) => w.action === 'started') && (
                <Button variant="primary" onClick={handleStartWork} className="w-full">
                  Start work
                </Button>
              )}
              {status === 'in progress' && isAssignedToMe && (
                <>
                  <div className="space-y-3">
                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Add work log</label>
                    <Input placeholder="Action taken..." value={workLogAction} onChange={(e) => setWorkLogAction(e.target.value)} />
                    <Textarea placeholder="Remarks..." value={workLogRemark} onChange={(e) => setWorkLogRemark(e.target.value)} />
                    <Button variant="primary" onClick={handleAddWorkLog} className="w-full">Add work log</Button>
                  </div>
                </>
              )}
              {status === 'in progress' && isAssignedToMe && (
                <Button variant="success" onClick={handleResolve} className="w-full">
                  Mark as resolved
                </Button>
              )}
              {!isAssignedToMe && status !== 'submitted' && (
                <p className="text-sm text-slate-500">This job is assigned to another technician.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge status={STATUS_MAP[status]?.variant ?? 'default'} className="text-base">
                {STATUS_MAP[status]?.label}
              </Badge>
              {status === 'submitted' && <p className="text-xs text-slate-500 mt-2">Awaiting technician acceptance.</p>}
              {status === 'assigned' && !isAssignedToMe && <p className="text-xs text-slate-500 mt-2">Assigned to another technician.</p>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Assignment history</CardTitle>
            </CardHeader>
            <CardContent>
              {complaint.assignments?.map((a: any) => (
                <div key={a.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="text-sm text-slate-900">{a.assignment_status.charAt(0).toUpperCase() + a.assignment_status.slice(1)}</p>
                    <p className="text-xs text-slate-500">{formatDateTime(a.assigned_at)}</p>
                  </div>
                  <span className="text-xs text-slate-400">{a.technician_id ? 'Technician assigned' : 'Unassigned'}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  function GridRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
    return (
      <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
          <Icon className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
          <p className="text-sm text-slate-900">{value}</p>
        </div>
      </div>
    );
  }

  async function handleAssignment(action: string) {
    toast.info(`Assignment ${action} - this would call the assignment transition function`);
  }

  async function handleStartWork() {
    toast.info('Starting work - creates work log entry');
  }

  async function handleAddWorkLog() {
    if (!workLogAction) return;
    toast.info('Work log added');
    setWorkLogAction('');
    setWorkLogRemark('');
  }

  async function handleResolve() {
    toast.info('Marking resolved - resident must confirm before closure');
  }
}
