import { Link } from 'react-router-dom';

export default function Contact() {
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
          <h2 className="text-3xl font-bold mb-6">Contact</h2>
          <p className="text-slate-600 mb-8">Get in touch with the FixFlow team.</p>
          <div className="p-6 rounded-lg border border-slate-200 bg-white">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input type="text" className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea rows={4} className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary-500" />
              </div>
              <button type="submit" className="ButtonInline">Send message</button>
            </form>
          </div>
          <p className="mt-6 text-xs text-slate-500">This is a demo project. No real company address, phone number or business registration details are provided.</p>
        </div>
      </section>
    </div>
  );
}

function ButtonInline({ children }: { children: React.ReactNode }) {
  return (
    <button className="inline-block px-4 py-2 rounded-md bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 transition">
      {children}
    </button>
  );
}
