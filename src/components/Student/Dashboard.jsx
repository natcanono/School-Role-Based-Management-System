import { useState, useLayoutEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { getCurrentUser, logout } from '../../utils/auth'
import ChatBot from './ChatBot'

export default function Dashboard() {
  const navigate = useNavigate()
  const [user] = useState(() => getCurrentUser())
  const [loading] = useState(!getCurrentUser())
  const [activeSection, setActiveSection] = useState('dashboard')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  useLayoutEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      navigate('/')
    }
  }, [navigate])

  const handleLogout = async () => {
    const result = await Swal.fire({
      icon: 'question',
      title: 'Sign Out?',
      text: 'Are you sure you want to sign out?',
      showCancelButton: true,
      confirmButtonColor: '#7f1d1d',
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
        confirmButtonColor: '#7f1d1d',
      }).then(() => {
        navigate('/')
      })
    }
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'subjects', label: 'Subjects', icon: '📚' },
    { id: 'schedule', label: 'Schedule', icon: '📅' },
    { id: 'announcements', label: 'Announcements', icon: '📢' },
    { id: 'chatbot', label: 'AI Chatbot', icon: '🤖' },
    { id: 'reminders', label: 'Reminders', icon: '⏰' },
  ]

  const sampleClasses = [
    { name: 'Mathematics 101', time: '09:00 AM - 10:30 AM', room: 'Room 201' },
    { name: 'Physics Lab', time: '11:00 AM - 12:30 PM', room: 'Lab A' },
    { name: 'English Literature', time: '02:00 PM - 03:30 PM', room: 'Room 305' },
  ]

  const sampleSubjects = [
    { name: 'Mathematics 101', teacher: 'Dr. James Anderson', schedule: 'MWF 9:00-10:30 AM' },
    { name: 'Physics Lab', teacher: 'Prof. Sarah Miller', schedule: 'TTh 11:00 AM-12:30 PM' },
    { name: 'English Literature', teacher: 'Ms. Emily Brown', schedule: 'MWF 2:00-3:30 PM' },
    { name: 'Chemistry', teacher: 'Dr. Robert Johnson', schedule: 'TTh 1:00-2:30 PM' },
  ]

  const sampleAnnouncements = [
    { id: 1, title: 'Exam Schedule Released', date: 'Dec 5, 2025', type: 'exam' },
    { id: 2, title: 'Holiday Break Notice', date: 'Dec 3, 2025', type: 'holiday' },
    { id: 3, title: 'Assignment Deadline Extended', date: 'Dec 1, 2025', type: 'assignment' },
  ]

  const sampleReminders = [
    { id: 1, title: 'Physics Assignment Due', dueDate: 'Dec 10, 2025', priority: 'high' },
    { id: 2, title: 'Mathematics Quiz', dueDate: 'Dec 12, 2025', priority: 'medium' },
    { id: 3, title: 'Project Submission', dueDate: 'Dec 15, 2025', priority: 'high' },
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
              <div className="hidden md:flex items-center space-x-2">
                <span className="text-2xl font-bold text-red-900">Syncademy</span>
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
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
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
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-slate-200 z-40">
                    <div className="p-4 border-b border-slate-200">
                      <h3 className="font-semibold text-slate-800">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {sampleAnnouncements.map((ann) => (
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
                      className="w-full text-left px-4 py-3 text-red-700 hover:bg-red-50 transition font-medium text-sm border-t border-slate-200"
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
              <p className="text-slate-600 text-lg">Here's what's happening in your academy today</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">Today's Classes</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">3</p>
                  </div>
                  <div className="text-4xl">📚</div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">Enrolled Subjects</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">4</p>
                  </div>
                  <div className="text-4xl">📖</div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">Announcements</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">3</p>
                  </div>
                  <div className="text-4xl">📣</div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-600 text-sm font-medium">Pending Tasks</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">3</p>
                  </div>
                  <div className="text-4xl">⏰</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Today's Classes */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                  <div className="bg-linear-to-r from-blue-600 to-blue-400 px-6 py-4">
                    <h2 className="text-xl font-bold text-white">📚 Today's Classes</h2>
                  </div>
                  <div className="p-6 space-y-4">
                    {sampleClasses.map((cls, idx) => (
                      <div key={idx} className="flex items-start space-x-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition border-l-4 border-blue-400">
                        <div className="text-3xl">🎓</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-800">{cls.name}</h3>
                          <p className="text-sm text-slate-600 mt-1">🕐 {cls.time}</p>
                          <p className="text-sm text-slate-600">🏢 {cls.room}</p>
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
                  {sampleAnnouncements.map((ann) => (
                    <div key={ann.id} className="pb-3 border-b border-slate-200 last:border-b-0">
                      <h3 className="font-semibold text-slate-800 text-sm">{ann.title}</h3>
                      <p className="text-xs text-slate-500 mt-1">{ann.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Upcoming Reminders */}
            <div className="mt-8 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <div className="bg-linear-to-r from-red-600 to-red-400 px-6 py-4">
                <h2 className="text-xl font-bold text-white">⏰ Upcoming Reminders & Deadlines</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {sampleReminders.map((reminder) => (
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

        {/* SUBJECTS SECTION */}
        {activeSection === 'subjects' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 mb-2">📚 My Subjects</h1>
              <p className="text-slate-600">Manage and explore all your enrolled courses</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sampleSubjects.map((subject, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition group cursor-pointer">
                  <div className="h-24 bg-linear-to-r from-purple-600 to-pink-500"></div>
                  <div className="p-6">
                    <h3 className="font-bold text-slate-800 group-hover:text-purple-600 transition">{subject.name}</h3>
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center space-x-2 text-sm text-slate-600">
                        <span>👨‍🏫</span>
                        <span>{subject.teacher}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-slate-600">
                        <span>⏰</span>
                        <span>{subject.schedule}</span>
                      </div>
                    </div>
                    <button className="w-full mt-4 px-4 py-2 bg-linear-to-r from-purple-600 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg transition">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCHEDULE SECTION */}
        {activeSection === 'schedule' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 mb-2">📅 Class Schedule</h1>
              <p className="text-slate-600">Your weekly timetable and class information</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6 overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-slate-300">
                      <th className="text-left py-3 px-4 font-semibold text-slate-800">Time</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-800">Subject</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-800">Teacher</th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-800">Room</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleClasses.map((cls, idx) => (
                      <tr key={idx} className="border-b border-slate-200 hover:bg-slate-50 transition">
                        <td className="py-4 px-4 text-slate-700">{cls.time}</td>
                        <td className="py-4 px-4 font-medium text-slate-800">{cls.name}</td>
                        <td className="py-4 px-4 text-slate-600">Dr. / Prof.</td>
                        <td className="py-4 px-4 text-slate-600">{cls.room}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="font-bold text-slate-800 mb-4">📊 Schedule Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="text-slate-700">Monday</span>
                      <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">2</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="text-slate-700">Tuesday</span>
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">2</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                      <span className="text-slate-700">Wednesday</span>
                      <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">1</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                      <span className="text-slate-700">Thursday</span>
                      <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">2</span>
                    </div>
                  </div>
                </div>

                <div className="bg-linear-to-br from-cyan-500 to-blue-600 rounded-xl shadow-md p-6 text-white">
                  <h3 className="font-bold mb-3">📌 Quick Tip</h3>
                  <p className="text-sm">Check your schedule daily to avoid missing any classes. Download the schedule as PDF for offline access!</p>
                  <button className="w-full mt-4 bg-white text-blue-600 font-semibold py-2 rounded-lg hover:shadow-lg transition">
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ANNOUNCEMENTS SECTION */}
        {activeSection === 'announcements' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 mb-2">📢 Announcements</h1>
              <p className="text-slate-600">Stay updated with the latest school news and updates</p>
            </div>

            <div className="space-y-4 max-w-3xl">
              {sampleAnnouncements.map((ann) => (
                <div key={ann.id} className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500 hover:shadow-lg transition cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-800 mb-2">{ann.title}</h3>
                      <p className="text-slate-600 mb-4">
                        {ann.type === 'exam' && 'Important exam schedule announcement. Check the details for your exam dates and locations.'}
                        {ann.type === 'holiday' && 'School will be closed for the holiday break. Classes will resume after the holiday period.'}
                        {ann.type === 'assignment' && 'Due to student requests, the assignment deadline has been extended. Please submit by the new date.'}
                      </p>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-slate-500">📅 {ann.date}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          ann.type === 'exam' ? 'bg-red-100 text-red-800' :
                          ann.type === 'holiday' ? 'bg-green-100 text-green-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {ann.type.charAt(0).toUpperCase() + ann.type.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI CHATBOT SECTION */}
        {activeSection === 'chatbot' && <ChatBot />}

        {/* REMINDERS SECTION */}
        {activeSection === 'reminders' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 mb-2">⏰ Reminders & Deadlines</h1>
              <p className="text-slate-600">Track your upcoming assignments and important dates</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Reminders List */}
              <div className="lg:col-span-2 space-y-4">
                {sampleReminders.map((reminder) => (
                  <div
                    key={reminder.id}
                    className={`rounded-xl shadow-md p-6 border-l-4 transition hover:shadow-lg ${
                      reminder.priority === 'high'
                        ? 'bg-red-50 border-red-500'
                        : 'bg-yellow-50 border-yellow-500'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-slate-800">{reminder.title}</h3>
                      <button className="px-3 py-1 bg-white rounded-full text-sm font-semibold hover:shadow-md transition">
                        ✓ Mark Done
                      </button>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center space-x-2 text-slate-700">
                        <span>📅</span>
                        <span>Due: {reminder.dueDate}</span>
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        reminder.priority === 'high'
                          ? 'bg-red-200 text-red-800'
                          : 'bg-yellow-200 text-yellow-800'
                      }`}>
                        {reminder.priority.charAt(0).toUpperCase() + reminder.priority.slice(1)} Priority
                      </span>
                    </div>
                    <div className="mt-3 w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-linear-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{width: '65%'}}></div>
                    </div>
                    <p className="text-sm text-slate-600 mt-2">65% Complete</p>
                  </div>
                ))}
              </div>

              {/* Deadline Calendar */}
              <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-24">
                <h3 className="font-bold text-slate-800 mb-4">📅 Upcoming</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-linear-to-r from-red-600 to-red-500 rounded-lg text-white">
                    <p className="text-sm font-semibold">Dec 10</p>
                    <p className="text-xs mt-1">Physics Assignment</p>
                  </div>
                  <div className="p-4 bg-linear-to-r from-yellow-600 to-yellow-500 rounded-lg text-white">
                    <p className="text-sm font-semibold">Dec 12</p>
                    <p className="text-xs mt-1">Mathematics Quiz</p>
                  </div>
                  <div className="p-4 bg-linear-to-r from-red-600 to-red-500 rounded-lg text-white">
                    <p className="text-sm font-semibold">Dec 15</p>
                    <p className="text-xs mt-1">Project Submission</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PROFILE SECTION */}
        {activeSection === 'profile' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-slate-800 mb-2">👤 My Profile</h1>
              <p className="text-slate-600">View and manage your personal information</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Card */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                  <div className="h-32 bg-linear-to-r from-red-900 to-red-700"></div>
                  <div className="relative px-6 pb-6">
                    <div className="flex justify-center -mt-16 mb-4">
                      <div className="w-32 h-32 bg-linear-to-br from-red-900 to-red-700 rounded-full border-4 border-white flex items-center justify-center text-white text-5xl font-bold">
                        {user?.fullname?.charAt(0).toUpperCase()}
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 text-center">{user?.fullname}</h2>
                    <p className="text-slate-600 text-center text-sm mt-1">{user?.email}</p>
                    <div className="mt-6 space-y-3">
                      <button className="w-full py-2 bg-red-900 text-white rounded-lg hover:bg-red-800 transition font-medium">
                        Edit Profile
                      </button>
                      <button className="w-full py-2 border border-red-900 text-red-900 rounded-lg hover:bg-red-50 transition font-medium">
                        Change Password
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Details */}
              <div className="lg:col-span-2 space-y-6">
                {/* Personal Information */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
                    <span>ℹ️</span>
                    <span>Personal Information</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={user?.fullname}
                        disabled
                        className="w-full px-4 py-2 bg-slate-100 border border-slate-300 rounded-lg text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Email Address</label>
                      <input
                        type="email"
                        value={user?.email}
                        disabled
                        className="w-full px-4 py-2 bg-slate-100 border border-slate-300 rounded-lg text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* Academic Information */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
                    <span>🎓</span>
                    <span>Academic Information</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Student ID</label>
                      <input
                        type="text"
                        value={user?.studentid || 'N/A'}
                        disabled
                        className="w-full px-4 py-2 bg-slate-100 border border-slate-300 rounded-lg text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Course</label>
                      <input
                        type="text"
                        value={user?.course || 'N/A'}
                        disabled
                        className="w-full px-4 py-2 bg-slate-100 border border-slate-300 rounded-lg text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-600 mb-2">Year Level</label>
                      <input
                        type="text"
                        value={user?.yearlevel ? `Year ${user.yearlevel}` : 'N/A'}
                        disabled
                        className="w-full px-4 py-2 bg-slate-100 border border-slate-300 rounded-lg text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* Account Settings */}
                <div className="bg-white rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
                    <span>⚙️</span>
                    <span>Account Settings</span>
                  </h3>
                  <div className="space-y-4">
                    <button className="w-full text-left px-4 py-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition font-medium text-slate-800 flex items-center justify-between">
                      <span>🔔 Notification Preferences</span>
                      <span>→</span>
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition font-medium text-slate-800 flex items-center justify-between">
                      <span>🔒 Privacy Settings</span>
                      <span>→</span>
                    </button>
                    <button className="w-full text-left px-4 py-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition font-medium text-slate-800 flex items-center justify-between">
                      <span>🌙 Theme Preferences</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
