import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getEmailPreferences, updateEmailPreference, createEmailPreference } from '@/services/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, Mail } from 'lucide-react';
import { toast } from '@/components/ui/toast';

export default function AdminNotifications() {
  const { session } = useAuth();
  const [prefs, setPrefs] = useState<any>(null);

  useEffect(() => {
    load();
  }, [session?.user?.id]);

  async function load() {
    if (!session?.user?.id) return;
    try {
      let prefs = await getEmailPreferences(session.user.id);
      if (!prefs) {
        await createEmailPreference({ user_id: session.user.id });
        prefs = await getEmailPreferences(session.user.id);
      }
      setPrefs(prefs);
    } catch {
      // leave null
    }
  }

  async function toggleEmailEnabled() {
    if (!session?.user?.id || !prefs) return;
    try {
      await updateEmailPreference(session.user.id, { email_enabled: !prefs.email_enabled });
      await load();
      toast.success('Email enabled setting updated');
    } catch (e: any) {
      toast.error(e.message || 'Failed to update');
    }
  }

  async function toggleComplaintUpdates() {
    if (!session?.user?.id || !prefs) return;
    try {
      await updateEmailPreference(session.user.id, { complaint_updates_enabled: !prefs.complaint_updates_enabled });
      await load();
      toast.success('Complaint updates setting updated');
    } catch (e: any) {
      toast.error(e.message || 'Failed to update');
    }
  }

  return (
    <div className="container-px mx-auto py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Notification Settings</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-4 h-4" /> In-app notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-700">Complaint submitted</span>
              <span className="text-xs text-success font-medium">Enabled</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-700">Technician assigned</span>
              <span className="text-xs text-success font-medium">Enabled</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-700">Work started</span>
              <span className="text-xs text-success font-medium">Enabled</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-700">Complaint resolved</span>
              <span className="text-xs text-success font-medium">Enabled</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-700">SLA overdue</span>
              <span className="text-xs text-error font-medium">Enabled</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> Email notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-600">Optional transactional emails via Resend.</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-700">Email enabled</span>
              <Button variant="outline" size="sm" onClick={toggleEmailEnabled}>
                {prefs?.email_enabled ? 'Disable' : 'Enable'}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-700">Complaint updates</span>
              <Button variant="outline" size="sm" onClick={toggleComplaintUpdates}>
                {prefs?.complaint_updates_enabled ? 'Disable' : 'Enable'}
              </Button>
            </div>
            <p className="text-xs text-slate-500 mt-3">Email sending never blocks core complaint operations.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded border border-slate-100 bg-slate-50">
                <div>
                  <p className="text-sm text-slate-900">Complaint FX-2026-00042 resolved</p>
                  <p className="text-xs text-slate-500">2 hours ago</p>
                </div>
                <span className="text-xs text-success font-medium">Delivered</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded border border-slate-100 bg-slate-50">
                <div>
                  <p className="text-sm text-slate-900">Technician assigned to FX-2026-00041</p>
                  <p className="text-xs text-slate-500">5 hours ago</p>
                </div>
                <span className="text-xs text-success font-medium">Delivered</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
