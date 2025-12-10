import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import supabase from '../../utils/supabase'

export default function ClassDetail() {
  const { classId } = useParams()
  const navigate = useNavigate()
  const [classData, setClassData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [materials, setMaterials] = useState([])
  const [assignments, setAssignments] = useState([])
  const [students, setStudents] = useState([])
  const [allStudents, setAllStudents] = useState([])
  const [showMaterialForm, setShowMaterialForm] = useState(false)
  const [showAddStudentModal, setShowAddStudentModal] = useState(false)
  const [selectedStudentId, setSelectedStudentId] = useState('')
  const [materialData, setMaterialData] = useState({
    title: '',
    description: '',
    url: '',
  })

  useEffect(() => {
    fetchClassData()
    fetchMaterials()
    fetchAssignments()
    fetchStudents()
    fetchAllStudents()
  }, [classId])

  const fetchClassData = async () => {
    try {
      const { data, error } = await supabase
        .from('subjects')
        .select('*')
        .eq('id', classId)
        .single()

      if (error) throw error
      setClassData(data)
    } catch (error) {
      console.error('Error fetching class:', error)
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load class details',
      })
      navigate('/teacher/classes')
    } finally {
      setLoading(false)
    }
  }

  const fetchMaterials = async () => {
    try {
      const { data, error } = await supabase
        .from('class_materials')
        .select('*')
        .eq('class_id', classId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setMaterials(data || [])
    } catch (error) {
      console.error('Error fetching materials:', error)
    }
  }

  const fetchAssignments = async () => {
    try {
      const { data, error } = await supabase
        .from('assignments')
        .select('*')
        .eq('class_id', classId)
        .order('due_date', { ascending: true })

      if (error) throw error
      setAssignments(data || [])
    } catch (error) {
      console.error('Error fetching assignments:', error)
    }
  }

  const fetchStudents = async () => {
    try {
      const { data, error } = await supabase
        .from('class_students')
        .select(`
          student_id,
          users!inner(id, fullname, email)
        `)
        .eq('class_id', classId)

      if (error) throw error
      setStudents(data || [])
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  const fetchAllStudents = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, fullname, email')
        .eq('role', 'student')

      if (error) throw error
      setAllStudents(data || [])
    } catch (error) {
      console.error('Error fetching all students:', error)
    }
  }

  const handleAddStudent = async () => {
    if (!selectedStudentId) {
      Swal.fire({
        icon: 'warning',
        title: 'Error',
        text: 'Please select a student',
      })
      return
    }

    try {
      const { error } = await supabase.from('class_students').insert([
        {
          class_id: classId,
          student_id: selectedStudentId,
        },
      ])

      if (error) throw error

      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Student added to class successfully',
      })

      setSelectedStudentId('')
      setShowAddStudentModal(false)
      fetchStudents()
    } catch (error) {
      console.error('Error adding student:', error)
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to add student',
      })
    }
  }

  const handleRemoveStudent = async (studentId) => {
    const result = await Swal.fire({
      icon: 'question',
      title: 'Remove Student?',
      text: 'Are you sure you want to remove this student from the class?',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, Remove',
      cancelButtonText: 'Cancel',
    })

    if (result.isConfirmed) {
      try {
        const { error } = await supabase
          .from('class_students')
          .delete()
          .eq('class_id', classId)
          .eq('student_id', studentId)

        if (error) throw error

        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Student removed from class',
        })

        fetchStudents()
      } catch (error) {
        console.error('Error removing student:', error)
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to remove student',
        })
      }
    }
  }

  const handleAddMaterial = async (e) => {
    e.preventDefault()

    if (!materialData.title) {
      Swal.fire({
        icon: 'warning',
        title: 'Error',
        text: 'Please enter a material title',
      })
      return
    }

    try {
      const { error } = await supabase.from('class_materials').insert([
        {
          class_id: classId,
          title: materialData.title,
          description: materialData.description,
          url: materialData.url,
        },
      ])

      if (error) throw error

      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Material added successfully',
      })

      setMaterialData({ title: '', description: '', url: '' })
      setShowMaterialForm(false)
      fetchMaterials()
    } catch (error) {
      console.error('Error adding material:', error)
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to add material',
      })
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-900 border-t-red-400 mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading class details...</p>
        </div>
      </div>
    )
  }

  if (!classData) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold text-slate-800">Class Not Found</h1>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate('/teacher/dashboard')}
            className="text-red-600 hover:text-red-700 font-medium mb-3"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold text-slate-800">{classData.subject_name}</h1>
          <p className="text-slate-600 mt-2">{classData.section_name} • {classData.class_schedule}</p>
        </div>
      </div>

      {/* Class Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-600">
          <p className="text-slate-600 text-sm font-medium">Total Students</p>
          <p className="text-3xl font-bold text-slate-800 mt-1">👥 {classData.students_count || '0'}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
          <p className="text-slate-600 text-sm font-medium">Class Materials</p>
          <p className="text-3xl font-bold text-slate-800 mt-1">📚 {materials.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-600">
          <p className="text-slate-600 text-sm font-medium">Assignments</p>
          <p className="text-3xl font-bold text-slate-800 mt-1">✍️ {assignments.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          {[
            { id: 'overview', label: 'Overview', icon: '📋' },
            { id: 'materials', label: 'Materials', icon: '📚' },
            { id: 'assignments', label: 'Assignments', icon: '✍️' },
            { id: 'students', label: 'Students', icon: '👥' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-6 py-4 font-medium transition-all ${
                activeTab === tab.id
                  ? 'border-b-2 border-red-600 text-red-600 bg-white'
                  : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-3">Class Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-semibold text-slate-600">Schedule</label>
                    <p className="text-slate-800 mt-2">⏰ {classData.class_schedule || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-600">Section</label>
                    <p className="text-slate-800 mt-2">📍 {classData.section_name}</p>
                  </div>
                </div>
              </div>

              {classData.description && (
                <div className="pt-6 border-t border-slate-200">
                  <h3 className="text-lg font-bold text-slate-800 mb-3">Description</h3>
                  <p className="text-slate-800">{classData.description}</p>
                </div>
              )}
            </div>
          )}

          {/* Materials Tab */}
          {activeTab === 'materials' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-800">Class Materials</h3>
                <button
                  onClick={() => setShowMaterialForm(!showMaterialForm)}
                  className="px-4 py-2 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-medium hover:shadow-lg transition"
                >
                  {showMaterialForm ? '✕ Cancel' : '+ Add Material'}
                </button>
              </div>

              {showMaterialForm && (
                <form onSubmit={handleAddMaterial} className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Material Title"
                      value={materialData.title}
                      onChange={(e) => setMaterialData({ ...materialData, title: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                    />
                    <textarea
                      placeholder="Description"
                      value={materialData.description}
                      onChange={(e) => setMaterialData({ ...materialData, description: e.target.value })}
                      rows="3"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                    />
                    <input
                      type="url"
                      placeholder="Resource URL (optional)"
                      value={materialData.url}
                      onChange={(e) => setMaterialData({ ...materialData, url: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                    />
                    <button
                      type="submit"
                      className="w-full px-4 py-3 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-medium hover:shadow-lg transition"
                    >
                      Add Material
                    </button>
                  </div>
                </form>
              )}

              {materials.length > 0 ? (
                <div className="space-y-3">
                  {materials.map((material) => (
                    <div key={material.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 hover:shadow-md transition">
                      <h4 className="font-semibold text-slate-800">{material.title}</h4>
                      {material.description && (
                        <p className="text-sm text-slate-600 mt-1">{material.description}</p>
                      )}
                      {material.url && (
                        <a
                          href={material.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 text-sm mt-2 inline-block"
                        >
                          📎 View Resource
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-600 text-center py-8">No materials yet. Add one to get started!</p>
              )}
            </div>
          )}

          {/* Assignments Tab */}
          {activeTab === 'assignments' && (
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-6">Class Assignments</h3>
              {assignments.length > 0 ? (
                <div className="space-y-3">
                  {assignments.map((assignment) => (
                    <div key={assignment.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                      <h4 className="font-semibold text-slate-800">{assignment.title}</h4>
                      <p className="text-sm text-slate-600 mt-1">{assignment.description}</p>
                      <p className="text-sm text-slate-500 mt-2">Due: {new Date(assignment.due_date).toLocaleDateString()}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-600 text-center py-8">No assignments yet.</p>
              )}
            </div>
          )}

          {/* Students Tab */}
          {activeTab === 'students' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Class Students</h3>
                  <p className="text-slate-600 text-sm mt-1">Total Students: {students.length}</p>
                </div>
                <button
                  onClick={() => setShowAddStudentModal(true)}
                  className="px-4 py-2 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-medium hover:shadow-lg transition"
                >
                  + Add Student
                </button>
              </div>

              {showAddStudentModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
                    <div className="bg-linear-to-r from-red-600 to-red-500 px-6 py-4 flex justify-between items-center">
                      <h2 className="text-xl font-bold text-white">Add Student to Class</h2>
                      <button
                        onClick={() => setShowAddStudentModal(false)}
                        className="text-white hover:bg-red-700 p-2 rounded-lg transition text-2xl"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Select Student
                        </label>
                        <select
                          value={selectedStudentId}
                          onChange={(e) => setSelectedStudentId(e.target.value)}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
                        >
                          <option value="">Choose a student...</option>
                          {allStudents.map((student) => (
                            <option key={student.id} value={student.id}>
                              {student.fullname} ({student.email})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex gap-3 pt-4">
                        <button
                          onClick={handleAddStudent}
                          className="flex-1 px-4 py-3 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-medium hover:shadow-lg transition"
                        >
                          Add Student
                        </button>
                        <button
                          onClick={() => setShowAddStudentModal(false)}
                          className="flex-1 px-4 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {students.length > 0 ? (
                <div className="space-y-3">
                  {students.map((enrollment) => (
                    <div key={enrollment.student_id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 hover:shadow-md transition flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-slate-800">{enrollment.users.fullname}</h4>
                        <p className="text-sm text-slate-600">{enrollment.users.email}</p>
                      </div>
                      <button
                        onClick={() => handleRemoveStudent(enrollment.student_id)}
                        className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition font-medium text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-600 text-center py-8">No students added yet. Click "Add Student" to enroll students in this class.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
