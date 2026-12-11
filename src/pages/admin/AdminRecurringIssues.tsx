import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Clock, RefreshCw } from 'lucide-react';

export default function AdminRecurringIssues() {
  return (
    <div className="container-px mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Recurring Issues</h1>
          <p className="text-slate-600">Rule-based detection of repeated maintenance problems</p>
        </div>
        <Button variant="outline" size="sm">
          <RefreshCw className="w-3 h-3 mr-1" /> Re-run detection
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Flagged recurring issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                  <th className="pb-3 font-medium text-slate-900">Category</th>
                  <th className="pb-3 font-medium text-slate-900">Building / Location</th>
                  <th className="pb-3 font-medium text-slate-900">Occurrences</th>
                  <th className="pb-3 font-medium text-slate-900">Detected</th>
                  <th className="pb-3 font-medium text-slate-900">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 text-sm text-slate-700">Plumbing</td>
                  <td className="py-3 text-sm text-slate-700">Tower A, 3rd floor</td>
                  <td className="py-3 text-sm text-slate-700 font-medium">7</td>
                  <td className="py-3 text-sm text-slate-500">2 days ago</td>
                  <td className="py-3 text-sm">
                    <Badge status="warning">Under review</Badge>
                  </td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 text-sm text-slate-700">Electrical</td>
                  <td className="py-3 text-sm text-slate-700">Tower B, lobby</td>
                  <td className="py-3 text-sm text-slate-700 font-medium">5</td>
                  <td className="py-3 text-sm text-slate-500">5 days ago</td>
                  <td className="py-3 text-sm">
                    <Badge status="success">Investigated</Badge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Detection rule</CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <div className="flex items-center gap-3 p-4 rounded-lg border border-slate-200 bg-slate-50">
              <Clock className="w-5 h-5 text-slate-600" />
              <div>
                <p className="text-sm text-slate-900">5+ complaints of the same category</p>
                <p className="text-xs text-slate-500">within the same building/property in a rolling 7-day period</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 mt-3">
              This is a transparent rule-based mechanism — not machine learning or predictive AI.
            </p>
          </CardContent>
        </Card>
      </div>
  );
}
