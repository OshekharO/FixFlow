import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
  Ticket, Building2, Users, ShieldCheck, Clock, Mail, BarChart3, CheckCircle2,
  AlertCircle, ArrowRight, Smartphone, HardHat, Wrench, Search, Monitor,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';

type Stat = { label: string; value: string | number; trend: string };
type FeatureCardProps = { icon: React.ComponentType<any>; title: string; desc: string };
type BenefitCardProps = { title: string; color: string; items: string[] };

export default function Landing() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Thanks! We will keep you posted on FixFlow updates.');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="container-px mx-auto flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-primary-600 font-bold text-lg tracking-tighter">FIX</span>
            <span className="text-slate-900 font-semibold">Flow</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link to="/features" className="hover:text-primary-600 transition">Features</Link>
            <Link to="/how-it-works" className="hover:text-primary-600 transition">How It Works</Link>
            <Link to="/about" className="hover:text-primary-600 transition">About</Link>
            <Link to="/contact" className="hover:text-primary-600 transition">Contact</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-primary-600">Login</Link>
            <a href="#" className="buttonInline">Get Started</a>
          </div>
          <button className="md:hidden p-2 text-slate-600">
            <span className="w-5 h-0.5 bg-slate-900 mb-1.5 block"></span>
            <span className="w-5 h-0.5 bg-slate-900 mb-1.5 block"></span>
            <span className="w-5 h-0.5 bg-slate-900 block"></span>
          </button>
        </div>
      </nav>

      <section className="relative px-4 py-20 sm:py-28 lg:py-36 overflow-hidden">
        <div className="container-px mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 mb-6">
                <span className="flex h-2 w-2 rounded-full bg-primary-500 animate-pulse"></span>
                Now supporting residential societies & hostels
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight">
                Maintenance issues, managed<span className="block text-primary-600"> from report to resolution.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                FixFlow helps property managers organise maintenance requests, assign technicians, track
                resolution deadlines and keep residents informed — all from one accountable platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" size="lg" asChild>
                  <Link to="/register">Get Started</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/features">Explore Features</Link>
                </Button>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>Free to start — ₹0 setup</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-slate-400" />
                  <span>Row Level Security on every table</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-slate-900/30 rounded-2xl blur-[40px]" />
              <DashboardPreview />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="container-px mx-auto py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Complaints tracked', value: '10K+', trend: '' },
              { label: 'SLA compliance', value: '94%', trend: '' },
              { label: 'Avg. assignment time', value: '2.1h', trend: '' },
              { label: 'Escalation monitoring', value: '24/7', trend: '' },
            ].map((s: Stat) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-primary-600">{s.value}</div>
                <div className="text-sm text-slate-500 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container-px mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why property management is broken</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Complaints get lost, accountability is unclear, and residents are left in the dark.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              ['Lost complaints', 'Phone calls, WhatsApp messages and paper registers have no trace. Issues are forgotten.'],
              ['No clear ownership', 'No defined responsibility or deadline for resolving each issue.'],
              ['No transparency', "Residents can't track status and technicians have no structured workload."],
              ['No SLA tracking', 'Overdue requests go undetected until a resident complains again.'],
            ].map((pair: string[], i) => (
              <div key={i} className="p-6 rounded-lg border border-slate-200 bg-white">
                <div className="flex gap-3 mb-4">
                  <AlertCircle className="w-6 h-6 text-red-500" />
                  <span className="font-semibold text-slate-900">{pair[0]}</span>
                </div>
                <p className="text-sm text-slate-600">{pair[1]}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <h2 className="text-3xl font-bold mb-4">How FixFlow fixes it</h2>
            <p className="text-slate-600 max-w-2xl mx-auto mb-10">Every complaint gets a ticket, an owner, a deadline, and a verified resolution.</p>
            <div className="grid md:grid-cols-3 gap-6">
              <FeatureCard icon={Ticket} title="Centralised tracking" desc="One ticket per issue with full history, from submission to closure." />
              <FeatureCard icon={ShieldCheck} title="SLA deadlines" desc="Resolution deadlines calculated per priority; overdue items auto-flagged." />
              <FeatureCard icon={Users} title="Smart assignment" desc="Rule-based technician matching by skill, availability and workload." />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 bg-slate-50">
        <div className="container-px mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How it works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Four steps from report to verified resolution.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Report an issue', desc: 'Resident submits a complaint with photos, category and location.', icon: Smartphone },
              { step: '2', title: 'Technician assigned', desc: 'Admin assigns the best-matched technician; SLA deadline is set.', icon: HardHat },
              { step: '3', title: 'Track progress', desc: 'Technician logs work; resident sees status updates in real time.', icon: Monitor },
              { step: '4', title: 'Confirm resolution', desc: 'Resident verifies the fix and rates the experience.', icon: CheckCircle2 },
            ].map((item: { step: string; title: string; desc: string; icon: React.ComponentType<any> }) => (
              <div key={item.step} className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white font-bold mb-4">{item.step}</div>
                <div className="w-10 h-10 text-slate-400 mb-3"><item.icon className="w-5 h-5" /></div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container-px mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Built for accountability</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Everything a property team needs to run maintenance operations.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'Centralised complaint management',
              'Smart technician assignment',
              'SLA deadline tracking',
              'Automatic escalation',
              'Real-time status updates',
              'Email notifications',
              'Resolution verification',
              'Maintenance analytics',
              'Recurring issue detection',
            ].map((title: string, i) => (
              <div key={i} className="p-6 rounded-lg border border-slate-200 bg-white hover:border-primary-300 transition">
                <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600">Professional property maintenance capability.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 bg-slate-50 border-y border-slate-200">
        <div className="container-px mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Dashboard preview</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">The same design system powers every role-specific dashboard.</p>
          </div>
          <DashboardPreview className="mx-auto max-w-5xl" />
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="container-px mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <BenefitCard title="For Residents" color="primary" items={['Submit complaints with photos', 'Track status in real time', 'Confirm resolution & rate', 'In-app & email updates']} />
            <BenefitCard title="For Technicians" color="success" items={['View assigned jobs', 'Accept/decline with reason', 'Log work & upload evidence', 'Mark resolved']} />
            <BenefitCard title="For Property Admins" color="warning" items={['Assign & prioritize', 'Monitor SLA & overdue', 'View analytics & recurring issues', 'Full audit trail']} />
          </div>
        </div>
      </section>

      <section className="px-4 py-20 bg-slate-900 text-white">
        <div className="container-px mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Bring accountability to property maintenance.</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8">Start managing maintenance requests with transparency, deadlines and verified resolution.</p>
          <a href="#" className="buttonInline">Get Started</a>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="container-px mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
            <div className="flex items-center gap-2">
              <span className="text-primary-600 font-bold text-lg tracking-tighter">FIX</span>
              <span className="text-slate-900 font-semibold">Flow</span>
            </div>
            <p className="text-sm text-slate-500">FixFlow is a demo project for property maintenance management.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-slate-600 mb-10">
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
              <ul className="space-y-2">
                <li><Link to="/features" className="hover:text-primary-600">Features</Link></li>
                <li><Link to="/how-it-works" className="hover:text-primary-600">How It Works</Link></li>
                <li><Link to="/about" className="hover:text-primary-600">About</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link to="/privacy" className="hover:text-primary-600">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-primary-600">Terms</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Contact</h4>
              <ul className="space-y-2">
                <li><Link to="/contact" className="hover:text-primary-600">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Platform</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-primary-600">Supabase</a></li>
                <li><a href="#" className="hover:text-primary-600">Resend</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-100 pt-8 text-xs text-slate-400 text-center">
            FixFlow. No real company address, phone or registration details used — demo project.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: FeatureCardProps) {
  return (
    <div className="p-6 rounded-lg border border-slate-200 bg-white">
      <div className="w-10 h-10 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-4">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function BenefitCard({ title, color, items }: BenefitCardProps) {
  return (
    <div className="p-6 rounded-lg border border-slate-200 bg-white">
      <h3 className="font-semibold text-slate-900 mb-4">{title}</h3>
      <ul className="space-y-3 text-sm text-slate-600">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DashboardPreview({ className }: { className?: string }) {
  const stats: Stat[] = [
    { label: 'Total Complaints', value: '124', trend: '+12%' },
    { label: 'In Progress', value: '18', trend: '-3%' },
    { label: 'Overdue', value: '4', trend: '+1' },
  ];
  const complaints = [
    { ticket: 'FX-2026-00042', title: 'Leaking kitchen tap', status: 'In Progress', priority: 'High' },
    { ticket: 'FX-2026-00041', title: 'Lift not responding', status: 'Assigned', priority: 'Critical' },
    { ticket: 'FX-2026-00040', title: 'Corridor light flickering', status: 'Resolved', priority: 'Medium' },
  ];

  return (
    <div className={cn('rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden', className)}>
      <div className="border-b border-slate-100 bg-slate-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-primary-600 font-bold text-xs tracking-tighter">FIX</span>
          <span className="text-slate-900 font-semibold text-xs">Flow</span>
        </div>
        <Badge status="success">Online</Badge>
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-4 rounded-xl border border-slate-100 bg-white">
            <p className="text-xs text-slate-500 mb-1">{s.label}</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-slate-900">{s.value}</span>
              <span className="text-xs text-green-600 font-medium">{s.trend}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-900 text-sm">Recent Complaints</h3>
          <span className="text-xs text-slate-500">View all</span>
        </div>
        <div className="space-y-3">
          {complaints.map((c) => (
            <div key={c.ticket} className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-100 bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="text-xs font-mono text-slate-500">{c.ticket}</div>
                <div className="text-sm text-slate-700">{c.title}</div>
              </div>
              <div className="flex items-center gap-3">
                <Badge status={c.status === 'Resolved' ? 'success' : c.status === 'Critical' ? 'error' : 'primary'}>
                  {c.status}
                </Badge>
                <Badge status={c.priority === 'Critical' ? 'error' : c.priority === 'High' ? 'warning' : 'default'}>
                  {c.priority}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Badge({ status, children }: { status: string; children?: React.ReactNode }) {
  const variants: Record<string, string> = {
    success: 'bg-green-100 text-green-700 border border-green-200',
    error: 'bg-red-100 text-red-700 border border-red-200',
    warning: 'bg-amber-100 text-amber-700 border border-amber-200',
    primary: 'bg-primary-100 text-primary-700 border border-primary-200',
    default: 'bg-slate-100 text-slate-700 border border-slate-200',
  };
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold', variants[status] ?? variants.default)}>
      {children ?? status}
    </span>
  );
}

function cn(...classes: (string | undefined | null | boolean)[]) {
  return classes.filter(Boolean).join(' ');
}
