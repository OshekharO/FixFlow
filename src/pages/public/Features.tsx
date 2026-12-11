import { Link } from 'react-router-dom';
import {
  Ticket, Building2, ShieldCheck, Clock, Mail, BarChart3, CheckCircle2,
  Wrench, HardHat, AlertCircle, Bell,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type Feature = {
  title: string;
  desc: string;
  Icon: React.ComponentType<any>;
};

const ICONS: Record<string, React.ComponentType<any>> = {
  Ticket, Building2, ShieldCheck, Clock, Mail, BarChart3, CheckCircle2,
  Wrench, HardHat, AlertCircle, Bell,
};

export default function Features() {
  const features: Feature[] = [
    { title: 'Centralised complaint management', desc: 'Every issue becomes a tracked ticket with full history — never lost, never forgotten.', Icon: Ticket },
    { title: 'Smart technician assignment', desc: 'Rule-based matching by skill, availability and current workload.', Icon: HardHat },
    { title: 'SLA deadline tracking', desc: 'Configurable deadlines per priority with real-time remaining-time display.', Icon: Clock },
    { title: 'Automatic escalation', desc: 'Overdue unresolved complaints trigger admin alerts and escalation events.', Icon: AlertCircle },
    { title: 'Real-time status updates', desc: 'Residents and admins see status changes as they happen via Realtime.', Icon: Bell },
    { title: 'Email notifications', desc: 'Optional transactional emails at each lifecycle stage via Resend.', Icon: Mail },
    { title: 'Resolution verification', desc: 'Resident confirms the fix before a complaint is closed.', Icon: CheckCircle2 },
    { title: 'Maintenance analytics', desc: 'Charts for status, category, priority, SLA compliance and workload.', Icon: BarChart3 },
    { title: 'Recurring issue detection', desc: 'Rule-based flagging of repeated problems in the same building/area.', Icon: Building2 },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="container-px mx-auto flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-primary-600 font-bold text-lg tracking-tighter">FIX</span>
            <span className="text-slate-900 font-semibold">Flow</span>
          </Link>
          <button className="ButtonInline">Back to home</button>
        </div>
      </nav>

      <section className="px-4 py-20">
        <div className="container-px mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Features</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Everything a property team needs to run maintenance operations with accountability.</p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="p-6 rounded-lg border border-slate-200 bg-white hover:border-primary-300 transition">
                <div className="w-10 h-10 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4 group-hover:bg-primary-600 group-hover:text-white transition">
                  <f.Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ButtonInline({ children }: { children: React.ReactNode }) {
  return (
    <a className="inline-block px-4 py-2 rounded-md bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition">
      {children}
    </a>
  );
}
