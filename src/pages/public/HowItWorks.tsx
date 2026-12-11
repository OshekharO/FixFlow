import { Link } from 'react-router-dom';
import { Smartphone, HardHat, Monitor, CheckCircle2 } from 'lucide-react';

type Step = {
  step: string;
  title: string;
  desc: string;
  Icon: React.ComponentType<any>;
};

export default function HowItWorks() {
  const steps: Step[] = [
    { step: '1', title: 'Report an issue', desc: 'Resident submits a complaint with photos, category, priority and location. A ticket number is generated.', Icon: Smartphone },
    { step: '2', title: 'Technician assigned', desc: 'A property admin reviews and assigns the best-matched technician using the rule-based engine. SLA deadline is set.', Icon: HardHat },
    { step: '3', title: 'Track repair progress', desc: 'The technician logs work and updates status. Resident sees progress and remaining SLA time in real time.', Icon: Monitor },
    { step: '4', title: 'Confirm resolution', desc: 'Resident verifies the fix, confirms closure, and submits feedback and a rating.', Icon: CheckCircle2 },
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
            <h2 className="text-3xl font-bold mb-4">How it works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Four steps from report to verified resolution.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white font-bold mb-4">{s.step}</div>
                <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center mb-3">
                  <s.Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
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
