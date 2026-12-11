import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, User, Clock } from 'lucide-react';

export default function AdminAuditLogs() {
  const logs = [
    { actor: 'admin@greenview.in', action: 'Complaint created', entity: 'Complaint FX-2026-00042', time: '2 hours ago' },
    { actor: 'technician@greenview.in', action: 'Work started', entity: 'Complaint FX-2026-00041', time: '4 hours ago' },
    { actor: 'admin@greenview.in', action: 'Technician assigned', entity: 'Complaint FX-2026-00041', time: '6 hours ago' },
    { actor: 'resident@greenview.in', action: 'Complaint submitted', entity: 'Complaint FX-2026-00040', time: '1 day ago' },
    { actor: 'admin@greenview.in', action: 'SLA rule updated', entity: 'High priority SLA', time: '2 days ago' },
  ];

  return (
    <div className="container-px mx-auto py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Audit Logs</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4" /> Security audit trail
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="pb-3 font-medium text-slate-900">Actor</th>
                  <th className="pb-3 font-medium text-slate-900">Action</th>
                  <th className="pb-3 font-medium text-slate-900">Entity</th>
                  <th className="pb-3 font-medium text-slate-900 text-right">Time</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((l) => (
                  <tr key={`${l.action}-${l.time}`} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 text-sm text-slate-700">
                      <div className="flex items-center gap-2">
                        <User className="w-3 h-3 text-slate-400" />
                        {l.actor}
                      </div>
                    </td>
                    <td className="py-3 text-sm text-slate-700">{l.action}</td>
                    <td className="py-3 text-sm text-slate-700">{l.entity}</td>
                    <td className="py-3 text-sm text-slate-500 text-right">{l.time}</td>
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
