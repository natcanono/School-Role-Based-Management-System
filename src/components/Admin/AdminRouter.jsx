import { Navigate, Routes, Route } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import Dashboard from './Dashboard';
import UserManagement from './UserManagement';
import RoleManagement from './RoleManagement';
import SystemLogs from './SystemLogs';
import Reports from './Reports';
import ChatbotManagement from './ChatbotManagement';
import Settings from './Settings';
import AdminProfile from './AdminProfile';
import ClassesManagement from './ClassesManagement';
import AdminClassDetail from './AdminClassDetail';

export default function AdminRouter() {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/roles" element={<RoleManagement />} />
        <Route path="/classes" element={<ClassesManagement />} />
        <Route path="/classes/:classId" element={<AdminClassDetail />} />
        <Route path="/logs" element={<SystemLogs />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/chatbot" element={<ChatbotManagement />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<AdminProfile />} />
      </Routes>
    </AdminLayout>
  );
}
