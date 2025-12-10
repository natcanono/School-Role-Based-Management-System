import './index.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Landing from './components/Landing'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import AuthModal from './components/AuthModal'
import Dashboard from './components/Student/Dashboard'
import AdminLayout from './components/Admin/AdminLayout'
import AdminDashboard from './components/Admin/Dashboard'
import UserManagement from './components/Admin/UserManagement'
import RoleManagement from './components/Admin/RoleManagement'
import ClassesManagement from './components/Admin/ClassesManagement'
import AdminClassDetail from './components/Admin/AdminClassDetail'
import SystemLogs from './components/Admin/SystemLogs'
import Reports from './components/Admin/Reports'
import ChatbotManagement from './components/Admin/ChatbotManagement'
import Settings from './components/Admin/Settings'
import AdminProfile from './components/Admin/AdminProfile'
import FixUser from './components/Admin/FixUser'
import TeacherLayout from './components/Teacher/TeacherLayout'
import TeacherDashboard from './components/Teacher/Dashboard'
import TeacherProfile from './components/Teacher/TeacherProfile'

// Protected Route Component
function ProtectedRoute({ children, requiredRole }) {
  const user = JSON.parse(sessionStorage.getItem('user') || 'null')

  if (!user) {
    return <Navigate to="/signin" replace />
  }

  if (requiredRole && user.role !== requiredRole) {
    // Redirect to appropriate dashboard based on actual role
    if (user.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />
    } else if (user.role === 'teacher') {
      return <Navigate to="/teacher/dashboard" replace />
    } else {
      return <Navigate to="/dashboard" replace />
    }
  }

  return children
}

// Admin Layout Wrapper
function AdminLayoutWrapper({ children }) {
  return <AdminLayout>{children}</AdminLayout>
}

// Teacher Layout Wrapper
function TeacherLayoutWrapper({ children }) {
  return <TeacherLayout>{children}</TeacherLayout>
}

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  useEffect(() => {
    const handleOpenAuthModal = () => {
      setIsAuthModalOpen(true)
    }

    window.addEventListener('openAuthModal', handleOpenAuthModal)

    return () => {
      window.removeEventListener('openAuthModal', handleOpenAuthModal)
    }
  }, [])

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Student Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <AdminDashboard />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <UserManagement />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/roles"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <RoleManagement />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/classes"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <ClassesManagement />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/classes/:classId"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <AdminClassDetail />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/logs"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <SystemLogs />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <Reports />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/chatbot"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <ChatbotManagement />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <Settings />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <AdminProfile />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/fix-user"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayoutWrapper>
                <FixUser />
              </AdminLayoutWrapper>
            </ProtectedRoute>
          }
        />

        {/* Teacher Routes */}
        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute requiredRole="teacher">
              <TeacherLayoutWrapper>
                <TeacherDashboard />
              </TeacherLayoutWrapper>
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/profile"
          element={
            <ProtectedRoute requiredRole="teacher">
              <TeacherLayoutWrapper>
                <TeacherProfile />
              </TeacherLayoutWrapper>
            </ProtectedRoute>
          }
        />

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </Router>
  )
}

export default App
