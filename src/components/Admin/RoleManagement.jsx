import { useState, useEffect } from 'react'
import supabase from '../../utils/supabase'
import Swal from 'sweetalert2';

export default function RoleManagement() {
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: 'Admin',
      description: 'Full system access',
      permissions: ['manage_users', 'manage_roles', 'view_logs', 'manage_settings', 'manage_chatbot'],
    },
    {
      id: 2,
      name: 'Teacher',
      description: 'Can manage classes and students',
      permissions: ['view_classes', 'manage_announcements', 'view_student_data'],
    },
    {
      id: 3,
      name: 'Student',
      description: 'Can view classes and materials',
      permissions: ['view_classes', 'view_announcements', 'access_chatbot'],
    },
    {
      id: 4,
      name: 'Guest',
      description: 'Limited access',
      permissions: ['access_chatbot'],
    },
  ]);

  const [selectedRole, setSelectedRole] = useState(null);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [newPermission, setNewPermission] = useState('');

  const allPermissions = [
    'manage_users',
    'manage_roles',
    'view_logs',
    'manage_settings',
    'manage_chatbot',
    'view_classes',
    'manage_announcements',
    'view_student_data',
    'access_chatbot',
    'generate_reports',
    'manage_subjects',
  ];

  const handleAddPermission = () => {
    if (selectedRole && newPermission) {
      const updatedRoles = roles.map((role) =>
        role.id === selectedRole.id
          ? {
              ...role,
              permissions: [...role.permissions, newPermission],
            }
          : role
      );
      setRoles(updatedRoles);
      setSelectedRole(updatedRoles.find((r) => r.id === selectedRole.id));
      setNewPermission('');
    }
  };

  const handleRemovePermission = (permission) => {
    const updatedRoles = roles.map((role) =>
      role.id === selectedRole.id
        ? {
            ...role,
            permissions: role.permissions.filter((p) => p !== permission),
          }
        : role
    );
    setRoles(updatedRoles);
    setSelectedRole(updatedRoles.find((r) => r.id === selectedRole.id));
  };

  return (
    <div className="space-y-6 p-8 bg-linear-to-br from-slate-50 to-slate-100 min-h-screen rounded-lg">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">🔐 Role Management</h1>
        <p className="text-slate-600 mt-2">
          Configure roles and manage permissions
        </p>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role) => {
          const roleColors = {
            Admin: 'from-red-900 to-red-700',
            Teacher: 'from-green-600 to-green-500',
            Student: 'from-blue-600 to-blue-500',
            Guest: 'from-slate-600 to-slate-500',
          };
          return (
            <div key={role.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-200">
              <div className={`h-2 bg-linear-to-r ${roleColors[role.name]}`}></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">{role.name}</h3>
                    <p className="text-slate-600 text-sm mt-1">{role.description}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-slate-700">Permissions:</p>
                  <div className="flex flex-wrap gap-2">
                    {role.permissions.map((permission) => (
                      <span
                        key={permission}
                        className="bg-red-100 text-red-900 px-3 py-1 rounded-full text-xs font-medium border border-red-300"
                      >
                        {permission.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedRole(role);
                    setShowPermissionModal(true);
                  }}
                  className="mt-4 w-full bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                >
                  ⚙️ Manage Permissions
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Permission Management Modal */}
      {showPermissionModal && selectedRole && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-linear-to-br from-red-900 to-red-700 rounded-lg flex items-center justify-center text-white text-xl">
                🔐
              </div>
              <h2 className="text-2xl font-bold text-slate-800">
                Manage {selectedRole.name} Permissions
              </h2>
            </div>

            {/* Current Permissions */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-3">
                Current Permissions
              </h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedRole.permissions.map((permission) => (
                  <div
                    key={permission}
                    className="bg-red-100 text-red-900 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 border border-red-300"
                  >
                    {permission.replace(/_/g, ' ')}
                    <button
                      onClick={() => handleRemovePermission(permission)}
                      className="text-red-700 hover:text-red-900 font-bold hover:scale-125 transition-transform"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Permission */}
            <div className="mb-6 p-4 bg-slate-50 rounded-lg border-2 border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 mb-3">
                ➕ Add Permission
              </h3>
              <div className="flex gap-2">
                <select
                  value={newPermission}
                  onChange={(e) => setNewPermission(e.target.value)}
                  className="flex-1 px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                >
                  <option value="">Select a permission</option>
                  {allPermissions
                    .filter((p) => !selectedRole.permissions.includes(p))
                    .map((permission) => (
                      <option key={permission} value={permission}>
                        {permission.replace(/_/g, ' ')}
                      </option>
                    ))}
                </select>
                <button
                  onClick={handleAddPermission}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setShowPermissionModal(false);
                  setSelectedRole(null);
                }}
                className="flex-1 bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
              >
                ✓ Done
              </button>
              <button
                onClick={() => {
                  setShowPermissionModal(false);
                  setSelectedRole(null);
                }}
                className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                ✕ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
