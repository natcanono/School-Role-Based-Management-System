import { useState, useEffect } from 'react'
import supabase from '../../utils/supabase'
import Swal from 'sweetalert2';

export default function ChatbotManagement() {
  const [settings, setSettings] = useState({
    admin: { enabled: true, response_template: 'How can I assist you as an admin?' },
    teacher: { enabled: true, response_template: 'How can I help you with your teaching?' },
    student: { enabled: true, response_template: 'How can I help you with your studies?' },
    guest: { enabled: false, response_template: 'Please sign in to use chatbot' },
  });

  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRole, setEditingRole] = useState(null);
  const [editedTemplate, setEditedTemplate] = useState('');

  useEffect(() => {
    fetchSettings();
    fetchLogs();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('chatbot_settings')
        .select('*');

      if (error) throw error;

      if (data && data.length > 0) {
        const newSettings = { ...settings };
        data.forEach((setting) => {
          newSettings[setting.role] = {
            enabled: true,
            response_template: setting.response_template,
          };
        });
        setSettings(newSettings);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('chatbot_logs')
        .select('*, users(fullname, role)')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error('Error fetching logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTemplate = async (role) => {
    try {
      const { error } = await supabase
        .from('chatbot_settings')
        .upsert({
          role,
          response_template: editedTemplate,
        });

      if (error) throw error;

      setSettings({
        ...settings,
        [role]: {
          ...settings[role],
          response_template: editedTemplate,
        },
      });

      setEditingRole(null);
      setEditedTemplate('');
      Swal.fire('Success', 'Template updated successfully', 'success');
    } catch (error) {
      console.error('Error saving template:', error);
      Swal.fire('Error', 'Failed to save template', 'error');
    }
  };

  const handleToggleRole = (role) => {
    setSettings({
      ...settings,
      [role]: {
        ...settings[role],
        enabled: !settings[role].enabled,
      },
    });
  };

  return (
    <div className="space-y-8 p-8 bg-linear-to-br from-slate-50 to-slate-100 min-h-screen rounded-lg">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">🤖 Chatbot Management</h1>
        <p className="text-slate-600 mt-2">
          Configure chatbot behavior and access per role
        </p>
      </div>

      {/* Settings by Role */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span>⚙️</span> Chatbot Settings by Role
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(settings).map(([role, config]) => (
            <div key={role} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-200 border-t-4 border-red-900">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-800 capitalize">
                  {role === 'admin' && '👨‍💼'}
                  {role === 'teacher' && '👨‍🏫'}
                  {role === 'student' && '👨‍🎓'}
                  {role === 'guest' && '👤'}
                  {' '}{role}
                </h3>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.enabled}
                    onChange={() => handleToggleRole(role)}
                    className="w-5 h-5 accent-red-900"
                  />
                  <span className="text-sm text-slate-600 font-medium">Enabled</span>
                </label>
              </div>

              {editingRole === role ? (
                <div className="space-y-3">
                  <textarea
                    value={editedTemplate}
                    onChange={(e) => setEditedTemplate(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200 min-h-20 font-medium"
                    placeholder="Enter chatbot response template"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSaveTemplate(role)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-semibold transition-colors duration-200"
                    >
                      ✓ Save
                    </button>
                    <button
                      onClick={() => {
                        setEditingRole(null);
                        setEditedTemplate('');
                      }}
                      className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-3 rounded-lg font-semibold transition-colors duration-200"
                    >
                      ✕ Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-700">Current template:</p>
                  <p className="bg-slate-50 p-3 rounded-lg text-slate-700 text-sm italic border border-slate-200">
                    "{config.response_template}"
                  </p>
                  <button
                    onClick={() => {
                      setEditingRole(role);
                      setEditedTemplate(config.response_template);
                    }}
                    className="w-full bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                  >
                    ✏️ Edit Template
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Chatbot Logs */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <span>📊</span> Chatbot Logs
        </h2>
        {loading ? (
          <div className="flex items-center justify-center h-32 bg-white rounded-xl">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-900 border-t-red-400"></div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-linear-to-r from-red-900 to-red-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      User
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      Role
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      Message
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white">
                      Timestamp
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {logs.length > 0 ? (
                    logs.map((log, index) => (
                      <tr
                        key={log.id}
                        className={`border-b border-slate-200 hover:bg-red-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                      >
                        <td className="px-6 py-4 text-sm text-slate-800 font-semibold">
                          {log.users?.fullname}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <span className="bg-red-100 text-red-900 px-3 py-1 rounded-full text-xs font-semibold border border-red-300">
                            {log.users?.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-700 max-w-xs truncate">
                          {log.user_message}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(log.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-slate-500">
                        <span className="text-3xl block mb-2">💬</span>
                        <span className="font-medium">No chatbot interactions yet</span>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
