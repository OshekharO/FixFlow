import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Settings, ShieldCheck, Bell } from 'lucide-react';

export default function AdminSettings() {
  return (
    <div className="container-px mx-auto py-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-4 h-4" /> Property settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50">
            <h3 className="font-semibold text-slate-900 mb-2">Organisation</h3>
            <p className="text-sm text-slate-600">GreenView Property Management</p>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 bg-slate-50">
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">Email notifications</h3>
              <p className="text-sm text-slate-600">Send complaint updates via Resend</p>
            </div>
            <button className="relative w-10 h-5 rounded-full bg-slate-200 after:absolute after:left-1 after:top-1 after:w-3 after:h-3 after:bg-white after:rounded-full after:transition"></button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 bg-slate-50">
            <div>
              <h3 className="font-semibold text-slate-900 mb-1">SLA monitoring</h3>
              <p className="text-sm text-slate-600">Automatic overdue detection</p>
            </div>
            <button className="relative w-10 h-5 rounded-full bg-primary-600 after:absolute after:left-1 after:top-1 after:w-3 after:h-3 after:bg-white after:rounded-full after:transition"></button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
