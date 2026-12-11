import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Ticket, Clock } from 'lucide-react';

export default function TechnicianHistory() {
  return (
    <div className="container-px mx-auto py-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Job History</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Ticket className="w-4 h-4" /> Completed Jobs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            title="No job history"
            description="Your completed jobs will appear here."
            action={<Button variant="outline" asChild><Link to="/technician/jobs">View jobs</Link></Button>}
          />
        </CardContent>
      </Card>
    </div>
  );
}
