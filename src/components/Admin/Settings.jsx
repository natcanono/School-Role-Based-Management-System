import { useState, useEffect } from 'react'
import supabase from '../../utils/supabase'
import Swal from 'sweetalert2';

export default function Settings() {
  const [settings, setSettings] = useState({
    school_name: 'My School',
    notification_enabled: true,
    notification_email: '',
    default_role: 'student',
    max_upload_size: '10MB',
    maintenance_mode: false,
  });

  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(settings);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('settings')
        .select('*');

      if (error) throw error;

      if (data && data.length > 0) {
        const newSettings = { ...settings };
        data.forEach((setting) => {
          newSettings[setting.key] = setting.value;
        });
        setSettings(newSettings);
        setFormData(newSettings);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();

    try {
      // Save each setting
      for (const [key, value] of Object.entries(formData)) {
        await supabase
          .from('settings')
          .upsert({
            key,
            value: String(value),
          });
      }

      setSettings(formData);
      setIsEditing(false);
      Swal.fire('Success', 'Settings updated successfully', 'success');
    } catch (error) {
      console.error('Error saving settings:', error);
      Swal.fire('Error', 'Failed to save settings', 'error');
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
    <div className="space-y-6 p-8 bg-linear-to-br from-slate-50 to-slate-100 min-h-screen rounded-lg max-w-4xl">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">⚙️ Settings</h1>
          <p className="text-slate-600 mt-2">
            Manage system-wide settings and configurations
          </p>
        </div>
        <button
          onClick={() => {
            setIsEditing(!isEditing);
            if (isEditing) setFormData(settings);
          }}
          className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 text-white flex items-center gap-2 ${
            isEditing
              ? 'bg-slate-500 hover:bg-slate-600'
              : 'bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg'
          }`}
        >
          {isEditing ? '✕ Cancel' : '✏️ Edit Settings'}
        </button>
      </div>

      {/* Settings Form */}
      <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow duration-200">
        <form onSubmit={handleSaveSettings} className="space-y-8">
          {/* School Information */}
          <div className="border-b border-slate-200 pb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span>🏫</span> School Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  School Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.school_name}
                    onChange={(e) =>
                      setFormData({ ...formData, school_name: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                ) : (
                  <p className="text-slate-700 font-medium">{settings.school_name}</p>
                )}
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="border-b border-slate-200 pb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span>🔔</span> Notifications
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={
                      isEditing
                        ? formData.notification_enabled
                        : settings.notification_enabled
                    }
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        notification_enabled: e.target.checked,
                      })
                    }
                    disabled={!isEditing}
                    className="w-5 h-5 accent-red-900"
                  />
                  <span className="text-slate-700 font-semibold">
                    Enable Notifications
                  </span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Notification Email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.notification_email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        notification_email: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                ) : (
                  <p className="text-slate-700 font-medium">
                    {settings.notification_email || 'Not set'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* System Settings */}
          <div className="border-b border-slate-200 pb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span>🔧</span> System Settings
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Default Role
                </label>
                {isEditing ? (
                  <select
                    value={formData.default_role}
                    onChange={(e) =>
                      setFormData({ ...formData, default_role: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="guest">Guest</option>
                  </select>
                ) : (
                  <p className="text-slate-700 font-medium capitalize">{settings.default_role}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Max Upload Size
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.max_upload_size}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        max_upload_size: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                ) : (
                  <p className="text-slate-700 font-medium">{settings.max_upload_size}</p>
                )}
              </div>
            </div>
          </div>

          {/* Maintenance Mode */}
          <div className="pb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span>🔒</span> Maintenance
            </h2>
            <div className="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={
                    isEditing
                      ? formData.maintenance_mode
                      : settings.maintenance_mode
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      maintenance_mode: e.target.checked,
                    })
                  }
                  disabled={!isEditing}
                  className="w-5 h-5 accent-yellow-600"
                />
                <span className="text-slate-800 font-semibold">
                  Maintenance Mode (System will be offline)
                </span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          {isEditing && (
            <button
              type="submit"
              className="w-full bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-6 py-4 rounded-lg font-bold transition-all duration-200"
            >
              ✓ Save Changes
            </button>
          )}
        </form>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 hover:shadow-lg transition-shadow duration-200">
        <h2 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-2">
          <span>⚠️</span> Danger Zone
        </h2>
        <p className="text-red-800 mb-4 font-medium">
          These actions are irreversible. Please be careful.
        </p>
        <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 hover:shadow-lg">
          🗑️ Clear All Logs
        </button>
      </div>
    </div>
  );
}
