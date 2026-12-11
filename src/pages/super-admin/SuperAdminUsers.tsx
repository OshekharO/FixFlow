import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, ShieldAlert } from 'lucide-react';

export default function SuperAdminUsers() {
  const users = [
    { name: 'Admin User', email: 'admin@greenview.in', role: 'property_admin', status: 'active' },
    { name: 'Resident One', email: 'resident@greenview.in', role: 'resident', status: 'active' },
    { name: 'Technician One', email: 'technician@greenview.in', role: 'technician', status: 'active' },
    { name: 'Super Admin', email: 'superadmin@fixflow.in', role: 'super_admin', status: 'active' },
  ];

  return (
    <div className="container-px mx-auto py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Platform Users</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-4 h-4" /> Users
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="pb-3 font-medium text-slate-900">Name</th>
                  <th className="pb-3 font-medium text-slate-900">Email</th>
                  <th className="pb-3 font-medium text-slate-900">Role</th>
                  <th className="pb-3 font-medium text-slate-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.email} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 text-sm text-slate-700">{u.name}</td>
                    <td className="py-3 text-sm text-slate-700">{u.email}</td>
                    <td className="py-3 text-sm">
                      <Badge status="primary">{u.role}</Badge>
                    </td>
                    <td className="py-3 text-sm">
                      <Badge status={u.status === 'active' ? 'success' : 'error'}>{u.status}</Badge>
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
