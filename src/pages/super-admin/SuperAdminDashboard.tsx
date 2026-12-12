import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building2, Users, ShieldAlert, Clock } from 'lucide-react';

export default function SuperAdminDashboard() {
  return (
    <div className="container-px mx-auto py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Super Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Organisations" value="1" icon={Building2} />
        <StatCard title="Properties" value="1" icon={Building2} />
        <StatCard title="Total Users" value="12" icon={Users} />
        <StatCard title="Active Organisations" value="1" variant="success" icon={ShieldAlert} />
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Organisations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between px-4 py-3 rounded-lg border border-slate-100 bg-white">
                <div>
                  <p className="text-sm font-medium text-slate-900">GreenView Property Management</p>
                  <p className="text-xs text-slate-500">greenview-residency</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge status="success">Active</Badge>
                  <Button variant="outline" size="sm">Manage</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, variant }: { title: string; value: number | string; icon: any; variant?: string }) {
  const border = variant === 'success' ? 'border-green-200' : 'border-slate-100';
  const text = variant === 'success' ? 'text-green-600' : 'text-slate-600';
  const iconBg = variant === 'success' ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-600';
  return (
    <Card className={`overflow-hidden ${border}`}>
      <CardContent className="pt-5">
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-xs font-medium uppercase tracking-wider ${text}`}>{title}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
          </div>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center {iconBg}">
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
