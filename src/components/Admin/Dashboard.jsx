import { useEffect, useState } from 'react';
import supabase from '../../utils/supabase';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    adminCount: 0,
    teacherCount: 0,
    studentCount: 0,
    activeSessions: 0,
    recentAnnouncements: [],
    pendingReminders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch user counts by role
        const { data: users } = await supabase.from('users').select('role');
        const { data: announcements } = await supabase
          .from('announcements')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5);

        const { data: reminders } = await supabase
          .from('reminders')
          .select('*')
          .eq('status', 'pending');

        if (users) {
          const adminCount = users.filter((u) => u.role === 'admin').length;
          const teacherCount = users.filter((u) => u.role === 'teacher').length;
          const studentCount = users.filter((u) => u.role === 'student').length;

          setStats({
            totalUsers: users.length,
            adminCount,
            teacherCount,
            studentCount,
            activeSessions: Math.floor(Math.random() * 50) + 10, // Mock data
            recentAnnouncements: announcements || [],
            pendingReminders: reminders?.length || 0,
          });
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const StatCard = ({ title, value, icon, color, borderColor }) => (
    <div
      className={`rounded-xl shadow-md p-6 bg-white hover:shadow-xl transition-all duration-200 border-l-4 ${borderColor}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="text-3xl font-bold mt-2 text-slate-800">{value}</p>
        </div>
        <div className={`w-16 h-16 rounded-lg ${color} flex items-center justify-center text-3xl`}>
          {icon}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8 bg-linear-to-br from-slate-50 to-slate-100 min-h-screen rounded-lg">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-600 mt-2">Welcome back to the admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          icon="👥"
          color="bg-blue-100"
          borderColor="border-blue-500"
        />
        <StatCard
          title="Admins"
          value={stats.adminCount}
          icon="🔐"
          color="bg-red-900"
          borderColor="border-red-900"
        />
        <StatCard
          title="Teachers"
          value={stats.teacherCount}
          icon="👨‍🏫"
          color="bg-green-100"
          borderColor="border-green-500"
        />
        <StatCard
          title="Students"
          value={stats.studentCount}
          icon="👨‍🎓"
          color="bg-yellow-100"
          borderColor="border-yellow-500"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard
          title="Active Sessions"
          value={stats.activeSessions}
          icon="🔄"
          color="bg-purple-100"
          borderColor="border-purple-500"
        />
        <StatCard
          title="Pending Reminders"
          value={stats.pendingReminders}
          icon="⏰"
          color="bg-red-100"
          borderColor="border-red-500"
        />
      </div>

      {/* Recent Announcements */}
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-2 h-8 bg-linear-to-b from-red-900 to-red-700 rounded"></div>
          <h2 className="text-2xl font-bold text-slate-800">
            📢 Recent Announcements
          </h2>
        </div>
        {stats.recentAnnouncements.length > 0 ? (
          <div className="space-y-4">
            {stats.recentAnnouncements.map((announcement) => (
              <div
                key={announcement.id}
                className="border-l-4 border-red-900 bg-red-50 p-4 rounded-lg hover:bg-red-100 transition-colors duration-200"
              >
                <h3 className="font-semibold text-slate-800">
                  {announcement.title}
                </h3>
                <p className="text-slate-700 mt-1">{announcement.content}</p>
                <p className="text-sm text-slate-500 mt-2">
                  {new Date(announcement.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-500 text-center py-8">No announcements yet</p>
        )}
      </div>
    </div>
  );
}
