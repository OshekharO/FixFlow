import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getNotifications, markNotificationRead } from '@/services/complaints';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Bell, Ticket, ArrowRight } from 'lucide-react';
import { relativeTime } from '@/lib/utils';

export default function ResidentNotifications() {
  const { profile } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile) return;
    load();
  }, [profile]);

  async function load() {
    try {
      const data = await getNotifications(profile!.id);
      setNotifications(data ?? []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }

  async function markRead(id: string) {
    await markNotificationRead(id);
    setNotifications((cur) => cur.map((n) => n.id === id ? { ...n, is_read: true } : n));
  }

  const unread = notifications.filter((n) => !n.is_read).length;

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
          <p className="text-slate-600">Your activity feed</p>
        </div>
        {unread > 0 && (
          <Button variant="outline" size="sm" onClick={() => {
            notifications.forEach((n) => n.is_read === false && markRead(n.id));
          }}>
            Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="p-8">Loading...</div>
        ) : notifications.length === 0 ? (
          <EmptyState
            title="No notifications"
            description="You'll see updates here when your complaints change status."
          />
        ) : (
          notifications.map((n) => (
            <div key={n.id} className={`flex items-start gap-3 p-4 rounded-lg border border-slate-100 bg-white ${!n.is_read ? 'bg-primary-50 border-primary-100' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${!n.is_read ? 'bg-primary-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                <Bell className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-900">{n.title}</div>
                <div className="text-sm text-slate-600 mt-1">{n.message}</div>
                <div className="text-xs text-slate-400 mt-2">{relativeTime(n.created_at)}</div>
              </div>
              {n.complaint_id && (
                <Button variant="outline" size="sm" onClick={() => markRead(n.id)}>
                  View complaint <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
