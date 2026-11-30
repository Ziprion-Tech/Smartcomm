import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import WebSCADA from './pages/WebSCADA';
import Trends from './pages/Trends';
import Alerts from './pages/Alerts';
import UserManagement from './pages/UserManagement';
import OrgSettings from './pages/OrgSettings';
import ShiftManagement from './pages/ShiftManagement';
import DataAcquisition from './pages/DataAcquisition';
import MasterSettings from './pages/MasterSettings';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="reports" element={<Reports />} />
        <Route path="web-scada" element={<WebSCADA />} />
        <Route path="trends" element={<Trends />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="data-acquisition" element={<DataAcquisition />} />
        <Route path="user-management" element={<UserManagement />} />
        <Route path="user-management/*" element={<UserManagement />} />
        <Route path="org-settings" element={<OrgSettings />} />
        <Route path="shift-management" element={<ShiftManagement />} />
        <Route path="master-settings" element={<MasterSettings />} />
        <Route path="billing" element={<Dashboard />} />
        <Route path="my-favourites" element={<Dashboard />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
