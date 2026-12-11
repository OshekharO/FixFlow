import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3, AlertTriangle, Users, Clock } from 'lucide-react';

export default function AdminAnalytics() {
  return (
    <div className="container-px mx-auto py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Analytics & Reports</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <AnalyticsCard icon={BarChart3} title="Complaints by Status" value="124" subtitle="Last 30 days" />
        <AnalyticsCard icon={AlertTriangle} title="Overdue Complaints" value="6" subtitle="Needs attention" />
        <AnalyticsCard icon={Users} title="Technician Workload" value="4.2" subtitle="Avg jobs/tech" />
        <AnalyticsCard icon={Clock} title="Avg Resolution Time" value="18.4h" subtitle="SLA compliant" />
      </div>

      <div className="mt-8 grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Complaints by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <div className="flex items-center justify-center h-full text-slate-400 text-sm">
                Recharts chart placeholder — connect analytics data source
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Monthly Complaint Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <div className="flex items-center justify-center h-full text-slate-400 text-sm">
                Recharts chart placeholder — connect analytics data source
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-4 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-slate-500 uppercase">Date range</label>
              <select className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>Last 6 months</option>
                <option>Last year</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-slate-500 uppercase">Property</label>
              <select className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>All properties</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-slate-500 uppercase">Category</label>
              <select className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>All categories</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-slate-500 uppercase">Status</label>
              <select className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option>All statuses</option>
              </select>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function AnalyticsCard({ icon: Icon, title, value, subtitle }: { icon: any; title: string; value: string | number; subtitle: string }) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{title}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
            <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
            <Icon className="w-5 h-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
