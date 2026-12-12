import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { MainLayout } from '@/components/layout/main-layout';

// Public pages
import Landing from '@/pages/public/Landing';
import Features from '@/pages/public/Features';
import HowItWorks from '@/pages/public/HowItWorks';
import About from '@/pages/public/About';
import Contact from '@/pages/public/Contact';
import Privacy from '@/pages/public/Privacy';
import Terms from '@/pages/public/Terms';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import ResetPassword from '@/pages/auth/ResetPassword';

// Resident pages
import ResidentDashboard from '@/pages/resident/ResidentDashboard';
import ResidentComplaints from '@/pages/resident/ResidentComplaints';
import NewComplaint from '@/pages/resident/NewComplaint';
import ComplaintDetail from '@/pages/resident/ComplaintDetail';
import ResidentNotifications from '@/pages/resident/ResidentNotifications';
import ResidentProfile from '@/pages/resident/ResidentProfile';

// Technician pages
import TechnicianDashboard from '@/pages/technician/TechnicianDashboard';
import TechnicianJobs from '@/pages/technician/TechnicianJobs';
import TechnicianJobDetail from '@/pages/technician/TechnicianJobDetail';
import TechnicianHistory from '@/pages/technician/TechnicianHistory';
import TechnicianNotifications from '@/pages/technician/TechnicianNotifications';
import TechnicianProfile from '@/pages/technician/TechnicianProfile';

// Admin pages
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminComplaints from '@/pages/admin/AdminComplaints';
import AdminComplaintDetail from '@/pages/admin/AdminComplaintDetail';
import AdminTechnicians from '@/pages/admin/AdminTechnicians';
import AdminResidents from '@/pages/admin/AdminResidents';
import AdminProperties from '@/pages/admin/AdminProperties';
import AdminBuildings from '@/pages/admin/AdminBuildings';
import AdminUnits from '@/pages/admin/AdminUnits';
import AdminCategories from '@/pages/admin/AdminCategories';
import AdminSlaRules from '@/pages/admin/AdminSlaRules';
import AdminEscalationRules from '@/pages/admin/AdminEscalationRules';
import AdminAnalytics from '@/pages/admin/AdminAnalytics';
import AdminRecurringIssues from '@/pages/admin/AdminRecurringIssues';
import AdminNotifications from '@/pages/admin/AdminNotifications';
import AdminAuditLogs from '@/pages/admin/AdminAuditLogs';
import AdminSettings from '@/pages/admin/AdminSettings';

// Super Admin pages
import SuperAdminDashboard from '@/pages/super-admin/SuperAdminDashboard';
import SuperAdminOrganizations from '@/pages/super-admin/SuperAdminOrganizations';
import SuperAdminUsers from '@/pages/super-admin/SuperAdminUsers';
import SuperAdminSettings from '@/pages/super-admin/SuperAdminSettings';

function defaultDashboardPath(role: string): string {
  switch (role) {
    case 'super_admin':
      return '/super-admin/dashboard';
    case 'property_admin':
      return '/admin/dashboard';
    case 'technician':
      return '/technician/dashboard';
    default:
      return '/resident/dashboard';
  }
}

function RequireAuth({ allowedRoles }: { allowedRoles?: string[] }) {
  const { session, membership, loading } = useAuth();
  if (loading) return null;
  if (!session) return <Navigate to="/login" replace />;
  if (allowedRoles) {
    if (!membership) return null;
    if (!allowedRoles.includes(membership.role)) {
      return <Navigate to={defaultDashboardPath(membership.role)} replace />;
    }
  }
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
}

function RoleRedirect() {
  const { session, membership, loading } = useAuth();
  if (loading) return null;
  if (!session) return <Navigate to="/login" replace />;
  if (!membership) return null;
  const role = membership.role;
  if (role === 'super_admin') return <Navigate to="/super-admin/dashboard" replace />;
  if (role === 'property_admin') return <Navigate to="/admin/dashboard" replace />;
  if (role === 'technician') return <Navigate to="/technician/dashboard" replace />;
  return <Navigate to="/resident/dashboard" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/features" element={<Features />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Resident */}
          <Route path="/resident/*" element={<RequireAuth allowedRoles={['resident']} />}>
            <Route path="dashboard" element={<ResidentDashboard />} />
            <Route path="complaints" element={<ResidentComplaints />} />
            <Route path="complaints/new" element={<NewComplaint />} />
            <Route path="complaints/:id" element={<ComplaintDetail />} />
            <Route path="notifications" element={<ResidentNotifications />} />
            <Route path="profile" element={<ResidentProfile />} />
          </Route>

          {/* Technician */}
          <Route path="/technician/*" element={<RequireAuth allowedRoles={['technician']} />}>
            <Route path="dashboard" element={<TechnicianDashboard />} />
            <Route path="jobs" element={<TechnicianJobs />} />
            <Route path="jobs/:id" element={<TechnicianJobDetail />} />
            <Route path="history" element={<TechnicianHistory />} />
            <Route path="notifications" element={<TechnicianNotifications />} />
            <Route path="profile" element={<TechnicianProfile />} />
          </Route>

          {/* Admin */}
          <Route path="/admin/*" element={<RequireAuth allowedRoles={['property_admin', 'super_admin']} />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="complaints" element={<AdminComplaints />} />
            <Route path="complaints/:id" element={<AdminComplaintDetail />} />
            <Route path="technicians" element={<AdminTechnicians />} />
            <Route path="residents" element={<AdminResidents />} />
            <Route path="properties" element={<AdminProperties />} />
            <Route path="buildings" element={<AdminBuildings />} />
            <Route path="units" element={<AdminUnits />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="sla-rules" element={<AdminSlaRules />} />
            <Route path="escalation-rules" element={<AdminEscalationRules />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="recurring-issues" element={<AdminRecurringIssues />} />
            <Route path="notifications" element={<AdminNotifications />} />
            <Route path="audit-logs" element={<AdminAuditLogs />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Super Admin */}
          <Route path="/super-admin/*" element={<RequireAuth allowedRoles={['super_admin']} />}>
            <Route path="dashboard" element={<SuperAdminDashboard />} />
            <Route path="organizations" element={<SuperAdminOrganizations />} />
            <Route path="organizations/:id" element={<SuperAdminOrganizations />} />
            <Route path="users" element={<SuperAdminUsers />} />
            <Route path="settings" element={<SuperAdminSettings />} />
          </Route>

          {/* Root redirect */}
          <Route path="/dashboard" element={<RoleRedirect />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
