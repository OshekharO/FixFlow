import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Bell } from 'lucide-react';

export default function TechnicianNotifications() {
  return (
    <div className="container-px mx-auto py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Notifications</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-4 h-4" /> Technician Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState title="No notifications" description="Assignment and job updates will appear here." />
        </CardContent>
      </Card>
    </div>
  );
}
