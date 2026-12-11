import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth, isPropertyAdmin, isTechnician, isResident, isSuperAdmin } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Ticket, User, Building2, BarChart3, ShieldAlert, Bell, LogOut, Settings, ChevronRight
} from 'lucide-react';
import { useEffect, useState } from 'react';

const navItems = [
  { label: 'Dashboard', href: '/resident/dashboard', icon: LayoutDashboard, roles: ['resident', 'property_admin', 'technician', 'super_admin'] },
  { label: 'Complaints', href: '/resident/complaints', icon: Ticket, roles: ['resident', 'property_admin', 'technician'] },
  { label: 'Jobs', href: '/technician/jobs', icon: Ticket, roles: ['technician'] },
  { label: 'Technicians', href: '/admin/technicians', icon: User, roles: ['property_admin'] },
  { label: 'Residents', href: '/admin/residents', icon: User, roles: ['property_admin'] },
  { label: 'Buildings', href: '/admin/buildings', icon: Building2, roles: ['property_admin'] },
  { label: 'Analytics', href: '/admin/analytics', icon: BarChart3, roles: ['property_admin', 'super_admin'] },
  { label: 'Settings', href: '/admin/settings', icon: Settings, roles: ['property_admin', 'super_admin'] },
];

export function Sidebar() {
  const { membership, signOut, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const role = membership?.role;

  const items = navItems.filter((i) => i.roles.includes(role || ''));

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 text-white border-r border-slate-800 z-40 transform transition-transform duration-300 -translate-x-full md:translate-x-0" data-collapsed={collapsed}>
      <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-primary-400 font-bold text-lg tracking-tighter">FIX</span>
          <span className="text-white font-semibold">Flow</span>
        </Link>
        <button onClick={() => setCollapsed(!collapsed)} className="md:hidden p-1">
          <span className="w-6 h-0.5 bg-white mb-1.5 block"></span>
          <span className="w-6 h-0.5 bg-white mb-1.5 block"></span>
          <span className="w-6 h-0.5 bg-white block"></span>
        </button>
      </div>

      <nav className="mt-4 px-3 space-y-1">
        {items.map((item) => {
          const Active = item.icon;
          const isActive = location.pathname.startsWith(item.href) && item.href !== '/resident/dashboard'
            ? location.pathname === item.href
            : location.pathname === item.href;
          return (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setCollapsed(false)}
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
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="md:pl-64">
        {children}
      </div>
    </div>
  );
}
