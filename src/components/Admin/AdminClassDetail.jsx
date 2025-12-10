import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import supabase from '../../utils/supabase';

export default function AdminClassDetail() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const [classData, setClassData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    subject_name: '',
    teacher_name: '',
    section_name: '',
    class_schedule: '',
    students_count: '',
    description: '',
  });
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    fetchClassData();
    fetchTeachers();
  }, [classId]);

  const fetchClassData = async () => {
    try {
      const { data, error } = await supabase
        .from('subjects')
        .select('*')
        .eq('id', classId)
        .single();

      if (error) throw error;
      setClassData(data);
      setFormData({
        subject_name: data.subject_name || '',
        teacher_name: data.teacher_name || '',
        section_name: data.section_name || '',
        class_schedule: data.class_schedule || '',
        students_count: data.students_count || '',
        description: data.description || '',
      });
    } catch (error) {
      console.error('Error fetching class:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to load class details',
      });
      navigate('/admin/classes');
    } finally {
      setLoading(false);
    }
  };

  const fetchTeachers = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('fullname')
        .eq('role', 'teacher');

      if (error) throw error;
      setTeachers(data || []);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!formData.subject_name || !formData.teacher_name || !formData.section_name) {
      Swal.fire({
        icon: 'warning',
        title: 'Validation Error',
        text: 'Please fill in all required fields',
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('subjects')
        .update(formData)
        .eq('id', classId);

      if (error) throw error;

      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Class updated successfully',
      });

      setEditingId(null);
      fetchClassData();
    } catch (error) {
      console.error('Error updating class:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to update class',
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-900 border-t-red-400 mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading class details...</p>
        </div>
      </div>
    );
  }

  if (!classData) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold text-slate-800">Class Not Found</h1>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8 bg-linear-to-br from-slate-50 to-slate-100 min-h-screen rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <button
            onClick={() => navigate('/admin/classes')}
            className="text-red-600 hover:text-red-700 font-medium mb-3"
          >
            ← Back to Classes
          </button>
          <h1 className="text-4xl font-bold text-slate-800">{classData.subject_name}</h1>
          <p className="text-slate-600 mt-2">
            {classData.teacher_name} • {classData.section_name} • {classData.class_schedule}
          </p>
        </div>
      </div>

      {/* Class Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-600">
          <p className="text-slate-600 text-sm font-medium">Section</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">📍 {classData.section_name}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
          <p className="text-slate-600 text-sm font-medium">Total Students</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">👥 {classData.students_count || '0'}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-600">
          <p className="text-slate-600 text-sm font-medium">Assigned Teacher</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">👨‍🏫 {classData.teacher_name}</p>
        </div>
      </div>

      {/* Edit Form */}
      <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-red-600">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">Edit Class</h2>
          {editingId && (
            <button
              onClick={() => {
                setEditingId(null);
                fetchClassData();
              }}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-medium transition"
            >
              Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Subject Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Subject Name <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="subject_name"
                value={formData.subject_name}
                onChange={handleInputChange}
                placeholder="e.g., Mathematics 101"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Teacher Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Teacher <span className="text-red-600">*</span>
              </label>
              <select
                name="teacher_name"
                value={formData.teacher_name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
              >
                <option value="">Select a teacher</option>
                {teachers.map((teacher) => (
                  <option key={teacher.fullname} value={teacher.fullname}>
                    {teacher.fullname}
                  </option>
                ))}
              </select>
            </div>

            {/* Section */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Section <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="section_name"
                value={formData.section_name}
                onChange={handleInputChange}
                placeholder="e.g., Section A"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Schedule */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Class Schedule
              </label>
              <input
                type="text"
                name="class_schedule"
                value={formData.class_schedule}
                onChange={handleInputChange}
                placeholder="e.g., MWF 9:00-10:30 AM"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Students Count */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Students Count
              </label>
              <input
                type="number"
                name="students_count"
                value={formData.students_count}
                onChange={handleInputChange}
                placeholder="e.g., 30"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter class description..."
                rows="4"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-100"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 pt-4 border-t border-slate-200">
            <button
              type="submit"
              className="px-6 py-3 bg-linear-to-r from-red-600 to-red-500 text-white rounded-lg font-semibold hover:shadow-lg transition"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                fetchClassData();
              }}
              className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-semibold transition"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
