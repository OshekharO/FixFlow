import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrganizations, getProperties, getAllUsers } from '@/services/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Users, ShieldAlert } from 'lucide-react';

export default function SuperAdminDashboard() {
  const [orgs, setOrgs] = useState<any[]>([]);
  const [stats, setStats] = useState<{ orgs: any[]; properties: any[]; users: any[] }>({ orgs: [], properties: [], users: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const [o, p, u] = await Promise.all([getOrganizations(), getProperties(), getAllUsers()]);
      setOrgs(o ?? []);
      setStats({ orgs: o ?? [], properties: p ?? [], users: u ?? [] });
    } catch {
      // leave empty
    } finally {
      setLoading(false);
    }
  }

  const activeOrgs = orgs.filter((o) => o.status === 'active').length;

  return (
    <div className="container-px mx-auto py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Super Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Organisations" value={orgs.length} icon={Building2} />
        <StatCard title="Properties" value={stats.properties.length} icon={Building2} />
        <StatCard title="Total Users" value={stats.users.length} icon={Users} />
        <StatCard title="Active Organisations" value={activeOrgs} variant="success" icon={ShieldAlert} />
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Organisations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {orgs.map((o) => (
                <div key={o.id} className="flex items-center justify-between px-4 py-3 rounded-lg border border-slate-100 bg-white">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{o.name}</p>
                    <p className="text-xs text-slate-500">{o.slug}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge status={o.status === 'active' ? 'success' : 'error'}>{o.status}</Badge>
                    <Link to="/admin/properties" className="text-sm text-primary-600 hover:underline">Manage</Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, variant }: { title: string; value: number; icon: any; variant?: string }) {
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
