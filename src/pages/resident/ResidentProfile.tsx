import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { User, Mail, Phone, Building2, ShieldCheck } from 'lucide-react';

export default function ResidentProfile() {
  const { profile, membership } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container-px mx-auto py-8 max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Account details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <ProfileRow icon={User} label="Full name" value={profile?.full_name ?? '—'} />
          <ProfileRow icon={Mail} label="Email" value={profile?.email ?? '—'} />
          <ProfileRow icon={Phone} label="Phone" value={profile?.phone ?? '—'} />
          <ProfileRow icon={ShieldCheck} label="Role" value="Resident" />
          <ProfileRow icon={Building2} label="Property" value={membership?.organization_id ?? 'Not assigned'} />
        </CardContent>
      </Card>
    </div>
  );
}

function ProfileRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
        <p className="text-sm text-slate-900">{value}</p>
      </div>
    </div>
  );
}
