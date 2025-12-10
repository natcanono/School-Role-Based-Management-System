import { useEffect, useState } from 'react';
import supabase from '../../utils/supabase';
import Swal from 'sweetalert2';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    role: 'student',
    studentid: '',
    employmentid: '',
    yearlevel: '',
    course: '',
  });
  const [editFormData, setEditFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    role: 'student',
    studentid: '',
    employmentid: '',
    yearlevel: '',
    course: '',
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.from('users').select('*');
      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      Swal.fire('Error', 'Failed to fetch users', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.fullname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleAddUser = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.fullname || !formData.email || !formData.password) {
      Swal.fire('Error', 'Please fill in all required fields', 'error');
      return;
    }

    try {
      // Check if email already exists
      const { data: existingUsers } = await supabase
        .from('users')
        .select('id')
        .eq('email', formData.email);

      if (existingUsers && existingUsers.length > 0) {
        Swal.fire('Error', 'Email already exists', 'error');
        return;
      }

      // Prepare data based on role
      const dataToInsert = {
        fullname: formData.fullname,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      };

      if (formData.role === 'student') {
        if (formData.studentid) dataToInsert.studentid = formData.studentid;
        if (formData.yearlevel) dataToInsert.yearlevel = parseInt(formData.yearlevel);
        if (formData.course) dataToInsert.course = formData.course;
      } else if (formData.role === 'teacher') {
        if (formData.employmentid) dataToInsert.employmentid = formData.employmentid;
      }

      const { data, error } = await supabase
        .from('users')
        .insert([dataToInsert])
        .select();

      if (error) throw error;

      setUsers([...users, ...data]);
      setFormData({
        fullname: '',
        email: '',
        password: '',
        role: 'student',
        studentid: '',
        employmentid: '',
        yearlevel: '',
        course: '',
      });
      setShowAddModal(false);
      Swal.fire('Success', 'User created successfully', 'success');
    } catch (error) {
      console.error('Error creating user:', error);
      Swal.fire('Error', error.message || 'Failed to create user', 'error');
    }
  };

  const handleDeleteUser = async (userId) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      try {
        const { error } = await supabase
          .from('users')
          .delete()
          .eq('id', userId);

        if (error) throw error;

        setUsers(users.filter((u) => u.id !== userId));
        Swal.fire('Deleted!', 'User has been deleted.', 'success');
      } catch (error) {
        console.error('Error deleting user:', error);
        Swal.fire('Error', 'Failed to delete user', 'error');
      }
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setEditFormData({
      fullname: user.fullname,
      email: user.email,
      password: '',
      role: user.role,
      studentid: user.studentid || '',
      employmentid: user.employmentid || '',
      yearlevel: user.yearlevel || '',
      course: user.course || '',
    });
    setShowEditModal(true);
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      const updateData = {
        fullname: editFormData.fullname,
        email: editFormData.email,
        role: editFormData.role,
      };

      // Only include optional fields if they have values
      if (editFormData.role === 'student') {
        if (editFormData.studentid) updateData.studentid = editFormData.studentid;
        if (editFormData.yearlevel) updateData.yearlevel = parseInt(editFormData.yearlevel);
        if (editFormData.course) updateData.course = editFormData.course;
      } else if (editFormData.role === 'teacher') {
        if (editFormData.employmentid) updateData.employmentid = editFormData.employmentid;
      }

      const { data, error } = await supabase
        .from('users')
        .update(updateData)
        .eq('id', editingUser.id)
        .select();

      if (error) throw error;

      setUsers(users.map((u) => (u.id === editingUser.id ? data[0] : u)));
      setShowEditModal(false);
      setEditingUser(null);
      setEditFormData({
        fullname: '',
        email: '',
        password: '',
        role: 'student',
        studentid: '',
        employmentid: '',
        yearlevel: '',
        course: '',
      });
      Swal.fire('Success', 'User updated successfully', 'success');
    } catch (error) {
      console.error('Error updating user:', error);
      Swal.fire('Error', error.message || 'Failed to update user', 'error');
    }
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      admin: 'bg-red-100 text-red-900 border border-red-300',
      teacher: 'bg-green-100 text-green-900 border border-green-300',
      student: 'bg-blue-100 text-blue-900 border border-blue-300',
      guest: 'bg-slate-100 text-slate-900 border border-slate-300',
    };
    return colors[role] || 'bg-slate-100 text-slate-900';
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-slate-800">👥 User Management</h1>
          <p className="text-slate-600 mt-2">Manage all users in the system</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center gap-2"
        >
          ➕ Add User
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="🔍 Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
        />
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
          <option value="guest">Guest</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-linear-to-r from-red-900 to-red-700">
              <tr>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Name
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Email
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Role
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Student/Employment ID
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Joined
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className={`border-b border-slate-200 hover:bg-red-50 transition-colors duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                  >
                    <td className="px-6 py-4 text-sm text-slate-800 font-medium text-center">
                      {user.fullname}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 text-center">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleBadgeColor(
                          user.role
                        )}`}
                      >
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 text-center">
                      {user.role === 'student' 
                        ? user.studentid || '-' 
                        : user.role === 'teacher'
                        ? user.employmentid || '-'
                        : '-'}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 text-center">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-center space-x-2">
                      <button
                        onClick={() => handleEditUser(user)}
                        className="text-blue-600 hover:text-blue-900 font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-red-700 hover:text-red-900 font-semibold"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-slate-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-linear-to-br from-red-900 to-red-700 rounded-lg flex items-center justify-center text-white text-xl">
                👤
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Add New User</h2>
            </div>
            <form onSubmit={handleAddUser} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.fullname}
                onChange={(e) =>
                  setFormData({ ...formData, fullname: e.target.value })
                }
                required
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
              />
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                required
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
              />
              <select
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="guest">Guest</option>
              </select>
              {formData.role === 'student' && (
                <>
                  <input
                    type="text"
                    placeholder="Student ID"
                    value={formData.studentid}
                    onChange={(e) =>
                      setFormData({ ...formData, studentid: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                  <input
                    type="number"
                    placeholder="Year Level (1-4)"
                    value={formData.yearlevel}
                    onChange={(e) =>
                      setFormData({ ...formData, yearlevel: e.target.value })
                    }
                    min="1"
                    max="4"
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                  <input
                    type="text"
                    placeholder="Course"
                    value={formData.course}
                    onChange={(e) =>
                      setFormData({ ...formData, course: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                </>
              )}
              {formData.role === 'teacher' && (
                <input
                  type="text"
                  placeholder="Employment ID"
                  value={formData.employmentid}
                  onChange={(e) =>
                    setFormData({ ...formData, employmentid: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                />
              )}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                >
                  Create User
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && editingUser && (
        <div className="fixed inset-0 bg-white/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-linear-to-br from-red-900 to-red-700 rounded-lg flex items-center justify-center text-white text-xl">
                👤
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Edit User</h2>
            </div>
            <form onSubmit={handleUpdateUser} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={editFormData.fullname}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, fullname: e.target.value })
                }
                required
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
              />
              <input
                type="email"
                placeholder="Email"
                value={editFormData.email}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, email: e.target.value })
                }
                required
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
              />
              <select
                value={editFormData.role}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, role: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
                <option value="guest">Guest</option>
              </select>
              {editFormData.role === 'student' && (
                <>
                  <input
                    type="text"
                    placeholder="Student ID"
                    value={editFormData.studentid}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, studentid: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                  <input
                    type="number"
                    placeholder="Year Level (1-4)"
                    value={editFormData.yearlevel}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, yearlevel: e.target.value })
                    }
                    min="1"
                    max="4"
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                  <input
                    type="text"
                    placeholder="Course"
                    value={editFormData.course}
                    onChange={(e) =>
                      setEditFormData({ ...editFormData, course: e.target.value })
                    }
                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                  />
                </>
              )}
              {editFormData.role === 'teacher' && (
                <input
                  type="text"
                  placeholder="Employment ID"
                  value={editFormData.employmentid}
                  onChange={(e) =>
                    setEditFormData({ ...editFormData, employmentid: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200"
                />
              )}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                >
                  Update User
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingUser(null);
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
