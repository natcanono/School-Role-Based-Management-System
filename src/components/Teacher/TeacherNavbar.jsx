import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../../utils/auth';

export default function TeacherNavbar() {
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
    { label: 'Dashboard', path: '/teacher/dashboard', icon: '📊' },
    { label: 'My Classes', path: '/teacher/classes', icon: '📚' },
    { label: 'Announcements', path: '/teacher/announcements', icon: '📢' },
    { label: 'Assignments', path: '/teacher/assignments', icon: '📝' },
    { label: 'Grades', path: '/teacher/grades', icon: '📈' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen bg-slate-100">
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-linear-to-b from-blue-600 to-blue-500 shadow-2xl transition-all duration-300 fixed h-screen flex flex-col z-40 overflow-y-auto`}
      >
        {/* Logo Section */}
        <div className="p-4 border-b border-blue-500 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${!isSidebarOpen && 'justify-center w-full'}`}>
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
              <span className="text-blue-600 font-bold text-xl">S</span>
            </div>
            {isSidebarOpen && (
              <div>
                <h1 className="text-white font-bold text-lg">Syncademy</h1>
                <p className="text-blue-100 text-xs">Teacher</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive(item.path)
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'text-white hover:bg-blue-700'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {isSidebarOpen && <span className="font-semibold">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* User Profile Section */}
        <div className="border-t border-blue-500 p-4">
          <div
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 cursor-pointer hover:bg-blue-700 rounded-lg p-3 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center font-bold text-blue-600 text-sm">
              {user.fullname?.charAt(0).toUpperCase()}
            </div>
            {isSidebarOpen && (
              <div className="text-white text-sm">
                <p className="font-semibold">{user.fullname}</p>
                <p className="text-blue-100 text-xs">{user.email}</p>
              </div>
            )}
          </div>

          {/* Dropdown Menu */}
          {isProfileOpen && isSidebarOpen && (
            <div className="mt-2 bg-blue-700 rounded-lg overflow-hidden shadow-lg">
              <Link
                to="/teacher/profile"
                className="flex items-center gap-2 px-4 py-3 text-white hover:bg-blue-800 transition-colors"
              >
                👤 Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left flex items-center gap-2 px-4 py-3 text-white hover:bg-blue-800 transition-colors border-t border-blue-600"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>

        {/* Sidebar Toggle */}
        <div className="border-t border-blue-500 p-4">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full text-white hover:bg-blue-700 px-4 py-3 rounded-lg transition-colors font-semibold"
          >
            {isSidebarOpen ? '◀' : '▶'}
          </button>
        </div>
      </aside>
    </div>
  );
}
