import { useState, useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { getCurrentUser, logout } from '../../utils/auth'
import supabase from '../../utils/supabase'
import TeacherChatBot from './ChatBot'

export default function TeacherDashboard() {
  const navigate = useNavigate()
  const [user] = useState(() => getCurrentUser())
  const [loading] = useState(!getCurrentUser())
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [stats, setStats] = useState({
    totalClasses: 0,
    totalStudents: 0,
    pendingGrading: 0,
    upcomingClasses: 0,
  })
  const [myClassesData, setMyClassesData] = useState([])
  const [classesLoading, setClassesLoading] = useState(false)
  const [selectedClass, setSelectedClass] = useState(null)
  const [showClassDetails, setShowClassDetails] = useState(false)

  useLayoutEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      navigate('/')
    }
  }, [navigate])

  useLayoutEffect(() => {
    const fetchTeacherStats = async () => {
      try {
        const { data: subjects } = await supabase
          .from('subjects')
          .select('*')
          .eq('teacher_name', user?.fullname)

        if (subjects) {
          setStats({
            totalClasses: subjects.length,
            totalStudents: 0,
            pendingGrading: 5,
            upcomingClasses: subjects.length,
          })
        }
      } catch (error) {
        console.error('Error fetching stats:', error)
      }
    }

    if (user?.fullname) {
      fetchTeacherStats()
    }
  }, [user?.fullname])

  useLayoutEffect(() => {
    const fetchMyClasses = async () => {
      try {
        setClassesLoading(true)
        const { data: subjects, error } = await supabase
          .from('subjects')
          .select('*')
          .eq('teacher_name', user?.fullname)

        if (error) {
          console.error('Error fetching classes:', error)
          return
        }

        if (subjects && subjects.length > 0) {
          // Transform the data to match the expected format
          const transformedClasses = subjects.map((subject) => ({
            id: subject.id,
            name: subject.subject_name,
            students: subject.students_count || '0',
            schedule: subject.class_schedule || 'N/A',
            section: subject.section_name || 'N/A',
            description: subject.description || '',
          }))
          setMyClassesData(transformedClasses)
        } else {
          setMyClassesData([])
        }
      } catch (error) {
        console.error('Error fetching my classes:', error)
        setMyClassesData([])
      } finally {
        setClassesLoading(false)
      }
    }

    if (user?.fullname) {
      fetchMyClasses()
    }
  }, [user?.fullname])

  const handleLogout = async () => {
    const result = await Swal.fire({
      icon: 'question',
      title: 'Sign Out?',
      text: 'Are you sure you want to sign out?',
      showCancelButton: true,
      confirmButtonColor: '#2563eb',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, Sign Out',
      cancelButtonText: 'Cancel',
    })

    if (result.isConfirmed) {
      logout()
      Swal.fire({
        icon: 'success',
        title: 'Signed Out',
        text: 'You have been signed out successfully.',
        confirmButtonColor: '#2563eb',
      }).then(() => {
        navigate('/')
      })
    }
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'classes', label: 'My Classes', icon: '📚' },
    { id: 'students', label: 'Students', icon: '👥' },
    { id: 'announcements', label: 'Announcements', icon: '📢' },
    { id: 'reminders', label: 'Reminders', icon: '⏰' },
    { id: 'chatbot', label: 'AI Assistant', icon: '🤖' },
    { id: 'reports', label: 'Reports', icon: '📈' },
  ]

  const todayClasses = [
    { name: 'Mathematics 101', time: '09:00 AM - 10:30 AM', room: 'Room 201', section: 'Section A' },
    { name: 'Physics Lab', time: '11:00 AM - 12:30 PM', room: 'Lab A', section: 'Section B' },
    { name: 'English Literature', time: '02:00 PM - 03:30 PM', room: 'Room 305', section: 'Section C' },
  ]

  const myClasses = [
    { name: 'Mathematics 101', students: '35', schedule: 'MWF 9:00-10:30 AM', section: 'Section A' },
    { name: 'Physics Lab', students: '28', schedule: 'TTh 11:00 AM-12:30 PM', section: 'Section B' },
    { name: 'English Literature', students: '32', schedule: 'MWF 2:00-3:30 PM', section: 'Section C' },
    { name: 'Chemistry', students: '30', schedule: 'TTh 1:00-2:30 PM', section: 'Section D' },
  ]

  const announcements = [
    { id: 1, title: 'Class Postponed', date: 'Dec 10, 2025', type: 'class' },
    { id: 2, title: 'Grading Deadline', date: 'Dec 8, 2025', type: 'deadline' },
    { id: 3, title: 'Exam Schedule Released', date: 'Dec 5, 2025', type: 'exam' },
  ]

  const reminders = [
    { id: 1, title: 'Grade Submissions Due', dueDate: 'Dec 12, 2025', priority: 'high' },
    { id: 2, title: 'Prepare Lesson Plans', dueDate: 'Dec 15, 2025', priority: 'medium' },
    { id: 3, title: 'Student Feedback Forms', dueDate: 'Dec 18, 2025', priority: 'medium' },
  ]

  if (loading) {
    return (
        <div className="w-full h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-red-900 border-t-red-400 mx-auto mb-4"></div>
          <p className="text-gray-200 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full min-h-screen bg-linear-to-br from-slate-50 to-slate-100">
      {/* Top Navigation Bar */}
      <nav className="bg-white shadow-lg fixed w-full top-0 z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Left: Logo and Brand */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="hidden md:block">
                  <span className="text-2xl font-bold text-red-900">Syncademy</span>
                </div>
              </div>
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-800"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
              {/* Mobile Logo */}
              <div className="md:hidden w-10 h-10 bg-linear-to-br from-red-900 to-red-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
            </div>

            {/* Center: Navigation Menu (Desktop) */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                    activeSection === item.id
                      ? 'bg-red-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </div>

            {/* Right: Notifications and Profile */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-700 transition"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-blue-500 rounded-full"></span>
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-slate-200 z-40">
                    <div className="p-4 border-b border-slate-200">
                      <h3 className="font-semibold text-slate-800">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {announcements.map((ann) => (
                        <div key={ann.id} className="p-3 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition">
                          <p className="font-medium text-sm text-slate-800">{ann.title}</p>
                          <p className="text-xs text-slate-500 mt-1">{ann.date}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="w-10 h-10 bg-linear-to-br from-red-900 to-red-700 rounded-full flex items-center justify-center text-white font-bold hover:shadow-lg transition cursor-pointer"
                >
                  {user?.fullname?.charAt(0).toUpperCase()}
                </button>

                {/* Profile Dropdown */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-slate-200 z-40">
                    <button
                      onClick={() => {
                        setActiveSection('profile')
                        setShowProfileMenu(false)
                      }}
                      className="w-full text-left px-4 py-3 text-slate-700 hover:bg-slate-100 transition font-medium text-sm"
                    >
                      👤 View Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-red-900 hover:bg-red-50 transition font-medium text-sm border-t border-slate-200"
                    >
                      🚪 Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-slate-200">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id)
                    setIsMobileMenuOpen(false)
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-red-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setActiveSection('profile')
                  setIsMobileMenuOpen(false)
                }}
                className="block w-full text-left px-4 py-3 text-slate-700 hover:bg-slate-100 rounded-lg font-medium transition-all"
              >
                👤 Profile
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="pt-20">
        {/* DASHBOARD SECTION */}
        {activeSection === 'dashboard' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Header */}
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-2">
                Welcome back, {user?.fullname}! 👋
              </h1>
              <p className="text-slate-600 text-lg">Here's your teaching overview for today</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-600 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">Today's Classes</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">{todayClasses.length}</p>
                  </div>
                  <div className="text-4xl">📚</div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">Total Classes</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">{stats.totalClasses}</p>
                  </div>
                  <div className="text-4xl">🏫</div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">Pending Grading</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">{stats.pendingGrading}</p>
                  </div>
                  <div className="text-4xl">✍️</div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">Announcements</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">{announcements.length}</p>
                  </div>
                  <div className="text-4xl">📣</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Today's Classes */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="bg-linear-to-r from-red-600 to-red-400 px-6 py-4">
                  <h2 className="text-xl font-bold text-white">📚 Today's Class Schedule</h2>
                </div>
                  <div className="p-6 space-y-4">
                    {todayClasses.map((cls, idx) => (
                      <div key={idx} className="flex items-start space-x-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition border-l-4 border-red-500">
                        <div className="text-3xl">👨‍🏫</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-800">{cls.name}</h3>
                          <p className="text-sm text-slate-600 mt-1">🕐 {cls.time}</p>
                          <p className="text-sm text-slate-600">🏢 {cls.room} • {cls.section}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Latest Announcements */}
              <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="bg-linear-to-r from-yellow-600 to-yellow-400 px-6 py-4">
                  <h2 className="text-xl font-bold text-white">📢 Latest News</h2>
                </div>
                <div className="p-6 space-y-3 max-h-96 overflow-y-auto">
                  {announcements.map((ann) => (
                    <div key={ann.id} className="pb-3 border-b border-slate-200 last:border-b-0">
                      <h3 className="font-semibold text-slate-800 text-sm">{ann.title}</h3>
                      <p className="text-xs text-slate-500 mt-1">{ann.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pending Reminders */}
            <div className="mt-8 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <div className="bg-linear-to-r from-red-600 to-red-400 px-6 py-4">
                <h2 className="text-xl font-bold text-white">⏰ Pending Tasks & Reminders</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {reminders.map((reminder) => (
                    <div
                      key={reminder.id}
                      className={`p-4 rounded-lg border-l-4 ${
                        reminder.priority === 'high'
                          ? 'bg-red-50 border-red-500'
                          : 'bg-yellow-50 border-yellow-500'
                      }`}
                    >
                      <h3 className="font-semibold text-slate-800">{reminder.title}</h3>
                      <p className="text-sm text-slate-600 mt-2">📅 Due: {reminder.dueDate}</p>
                      <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                        reminder.priority === 'high'
                          ? 'bg-red-200 text-red-800'
                          : 'bg-yellow-200 text-yellow-800'
                      }`}>
                        {reminder.priority.charAt(0).toUpperCase() + reminder.priority.slice(1)} Priority
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MY CLASSES SECTION */}
        {activeSection === 'classes' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 mb-2">📚 My Classes</h1>
              <p className="text-slate-600">Manage and view all your classes and sections</p>
            </div>

            {classesLoading ? (
              <div className="flex items-center justify-center py-16">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-900 border-t-red-400 mx-auto mb-4"></div>
                  <p className="text-slate-600 font-medium">Loading your classes...</p>
                </div>
              </div>
            ) : myClassesData.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {myClassesData.map((cls) => (
                  <div key={cls.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition group cursor-pointer">
                    <div className="h-24 bg-linear-to-r from-red-600 to-red-500"></div>
                    <div className="p-6">
                      <h3 className="font-bold text-slate-800 group-hover:text-red-900 transition line-clamp-2">{cls.name}</h3>
                      <div className="mt-4 space-y-3">
                        <div className="flex items-center space-x-2 text-sm text-slate-600">
                          <span>👥</span>
                          <span>{cls.students} Students</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-slate-600">
                          <span>⏰</span>
                          <span className="line-clamp-1">{cls.schedule}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-slate-600">
                          <span>📍</span>
                          <span className="line-clamp-1">{cls.section}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedClass(cls);
                          setShowClassDetails(true);
                        }}
                        className="w-full mt-4 px-4 py-2 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-medium hover:shadow-lg transition">
                        View Class
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">No Classes Found</h3>
                <p className="text-slate-600">You don't have any classes assigned yet. Contact your administrator to add classes.</p>
              </div>
            )}
          </div>
        )}

        {/* STUDENTS SECTION */}
        {activeSection === 'students' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 mb-2">👥 My Students</h1>
              <p className="text-slate-600">View and manage student information</p>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-linear-to-r from-red-600 to-red-400">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-white">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-white">Student ID</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-white">Class</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-white">Email</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'John Smith', id: '2023-001', class: 'Section A', email: 'john@email.com' },
                      { name: 'Jane Doe', id: '2023-002', class: 'Section B', email: 'jane@email.com' },
                      { name: 'Robert Johnson', id: '2023-003', class: 'Section A', email: 'robert@email.com' },
                      { name: 'Sarah Williams', id: '2023-004', class: 'Section C', email: 'sarah@email.com' },
                    ].map((student, idx) => (
                      <tr key={idx} className={`border-b border-slate-200 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                        <td className="px-6 py-4 text-sm text-slate-800 font-medium">{student.name}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{student.id}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{student.class}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{student.email}</td>
                        <td className="px-6 py-4 text-center">
                          <button className="text-blue-600 hover:text-blue-900 font-semibold">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ANNOUNCEMENTS SECTION */}
        {activeSection === 'announcements' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8 flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold text-slate-800 mb-2">📢 Announcements</h1>
                <p className="text-slate-600">Create and manage class announcements</p>
              </div>
              <button className="px-6 py-3 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-semibold hover:shadow-lg transition">
                + New Announcement
              </button>
            </div>

            <div className="space-y-4">
              {announcements.map((ann) => (
                <div key={ann.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-800">{ann.title}</h3>
                      <p className="text-slate-600 mt-2">Posted on {ann.date}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 text-red-900 hover:bg-red-50 rounded-lg transition">Edit</button>
                      <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition">Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REMINDERS SECTION */}
        {activeSection === 'reminders' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8 flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold text-slate-800 mb-2">⏰ Reminders</h1>
                <p className="text-slate-600">Manage your tasks and deadlines</p>
              </div>
              <button className="px-6 py-3 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-semibold hover:shadow-lg transition">
                + New Reminder
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reminders.map((reminder) => (
                <div
                  key={reminder.id}
                  className={`p-6 rounded-xl shadow-md hover:shadow-lg transition border-l-4 ${
                    reminder.priority === 'high'
                      ? 'bg-red-50 border-red-500'
                      : 'bg-yellow-50 border-yellow-500'
                  }`}
                >
                  <h3 className="font-bold text-slate-800 text-lg">{reminder.title}</h3>
                  <p className="text-slate-600 mt-2">📅 Due: {reminder.dueDate}</p>
                  <span className={`inline-block mt-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    reminder.priority === 'high'
                      ? 'bg-red-200 text-red-800'
                      : 'bg-yellow-200 text-yellow-800'
                  }`}>
                    {reminder.priority.charAt(0).toUpperCase() + reminder.priority.slice(1)} Priority
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CHATBOT SECTION */}
        {activeSection === 'chatbot' && (
          <TeacherChatBot />
        )}

        {/* REPORTS SECTION */}
        {activeSection === 'reports' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 mb-2">📈 Reports</h1>
              <p className="text-slate-600">View class performance and attendance reports</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="text-5xl">📊</div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">Class Performance</h3>
                    <p className="text-slate-600 mt-1">View student grades and performance metrics</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="text-5xl">📋</div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">Attendance Report</h3>
                    <p className="text-slate-600 mt-1">Track student attendance and participation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PROFILE SECTION */}
        {activeSection === 'profile' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 mb-2">👤 My Profile</h1>
              <p className="text-slate-600">Manage your personal information</p>
            </div>

            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <div className="h-32 bg-linear-to-r from-red-900 to-red-700"></div>
              <div className="px-8 pb-8">
                <div className="flex items-end gap-6 -mt-16 mb-8">
                  <div className="w-28 h-28 bg-linear-to-br from-red-900 to-red-700 rounded-xl flex items-center justify-center text-white text-6xl shadow-lg border-4 border-white">
                    {user?.fullname?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-800">{user?.fullname}</h2>
                    <p className="text-slate-600 mt-1">{user?.email}</p>
                    <span className="inline-block mt-3 bg-red-100 text-red-900 px-4 py-1 rounded-full text-sm font-semibold capitalize">
                      Teacher
                    </span>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-8">
                  <h3 className="text-xl font-bold text-slate-800 mb-4">Profile Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                      <p className="text-slate-800">{user?.fullname}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                      <p className="text-slate-800">{user?.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Role</label>
                      <p className="text-slate-800 capitalize">Teacher</p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Employment ID</label>
                      <p className="text-slate-800">{user?.employmentid || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <button className="px-6 py-3 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-semibold hover:shadow-lg transition">
                    Edit Profile
                  </button>
                  <button className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-semibold transition">
                    Change Password
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Class Details Modal */}
      {showClassDetails && selectedClass && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="sticky top-0 bg-linear-to-r from-red-600 to-red-500 px-8 py-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">{selectedClass.name}</h2>
              <button
                onClick={() => {
                  setShowClassDetails(false);
                  setSelectedClass(null);
                }}
                className="text-white hover:bg-red-700 p-2 rounded-lg transition text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="p-8 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-slate-600">Schedule</label>
                  <p className="text-lg text-slate-800 mt-1">⏰ {selectedClass.schedule}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">Section</label>
                  <p className="text-lg text-slate-800 mt-1">📍 {selectedClass.section}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">Total Students</label>
                  <p className="text-lg text-slate-800 mt-1">👥 {selectedClass.students} students</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-600">Status</label>
                  <p className="text-lg text-slate-800 mt-1">✅ Active</p>
                </div>
              </div>

              {selectedClass.description && (
                <div className="pt-4 border-t border-slate-200">
                  <label className="text-sm font-semibold text-slate-600">Description</label>
                  <p className="text-slate-800 mt-2">{selectedClass.description}</p>
                </div>
              )}

              <div className="pt-6 border-t border-slate-200 flex gap-3">
                <button
                  onClick={() => {
                    setShowClassDetails(false);
                    setSelectedClass(null);
                  }}
                  className="px-6 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
