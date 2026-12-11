import { Link } from 'react-router-dom';

export default function Terms() {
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
          <h2 className="text-3xl font-bold mb-6">Terms of Service</h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            FixFlow is a demonstration project for an MCA major project. Use of this platform is subject to the
            following terms.
          </p>
          <h3 className="text-xl font-semibold mb-3">Demo use only</h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            FixFlow is provided as-is for academic demonstration. It is not a production property-management
            service and should not be used to manage real maintenance issues or store sensitive data.
          </p>
          <h3 className="text-xl font-semibold mb-3">Accounts</h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Users are responsible for their account credentials. Roles are assigned server-side; users cannot
            self-assign privileged roles.
          </p>
          <h3 className="text-xl font-semibold mb-3">Emails</h3>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Transactional emails are optional. Email delivery depends on third-party (Resend) configuration and
            may not be available in all environments.
          </p>
          <p className="text-xs text-slate-500 mt-10">Demo credentials are development-only.</p>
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
