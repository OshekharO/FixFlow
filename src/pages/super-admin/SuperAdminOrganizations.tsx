import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, User, ShieldAlert } from 'lucide-react';

export default function SuperAdminOrganizations() {
  const orgs = [
    { id: '1', name: 'GreenView Property Management', slug: 'greenview-residency', status: 'active', properties: 1, users: 12 },
  ];

  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Organisations</h1>
          <p className="text-slate-600">Manage platform organisations</p>
        </div>
        <Button variant="primary">Add Organisation</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Organisations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="pb-3 font-medium text-slate-900">Name</th>
                  <th className="pb-3 font-medium text-slate-900">Slug</th>
                  <th className="pb-3 font-medium text-slate-900">Properties</th>
                  <th className="pb-3 font-medium text-slate-900">Users</th>
                  <th className="pb-3 font-medium text-slate-900">Status</th>
                  <th className="pb-3 font-medium text-slate-900 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {orgs.map((o) => (
                  <tr key={o.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 text-sm text-slate-700">{o.name}</td>
                    <td className="py-3 text-sm text-slate-700">{o.slug}</td>
                    <td className="py-3 text-sm text-slate-700">{o.properties}</td>
                    <td className="py-3 text-sm text-slate-700">{o.users}</td>
                    <td className="py-3 text-sm">
                      <Badge status={o.status === 'active' ? 'success' : 'error'}>{o.status}</Badge>
                    </td>
                    <td className="py-3 text-right">
                      <Button variant="outline" size="sm">Manage</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
