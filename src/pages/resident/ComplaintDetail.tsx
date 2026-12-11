import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { getComplaintById, getAttachmentUrl, submitFeedback, getFeedback } from '@/services/complaints';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Clock, User, Image, AlertCircle, CheckCircle2, RefreshCw, Ticket, MapPin, ThumbsUp } from 'lucide-react';
import { useToast } from '@/components/ui/toast';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { formatDateTime, relativeTime } from '@/lib/utils';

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

const PRIORITY_MAP: Record<string, string> = {
  low: 'default', medium: 'default', high: 'warning', critical: 'error',
};

export default function ComplaintDetail() {
  const { id } = useParams();
  const { profile, membership } = useAuth();
  const { toast, error } = useToast();
  const [complaint, setComplaint] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [existingFeedback, setExistingFeedback] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    load(id!);
  }, [id]);

  async function load(complaintId: string) {
    try {
      const c = await getComplaintById(complaintId);
      setComplaint(c);
      const fb = (await getFeedback(complaintId)) as any;
      setExistingFeedback(fb);
      if (fb) setRating(fb.rating);
    } catch (e) {
      error('Failed to load complaint');
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="p-8">Loading...</div>;
  if (!complaint) return <div className="p-8">Complaint not found</div>;

  const isResolved = complaint.status === 'resolved' || complaint.status === 'closed';
  const canReopen = complaint.status === 'resolved' && complaint.reported_by === profile?.id;
  const canConfirm = complaint.status === 'resolved' && complaint.reported_by === profile?.id;

  const images = complaint.complaint_attachments?.filter((a: any) => a.attachment_type === 'issue_photo') ?? [];
  const resolutionPhotos = complaint.complaint_attachments?.filter((a: any) => a.attachment_type === 'resolution_photo') ?? [];

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Complaint #{complaint.ticket_number}</h1>
          <p className="text-slate-600">{complaint.title}</p>
        </div>
        <div className="flex gap-2">
          {canConfirm && (
            <Button variant="outline" onClick={() => setRating(null)}>Reopen complaint</Button>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Header card */}
          <Card className="overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 border-b border-slate-100">
              <StatChip label="Status" value={STATUS_MAP[complaint.status]?.label ?? complaint.status} variant={STATUS_MAP[complaint.status]?.variant ?? 'default'} />
              <StatChip label="Priority" value={complaint.priority.charAt(0).toUpperCase() + complaint.priority.slice(1)} variant={PRIORITY_MAP[complaint.priority]} />
              <StatChip label="Category" value={complaint.categories?.name ?? '—'} variant="slate" />
              <StatChip label="Reported" value={formatDateTime(complaint.created_at)} variant="default" />
            </div>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Description</p>
                  <p className="text-slate-700">{complaint.description}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Location</p>
                  <p className="text-slate-700 flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> {complaint.location_description ?? 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Reported by</p>
                  <p className="text-slate-700">{complaint.profiles?.full_name ?? '—'}</p>
                </div>
                {complaint.due_at && (
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">SLA due</p>
                    <p className="text-slate-700">{formatDateTime(complaint.due_at)}</p>
                  </div>
                )}
                {complaint.assigned_by && (
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Assigned technician</p>
                    <p className="text-slate-700">
                      {complaint.assignments?.[0]?.profiles?.full_name ?? 'Not assigned'}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Photos */}
          {images.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Image className="w-4 h-4" /> Issue photos
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="grid grid-cols-2 gap-2 p-2">
                  {images.map(async (img: any, i: number) => {
                    const url = await getAttachmentUrl(img.storage_path);
                    return (
                      <div key={img.id} className="aspect-square rounded-lg overflow-hidden border border-slate-200 relative">
                        <img src={url ?? ''} alt="Issue" className="w-full h-full object-cover" />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" /> Timeline & work logs
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <div className="space-y-4">
                <TimelineItem
                  title="Complaint submitted"
                  time={formatDateTime(complaint.created_at)}
                  icon={Ticket}
                  color="primary"
                />
                {complaint.assignments?.[0] && (
                  <TimelineItem
                    title="Technician assigned"
                    time={formatDateTime(complaint.assignments[0].assigned_at)}
                    icon={User}
                    color="primary"
                  />
                )}
                {complaint.work_logs?.length && complaint.work_logs.map((w: any) => (
                  <TimelineItem key={w.id} title={w.action} time={formatDateTime(w.created_at)} icon={Image} color="slate" />
                ))}
                {complaint.resolved_at && (
                  <TimelineItem title="Complaint resolved" time={formatDateTime(complaint.resolved_at)} icon={CheckCircle2} color="success" />
                )}
                {complaint.closed_at && (
                  <TimelineItem title="Complaint closed" time={formatDateTime(complaint.closed_at)} icon={CheckCircle2} color="slate" />
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Resolution evidence */}
          {complaint.status === 'resolved' && resolutionPhotos.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Resolution evidence</CardTitle>
              </CardHeader>
              <CardContent className="p-3">
                <div className="grid grid-cols-2 gap-2">
                  {resolutionPhotos.map(async (img: any, i: number) => {
                    const url = await getAttachmentUrl(img.storage_path);
                    return (
                      <div key={img.id} className="aspect-square rounded-lg overflow-hidden border border-slate-200">
                        <img src={url ?? ''} alt="Resolution" className="w-full h-full object-cover" />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Confirm resolution */}
          {canConfirm && !existingFeedback && (
            <Card>
              <CardHeader>
                <CardTitle>Confirm resolution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600">Has the issue been fixed satisfactorily?</p>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((r) => (
                    <button
                      key={r}
                      onClick={() => setRating(r)}
                      className={`w-8 h-8 rounded-lg border text-center text-sm font-bold transition ${rating === r ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-slate-500 border-slate-200 hover:border-primary-500'}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <Textarea placeholder="Any comments about the resolution?" value={comment} onChange={(e) => setComment(e.target.value)} />
                <Button variant="success" onClick={handleConfirm} disabled={!rating}>
                  Confirm & submit feedback
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Feedback already submitted */}
          {existingFeedback && (
            <Card>
              <CardHeader>
                <CardTitle>Your feedback</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">★ {existingFeedback.rating}/5</span>
                  <p className="text-sm text-slate-600">{existingFeedback.comments ?? 'No comments'}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Reopen */}
          {canReopen && existingFeedback && (
            <Card>
              <CardHeader>
                <CardTitle>Reopen complaint</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-slate-600">Issue still persists? Reopen this complaint.</p>
                <Input placeholder="Reason for reopening..." />
                <Button variant="danger" size="sm" className="w-full">Reopen complaint</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );

  async function handleConfirm() {
    if (!rating) return;
    try {
      await submitFeedback({
        complaint_id: complaint.id,
        resident_id: profile!.id,
        rating,
        comments: comment || undefined,
      });
      toast.success('Feedback submitted — thank you!');
      setExistingFeedback({ rating, comments: comment || undefined });
    } catch (e: any) {
      toast.error(e.message || 'Failed to submit feedback');
    }
  }
}

function StatChip({ label, value, variant }: { label: string; value: string; variant: string }) {
  const variants: Record<string, string> = {
    default: 'bg-slate-100 text-slate-700 border border-slate-200',
    primary: 'bg-primary-100 text-primary-700 border border-primary-200',
    success: 'bg-green-100 text-green-700 border border-green-200',
    warning: 'bg-amber-100 text-amber-700 border border-amber-200',
    error: 'bg-red-100 text-red-700 border border-red-200',
    slate: 'bg-slate-200 text-slate-800 border border-slate-300',
  };
  return (
    <div className={`p-3 rounded-lg border ${variants[variant]}`}>
      <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium mb-1">{label}</p>
      <p className="text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function TimelineItem({ title, time, icon: Icon, color }: { title: string; time: string; icon: any; color: string }) {  const colorMap: Record<string, string> = {
    primary: 'text-primary-600', success: 'text-green-600', slate: 'text-slate-500', warning: 'text-amber-600',
  };
  return (
    <div className="flex items-start gap-3">
      <div className={`w-6 h-6 rounded-full ${colorMap[color]} text-white flex items-center justify-center flex-shrink-0`}>
        <Icon className="w-3 h-3" />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-900">{title}</p>
        <p className="text-xs text-slate-500">{time}</p>
      </div>
    </div>
  );
}
