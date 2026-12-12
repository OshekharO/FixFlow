import { useEffect, useState } from 'react';
import { getAuditLogs } from '@/services/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldAlert, User } from 'lucide-react';

export default function AdminAuditLogs() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await getAuditLogs();
      setLogs(data ?? []);
    } catch {
      // leave empty
    } finally {
      setLoading(false);
    }
  }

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
          {loading ? (
            <div className="p-8 text-slate-500">Loading...</div>
          ) : (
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
                  {logs.map((l, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 text-sm text-slate-700">
                        <div className="flex items-center gap-2">
                          <User className="w-3 h-3 text-slate-400" />
                          {l.profiles?.full_name ?? l.actor_id ?? '—'}
                        </div>
                      </td>
                      <td className="py-3 text-sm text-slate-700">{l.action}</td>
                      <td className="py-3 text-sm text-slate-700">{l.entity_id ?? l.entity_type ?? '—'}</td>
                      <td className="py-3 text-sm text-slate-500 text-right">
                        {l.created_at ? new Date(l.created_at).toLocaleString() : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
