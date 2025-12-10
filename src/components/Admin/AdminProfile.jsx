import { useEffect, useState } from 'react';
import supabase from '../../utils/supabase';
import Swal from 'sweetalert2';

export default function AdminProfile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  useEffect(() => {
    const currentUser = JSON.parse(sessionStorage.getItem('user') || '{}');
    setUser(currentUser);
    setFormData({
      fullname: currentUser.fullname || '',
      email: currentUser.email || '',
    });
    setLoading(false);
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    try {
      const { error } = await supabase
        .from('users')
        .update({
          fullname: formData.fullname,
          email: formData.email,
        })
        .eq('id', user.id);

      if (error) throw error;

      const updatedUser = { ...user, ...formData };
      setUser(updatedUser);
      sessionStorage.setItem('user', JSON.stringify(updatedUser));

      setIsEditing(false);
      Swal.fire('Success', 'Profile updated successfully', 'success');
    } catch (error) {
      console.error('Error updating profile:', error);
      Swal.fire('Error', 'Failed to update profile', 'error');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      Swal.fire('Error', 'Passwords do not match', 'error');
      return;
    }

    try {
      // In a real app, you'd verify the current password first
      const { error } = await supabase
        .from('users')
        .update({
          password: passwordData.newPassword,
        })
        .eq('id', user.id);

      if (error) throw error;

      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      setShowPasswordModal(false);

      Swal.fire('Success', 'Password changed successfully', 'success');
    } catch (error) {
      console.error('Error changing password:', error);
      Swal.fire('Error', 'Failed to change password', 'error');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-linear-to-br from-slate-50 to-slate-100">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-900 border-t-red-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-8 bg-linear-to-br from-slate-50 to-slate-100 min-h-screen rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">👤 Admin Profile</h1>
          <p className="text-slate-600 mt-2">Manage your personal information</p>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
        {/* Header Background */}
        <div className="h-32 bg-linear-to-r from-red-900 to-red-700"></div>

        {/* Profile Content */}
        <div className="px-8 pb-8">
          {/* Avatar */}
          <div className="flex items-end gap-6 -mt-16 mb-8">
            <div className="w-28 h-28 bg-linear-to-br from-red-900 to-red-700 rounded-xl flex items-center justify-center text-white text-6xl shadow-lg border-4 border-white">
              {user?.fullname?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800">{user?.fullname}</h2>
              <p className="text-slate-600 mt-1">{user?.email}</p>
              <span className="inline-block mt-3 bg-red-100 text-red-900 px-4 py-1 rounded-full text-sm font-semibold capitalize">
                {user?.role}
              </span>
            </div>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleUpdateProfile} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.fullname}
                    onChange={(e) =>
                      setFormData({ ...formData, fullname: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                ) : (
                  <p className="text-slate-800 font-medium">{user?.fullname}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                ) : (
                  <p className="text-slate-800 font-medium">{user?.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Role
                </label>
                <p className="text-slate-800 font-medium capitalize">{user?.role}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Member Since
                </label>
                <p className="text-slate-800 font-medium">
                  {user?.created_at ? new Date(user?.created_at).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t border-slate-200">
              {isEditing ? (
                <>
                  <button
                    type="submit"
                    className="flex-1 bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                  >
                    ✓ Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({
                        fullname: user?.fullname || '',
                        email: user?.email || '',
                      });
                    }}
                    className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    ✕ Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="flex-1 bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                >
                  ✏️ Edit Profile
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowPasswordModal(true)}
                className="flex-1 bg-linear-to-r from-blue-600 to-blue-500 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
              >
                🔒 Change Password
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-linear-to-br from-red-900 to-red-700 rounded-lg flex items-center justify-center text-white text-xl">
                🔒
              </div>
              <h2 className="text-2xl font-bold text-slate-800">
                Change Password
              </h2>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Current Password
                </label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  placeholder="Enter current password"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  New Password
                </label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    setPasswordData({
                      ...passwordData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  placeholder="Confirm new password"
                />
              </div>

              <div className="flex gap-4 pt-6">
                <button
                  type="submit"
                  className="flex-1 bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                >
                  Update Password
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordModal(false);
                    setPasswordData({
                      currentPassword: '',
                      newPassword: '',
                      confirmPassword: '',
                    });
                  }}
                  className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
