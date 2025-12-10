import { useState } from 'react'
import supabase from '../../utils/supabase'
import Swal from 'sweetalert2'

export default function FixUser() {
  const [email, setEmail] = useState('luke@email.com')
  const [newRole, setNewRole] = useState('teacher')
  const [loading, setLoading] = useState(false)

  const handleFixUser = async () => {
    if (!email || !newRole) {
      Swal.fire('Error', 'Please fill in all fields', 'error')
      return
    }

    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('users')
        .update({ role: newRole })
        .eq('email', email)
        .select()

      if (error) throw error

      if (data && data.length > 0) {
        Swal.fire('Success', `User ${data[0].fullname} role updated to ${newRole}`, 'success')
        setEmail('')
        setNewRole('teacher')
      } else {
        Swal.fire('Error', 'User not found', 'error')
      }
    } catch (error) {
      Swal.fire('Error', error.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Fix User Role</h1>
      <div className="max-w-md bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Enter email"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">New Role</label>
          <select
            value={newRole}
            onChange={(e) => setNewRole(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
            <option value="guest">Guest</option>
          </select>
        </div>
        <button
          onClick={handleFixUser}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Updating...' : 'Update User Role'}
        </button>
      </div>
    </div>
  )
}
