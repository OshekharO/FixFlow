import { Link } from 'react-router-dom';

export default function Privacy() {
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
        <div className="container-px mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold mb-6">Privacy Policy</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            FixFlow is a demonstration project for property maintenance management. This privacy policy explains
            how user information is handled in the demo environment.
          </p>
          <h3 className="text-xl font-semibold mb-3">Information we collect</h3>
          <ul className="list-disc list-inside text-slate-600 space-y-2 mb-6">
            <li>Account information (name, email) provided during registration.</li>
            <li>Maintenance complaints and associated photos you submit.</li>
            <li>Work logs, status changes and resolution evidence.</li>
          </ul>
          <h3 className="text-xl font-semibold mb-3">Data isolation</h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Each organisation's data is isolated using Row Level Security. Users can only access data belonging to
            their authorised property/organisation.
          </p>
          <h3 className="text-xl font-semibold mb-3">Emails</h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Transactional emails are optional and sent via Resend. Email sending never blocks core complaint
            operations.
          </p>
          <p className="text-xs text-slate-500 mt-10">This is a demo project. No real personal data should be submitted.</p>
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
