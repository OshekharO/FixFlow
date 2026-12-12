import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth, isPropertyAdmin, isTechnician, isResident, isSuperAdmin } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Ticket, User, Building2, BarChart3, ShieldAlert, Bell, LogOut, Settings, ChevronRight, X, Menu
} from 'lucide-react';
import { useEffect, useState } from 'react';

const navItems: { label: string; icon: any; roles: string[]; href: (role: string) => string }[] = [
  { label: 'Dashboard', icon: LayoutDashboard, roles: ['resident', 'property_admin', 'technician', 'super_admin'], href: (role) => {
      if (role === 'property_admin') return '/admin/dashboard';
      if (role === 'technician') return '/technician/dashboard';
      return '/resident/dashboard';
  } },
  { label: 'Complaints', icon: Ticket, roles: ['resident', 'property_admin', 'technician'], href: (role) => role === 'property_admin' ? '/admin/complaints' : '/resident/complaints' },
  { label: 'Jobs', icon: Ticket, roles: ['technician'], href: () => '/technician/jobs' },
  { label: 'Notifications', icon: Bell, roles: ['resident', 'property_admin'], href: () => '/resident/notifications' },
  { label: 'Notifications', icon: Bell, roles: ['technician'], href: () => '/technician/notifications' },
  { label: 'Notifications', icon: Bell, roles: ['property_admin', 'super_admin'], href: () => '/admin/notifications' },
  { label: 'Technicians', icon: User, roles: ['property_admin', 'super_admin'], href: () => '/admin/technicians' },
  { label: 'Residents', icon: User, roles: ['property_admin', 'super_admin'], href: () => '/admin/residents' },
  { label: 'Buildings', icon: Building2, roles: ['property_admin', 'super_admin'], href: () => '/admin/buildings' },
  { label: 'Units', icon: Building2, roles: ['property_admin', 'super_admin'], href: () => '/admin/units' },
  { label: 'Properties', icon: Building2, roles: ['property_admin', 'super_admin'], href: () => '/admin/properties' },
  { label: 'Categories', icon: LayoutDashboard, roles: ['property_admin', 'super_admin'], href: () => '/admin/categories' },
  { label: 'SLA Rules', icon: BarChart3, roles: ['property_admin', 'super_admin'], href: () => '/admin/sla-rules' },
  { label: 'Escalation Rules', icon: BarChart3, roles: ['property_admin', 'super_admin'], href: () => '/admin/escalation-rules' },
  { label: 'Recurring Issues', icon: BarChart3, roles: ['property_admin', 'super_admin'], href: () => '/admin/recurring-issues' },
  { label: 'Audit Logs', icon: BarChart3, roles: ['property_admin', 'super_admin'], href: () => '/admin/audit-logs' },
  { label: 'Analytics', icon: BarChart3, roles: ['property_admin', 'super_admin'], href: () => '/admin/analytics' },
  { label: 'Settings', icon: Settings, roles: ['property_admin', 'super_admin'], href: (role) => role === 'property_admin' ? '/admin/settings' : '/super-admin/settings' },
  { label: 'Organizations', icon: Building2, roles: ['super_admin'], href: () => '/super-admin/organizations' },
  { label: 'Platform Users', icon: User, roles: ['super_admin'], href: () => '/super-admin/users' },
];

export function Sidebar({ open = false, onClose }: { open?: boolean; onClose?: () => void }) {
  const { membership, signOut, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const role = membership?.role;

  const items = navItems.filter((i) => i.roles.includes(role || ''));

  return (
    <aside
      className={`fixed left-0 top-0 h-full w-64 bg-slate-900 text-white border-r border-slate-800 z-40 transform transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-primary-400 font-bold text-lg tracking-tighter">FIX</span>
          <span className="text-white font-semibold">Flow</span>
        </Link>
        <button onClick={onClose} className="md:hidden p-1 text-slate-300 hover:text-white" aria-label="Close menu">
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="mt-4 px-3 space-y-1">
        {items.map((item) => {
          const Active = item.icon;
          const href = typeof item.href === 'function' ? item.href(role || '') : item.href;
          const isActive = location.pathname === href;
          return (
            <Link
              key={item.label}
              to={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive ? 'bg-primary-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white',
              )}
            >
              <Active className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 w-full border-t border-slate-800 p-4">
        <div className="px-3">
          {user?.email && (
            <div className="text-xs text-slate-400 truncate mb-2">{user.email}</div>
          )}
          <button
            onClick={signOut}
            className="flex w-full items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

function cn(...classes: (string | undefined | null | boolean)[]) {
  return classes.filter(Boolean).join(' ');
}

export function Header({ title }: { title?: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="flex items-center justify-between h-14 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button className="md:hidden p-2 text-slate-600 hover:text-slate-900">
            <span className="w-6 h-0.5 bg-slate-900 mb-1.5 block"></span>
            <span className="w-6 h-0.5 bg-slate-900 mb-1.5 block"></span>
            <span className="w-6 h-0.5 bg-slate-900 block"></span>
          </button>
          {title && <h1 className="text-sm font-semibold text-slate-900">{title}</h1>}
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 text-slate-600 hover:text-slate-900">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-error"></span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 text-white rounded-lg shadow"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className="md:pl-64">
        {children}
      </div>
    </div>
  );
}
