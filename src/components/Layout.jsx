import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Users, Building2, Clock, FileBarChart,
  Monitor, TrendingUp, Bell, Settings, LogOut, Menu, X,
  ChevronDown, Zap, User, Database, ChevronRight
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/web-scada', label: 'Web SCADA', icon: Monitor },
  { path: '/reports', label: 'Reports', icon: FileBarChart },
  { path: '/trends', label: 'Trends', icon: TrendingUp },
  { path: '/alerts', label: 'Alert Notifications', icon: Bell },
  { path: '/data-acquisition', label: 'Data Acquisition', icon: Database },
  { path: '/user-management', label: 'User Management', icon: Users },
  { path: '/org-settings', label: 'Organisation Settings', icon: Building2 },
  { path: '/shift-management', label: 'Shift Management', icon: Clock },
  { path: '/master-settings', label: 'Master Settings', icon: Settings },
];

const settingsNav = [
  { path: '/user-management/users', label: 'User List' },
  { path: '/user-management/work-groups', label: 'Work Groups' },
  { path: '/user-management/access-levels', label: 'Access Levels' },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedMenus, setExpandedMenus] = useState({});
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = (path) => {
    setExpandedMenus(prev => ({ ...prev, [path]: !prev[path] }));
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <Zap className="logo-icon" size={28} />
            <span className="logo-text">SmartComm EMS</span>
          </div>
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <div key={item.path} className="nav-item-container">
              <NavLink
                to={item.path}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                onClick={() => item.children && toggleMenu(item.path)}
              >
                <item.icon size={20} />
                <span className="nav-label">{item.label}</span>
                {item.children && (
                  <ChevronDown
                    size={16}
                    className={`nav-arrow ${expandedMenus[item.path] ? 'expanded' : ''}`}
                  />
                )}
              </NavLink>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`main-content ${sidebarOpen ? '' : 'sidebar-closed'}`}>
        {/* Header */}
        <header className="app-header">
          <div className="header-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu size={24} />
            </button>
            <h2 className="page-title">SmartComm EMS Cloud</h2>
          </div>
          <div className="header-right">
            <div className="header-notifications">
              <button className="notification-btn">
                <Bell size={20} />
                <span className="notification-badge">3</span>
              </button>
            </div>
            <div className="header-user">
              <div className="user-avatar">
                <User size={20} />
              </div>
              <div className="user-info">
                <span className="user-name">{user?.name || 'Guest'}</span>
                <span className="user-role">{user?.role || 'User'}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
