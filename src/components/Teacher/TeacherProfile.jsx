import { useEffect, useState } from 'react';
import supabase from '../../utils/supabase';
import Swal from 'sweetalert2';

export default function TeacherProfile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-linear-to-br from-slate-50 to-slate-100">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-blue-300"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-8 bg-linear-to-br from-slate-50 to-slate-100 min-h-screen rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">👤 Teacher Profile</h1>
          <p className="text-slate-600 mt-2">Manage your personal information</p>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
        {/* Header Background */}
        <div className="h-32 bg-linear-to-r from-blue-600 to-blue-500"></div>

        {/* Profile Content */}
        <div className="px-8 pb-8">
          {/* Avatar */}
          <div className="flex items-end gap-6 -mt-16 mb-8">
            <div className="w-28 h-28 bg-linear-to-br from-blue-600 to-blue-500 rounded-xl flex items-center justify-center text-white text-6xl shadow-lg border-4 border-white">
              {user?.fullname?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800">{user?.fullname}</h2>
              <p className="text-slate-600 mt-1">{user?.email}</p>
              <span className="inline-block mt-3 bg-blue-100 text-blue-900 px-4 py-1 rounded-full text-sm font-semibold capitalize">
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
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 transition-colors duration-200"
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
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 transition-colors duration-200"
                  />
                ) : (
                  <p className="text-slate-800 font-medium">{user?.email}</p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t border-slate-200">
              {isEditing ? (
                <>
                  <button
                    type="submit"
                    className="flex-1 bg-linear-to-r from-blue-600 to-blue-500 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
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
                  className="flex-1 bg-linear-to-r from-blue-600 to-blue-500 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                >
                  ✏️ Edit Profile
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
