import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-200 bg-white">
        <div className="container-px mx-auto flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-primary-600 font-bold text-lg tracking-tighter">FIX</span>
            <span className="text-slate-900 font-semibold">Flow</span>
          </Link>
          <Link to="/" className="ButtonInline">Back to home</Link>
        </div>
      </nav>

      <section className="px-4 py-20">
        <div className="container-px mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-6">About FixFlow</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            FixFlow is a Smart Maintenance Request Management and Resolution Automation System designed for
            residential societies, hostels, colleges, apartments and property managers.
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            Maintenance issues are often managed through phone calls, WhatsApp messages, registers and informal
            communication — creating lost complaints, unclear ownership and delayed resolution. FixFlow replaces
            this with a centralised platform where every complaint gets a ticket, an owner, a deadline and a
            verified resolution.
          </p>
          <div className="mt-10 p-6 rounded-lg border border-slate-200 bg-white">
            <h3 className="font-semibold text-slate-900 mb-3">Key capabilities</h3>
            <ul className="space-y-2 text-slate-600 text-sm leading-relaxed">
              <li>• Role-based access for residents, technicians, property admins and super admins</li>
              <li>• Row Level Security isolating each organisation's data</li>
              <li>• Configurable SLA rules with automatic escalation of overdue items</li>
              <li>• Optional transactional email via Resend</li>
              <li>• Resolution verification before closure</li>
              <li>• Analytics and recurring-issue detection</li>
            </ul>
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
