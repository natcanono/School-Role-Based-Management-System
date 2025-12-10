import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../../utils/auth';

export default function AdminNavbar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(sessionStorage.getItem('user') || '{}');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: '📊' },
    { label: 'User Management', path: '/admin/users', icon: '👥' },
    { label: 'Classes', path: '/admin/classes', icon: '📚' },
    { label: 'Role Management', path: '/admin/roles', icon: '🔐' },
    { label: 'System Logs', path: '/admin/logs', icon: '📋' },
    { label: 'Reports', path: '/admin/reports', icon: '📈' },
    { label: 'Chatbot Management', path: '/admin/chatbot', icon: '🤖' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen bg-slate-100">
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-linear-to-b from-red-900 to-red-800 shadow-2xl transition-all duration-300 fixed h-screen flex flex-col z-40 overflow-y-auto`}
      >
        {/* Logo Section */}
        <div className="p-4 border-b border-red-700 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${!isSidebarOpen && 'justify-center w-full'}`}>
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
              <span className="text-red-900 font-bold text-xl">S</span>
            </div>
            {isSidebarOpen && (
              <div>
                <h1 className="text-white font-bold text-lg">Syncademy</h1>
                <p className="text-red-100 text-xs">Admin Panel</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-3 py-6 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 whitespace-nowrap ${
                isActive(item.path)
                  ? 'bg-white text-red-900 font-bold shadow-lg'
                  : 'text-red-100 hover:bg-red-700 font-medium'
              }`}
              title={!isSidebarOpen ? item.label : ''}
            >
              <span className="text-xl shrink-0">{item.icon}</span>
              {isSidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Profile Section */}
        <div className="border-t border-red-700 p-4 space-y-3">
          {/* Notifications */}
          <button className="relative w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-100 hover:bg-red-700 transition-colors duration-200">
            <span className="text-xl shrink-0">🔔</span>
            {isSidebarOpen && <span className="text-sm font-medium">Notifications</span>}
            <span className="absolute top-2 right-2 bg-yellow-400 text-red-900 text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
              3
            </span>
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-100 hover:bg-red-700 transition-colors duration-200"
              title={!isSidebarOpen ? user.fullname : ''}
            >
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-red-900 shrink-0">
                {user?.fullname?.charAt(0).toUpperCase()}
              </div>
              {isSidebarOpen && (
                <div className="text-left">
                  <p className="text-sm font-semibold text-white">{user?.fullname}</p>
                </div>
              )}
            </button>

            {isProfileOpen && (
              <div className={`absolute ${isSidebarOpen ? 'bottom-20 left-4 right-4' : 'bottom-20 left-20'} bg-white rounded-lg shadow-xl border border-slate-200 z-50 min-w-48`}>
                <Link
                  to="/admin/profile"
                  onClick={() => setIsProfileOpen(false)}
                  className="block px-4 py-3 text-slate-700 hover:bg-slate-50 transition-colors duration-200 font-medium text-sm"
                >
                  👤 View Profile
                </Link>
                <Link
                  to="/admin/settings"
                  onClick={() => setIsProfileOpen(false)}
                  className="block px-4 py-3 text-slate-700 hover:bg-slate-50 transition-colors duration-200 font-medium text-sm border-t border-slate-200"
                >
                  ⚙️ Settings
                </Link>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-4 py-3 text-red-700 hover:bg-red-50 transition-colors duration-200 font-medium text-sm border-t border-slate-200"
                >
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main
        className={`${
          isSidebarOpen ? 'ml-64' : 'ml-20'
        } flex-1 overflow-auto transition-all duration-300`}
      >
        {/* Top Bar for Mobile */}
        <div className="md:hidden sticky top-0 bg-white shadow-md h-16 flex items-center justify-between px-4 z-30 border-b-4 border-red-900">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-2xl text-red-900 hover:text-red-700 transition-colors"
          >
            ☰
          </button>
          <div className="text-lg font-bold text-red-900">Syncademy Admin</div>
          <button className="relative text-slate-700 hover:text-red-900 transition-colors">
            <span className="text-2xl">🔔</span>
            <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-900 text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
              3
            </span>
          </button>
        </div>
      </main>
    </div>
  );
}
